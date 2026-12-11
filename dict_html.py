from functools import lru_cache
from pathlib import Path
import posixpath
from urllib.parse import quote, unquote, urlsplit
import tinycss2
from bs4 import BeautifulSoup

ASSETS = Path("/dict-assets-root")
BUILD_POSIX = False
BUILD_POSIX_ROOT = "/dict-assets-root"

def asset_url(ident, raw, base=''):
    raw = raw.strip()
    if not raw or raw.startswith(('#', '//')) or urlsplit(raw).scheme:
        return None
    raw = unquote(raw.split('#', 1)[0].split('?', 1)[0]).replace('\\', '/')
    if raw.startswith('//') or urlsplit(raw).scheme:
        return None
    if BUILD_POSIX:
        # New releases contain copied regular files, never symlinks. Match the
        # Linux runtime's POSIX path semantics even when building on Windows.
        if '\x00' in raw or '\x00' in base:
            raise ValueError('embedded null byte')
        root = posixpath.join(BUILD_POSIX_ROOT, ident)
        relative = raw.lstrip('/') if raw.startswith('/') else posixpath.join(base, raw.lstrip('/'))
        resolved = posixpath.normpath(posixpath.join(root, relative))
        if resolved != root and not resolved.startswith(root + '/'):
            return None
        rel = posixpath.relpath(resolved, root)
    else:
        path = Path(base, raw.lstrip('/')) if not raw.startswith('/') else Path(raw.lstrip('/'))
        root = (ASSETS / ident).resolve()
        resolved = (root / path).resolve()
        if not resolved.is_relative_to(root):
            return None
        rel = resolved.relative_to(root).as_posix()
    if rel.lower().endswith('.spx'):
        rel = rel[:-4] + '.mp3'
    return '/dict-assets/' + quote(ident, safe='') + '/' + quote(rel, safe='/')


def css_rewrite(css, ident, base=''):
    """Parse CSS tokens before rejecting executable and external references."""
    def clean(tokens):
        out = []
        for token in tokens:
            if token.type == 'error':
                continue
            if token.type in ('at-rule', 'qualified-rule'):
                if token.type == 'at-rule' and token.lower_at_keyword not in ('media', 'supports', 'font-face', 'keyframes', '-webkit-keyframes'):
                    continue
                prelude = clean(token.prelude)
                body = clean(token.content) if token.content is not None else None
                if prelude is None or (token.content is not None and body is None):
                    continue
                out.append(('@' + token.at_keyword if token.type == 'at-rule' else '') + prelude + ('{' + body + '}' if body is not None else ';'))
                continue
            if token.type == 'at-keyword' and token.value.lower() in ('import', 'namespace', 'document'):
                return None
            if token.type == 'ident' and token.value.lower() in ('expression', 'behavior', '-moz-binding'):
                return None
            if token.type == 'url':
                url = asset_url(ident, token.value, base)
                out.append('url("' + (url or '') + '")')
            elif token.type == 'function':
                name = token.lower_name
                if name in ('expression', 'image-set', '-webkit-image-set', 'src', 'attr', 'element'):
                    return None
                if name == 'url':
                    args = [x for x in token.arguments if x.type not in ('whitespace', 'comment')]
                    raw = args[0].value if len(args) == 1 and args[0].type in ('string', 'url', 'ident') else ''
                    url = asset_url(ident, raw, base) if raw else None
                    out.append('url("' + (url or '') + '")')
                else:
                    inner = clean(token.arguments)
                    if inner is None: return None
                    out.append(tinycss2.serialize_identifier(token.name) + '(' + inner + ')')
            elif token.type in ('{} block', '[] block', '() block'):
                inner = clean(token.content)
                if inner is None: return None
                left,right = {'{} block':('{','}'),'[] block':('[',']'),'() block':('(',')')}[token.type]
                out.append(left + inner + right)
            else:
                out.append(tinycss2.serialize([token]))
        return ''.join(out)
    # Parse each stylesheet rule so forbidden at-rules cannot remove unrelated rules.
    rules = tinycss2.parse_stylesheet(css, skip_comments=True, skip_whitespace=False)
    if any(rule.type == 'qualified-rule' or rule.type == 'at-rule' for rule in rules):
        result=[]
        for rule in rules:
            if rule.type == 'at-rule' and rule.lower_at_keyword not in ('media', 'supports', 'font-face', 'keyframes', '-webkit-keyframes'):
                continue
            result.append(clean([rule]) or '')
        return ''.join(result)
    return clean(tinycss2.parse_component_value_list(css)) or ''


@lru_cache(maxsize=2048)
def rewrite_html(html, ident):
    soup = BeautifulSoup(html, 'html.parser')
    for tag in list(soup.find_all(['script', 'iframe', 'object', 'embed', 'form', 'base', 'meta', 'video', 'audio', 'svg', 'math'])):
        tag.decompose()
    for tag in soup.find_all(True):
        for attr in list(tag.attrs):
            low = attr.lower()
            if low.startswith('on') or low in ('srcdoc', 'formaction', 'srcset'):
                del tag.attrs[attr]
        if tag.name == 'style':
            tag.string = css_rewrite(tag.get_text(), ident)
        if tag.has_attr('style'):
            tag['style'] = css_rewrite(tag['style'], ident)
        if tag.name == 'link':
            rel = [str(x).lower() for x in tag.get('rel', [])]
            if 'stylesheet' not in rel:
                tag.decompose()
                continue
        for attr in ('href', 'src', 'poster', 'background'):
            if not tag.has_attr(attr):
                continue
            value = str(tag[attr]).strip()
            if attr == 'href' and value.lower().startswith('entry://#'):
                tag['href'] = '#' + unquote(value[9:])
            elif attr == 'href' and value.lower().startswith('entry://'):
                tag['data-dict-entry'] = unquote(value[8:])
                tag['href'] = '#'
            elif attr == 'href' and value.lower().startswith('sound://'):
                audio = asset_url(ident, value[8:])
                if audio:
                    tag['data-dict-sound'] = audio
                    tag['href'] = '#'
                else:
                    del tag[attr]
            elif attr == 'href' and value.startswith('#'):
                continue
            else:
                url = asset_url(ident, value)
                if url:
                    tag[attr] = url
                else:
                    del tag[attr]
    return str(soup)


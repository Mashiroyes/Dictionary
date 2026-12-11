import hashlib
import time
"""Private, read-only dictionary API. Bind to loopback behind an authenticated proxy."""
import hmac
import heapq
import threading
from contextlib import contextmanager
from functools import lru_cache
import tinycss2
import json
import logging
import mimetypes
import os
from pathlib import Path
import re
import sqlite3
import unicodedata
import zlib
import zstandard as zstd
import dict_html
from urllib.parse import quote, unquote, urlsplit

from bs4 import BeautifulSoup
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from lemminflect import getAllLemmas
from sudachipy import dictionary, tokenizer

DATA = Path(os.path.abspath(os.environ.get('DICT_DATA_DIR', 'data/release-1')))
DB = DATA / 'dictionary.sqlite3'
ASSETS = DATA / 'assets'
dict_html.ASSETS = ASSETS
app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
tokenizer_ja = dictionary.Dictionary().create()
remote_kojien = None
remote_packed = None
if os.environ.get('DICT_R2_KOJIEN') == '1':
    try:
        from r2_mdd import R2Mdd
        credentials = Path(os.environ['CREDENTIALS_DIRECTORY']) / 'r2.json'
        remote_kojien = R2Mdd(credentials, os.environ['DICT_R2_INDEX'], os.environ['DICT_R2_CACHE'], 'prototype/kojien/kojien-9687b4df.mdd')
    except Exception:
        logging.exception('R2 dictionary resource backend unavailable; local resources remain in use')
if os.environ.get('DICT_R2_PACKED') == '1':
    try:
        from r2_packed import R2Packed
        credentials = Path(os.environ['CREDENTIALS_DIRECTORY']) / 'r2.json'
        remote_packed = R2Packed(credentials, os.environ['DICT_R2_PACKED_INDEXES'], os.environ['DICT_R2_PACKED_CACHE'])
    except Exception:
        logging.exception('R2 packed resources unavailable; local resources remain in use')


def norm(value):
    return unicodedata.normalize('NFKC', value).strip().casefold()


def candidates(query, lang):
    q = unicodedata.normalize('NFKC', query).strip()
    out = [q]
    if lang == 'en' and re.fullmatch(r"[A-Za-z]+(?:['-][A-Za-z]+)*", q):
        for values in getAllLemmas(q.lower()).values():
            out.extend(values)
    elif lang == 'ja':
        tokens = tokenizer_ja.tokenize(q, tokenizer.Tokenizer.SplitMode.C)
        if tokens and (len(tokens) == 1 or (tokens[0].part_of_speech()[0] in ('動詞', '形容詞', '形状詞') and all(t.part_of_speech()[0] in ('助動詞', '助詞') for t in list(tokens)[1:]))):
            out.extend((tokens[0].dictionary_form(), tokens[0].normalized_form()))
        # Convert kana only; preserve all other Unicode characters.
        for text in list(out):
            out.append(''.join(chr(ord(c) + 0x60) if '\u3041' <= c <= '\u3096' else c for c in text))
            out.append(''.join(chr(ord(c) - 0x60) if '\u30a1' <= c <= '\u30f6' else c for c in text))
    return list(dict.fromkeys(norm(x) for x in out if x and x != '*'))


_db_local = threading.local()

@contextmanager
def connect():
    current = getattr(_db_local, 'connection', None)
    # A release symlink can switch while the process is alive. Replace the
    # connection if the underlying database changes.
    stat = DB.stat()
    identity = (str(DB), stat.st_dev, stat.st_ino)
    if current is None or getattr(_db_local, 'identity', None) != identity:
        # Clear the old state before opening or validating a replacement. A
        # failed switch followed by rollback must never reuse a closed handle.
        _db_local.connection = None
        _db_local.identity = None
        _db_local.decompressors = {}
        if current is not None:
            current.close()
        current = sqlite3.connect(f'file:{DB.as_posix()}?mode=ro', uri=True)
        try:
            current.row_factory = sqlite3.Row
            columns = {row[1] for row in current.execute('PRAGMA table_info(entries)')}
            dict_columns = {row[1] for row in current.execute('PRAGMA table_info(dictionaries)')}
            meta_exists = current.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='release_meta'").fetchone()
            meta = dict(current.execute('SELECT key,value FROM release_meta')) if meta_exists else {}
            if 'dict_num' in columns:
                if meta.get('schema_version') != '2' or meta.get('html_pre_rewritten') != '1':
                    raise RuntimeError('Unsupported or incomplete dictionary release')
                mode = 'new'
            elif 'dict_id' in columns and not meta:
                mode = 'old'
            else:
                raise RuntimeError('Unsupported dictionary schema')
        except Exception:
            current.close()
            raise
        dict_html.rewrite_html.cache_clear()
        _db_local.mode = mode
        _db_local.dict_columns = dict_columns
        _db_local.decompressors = {}
        _db_local.connection = current
        _db_local.identity = identity
    yield current


from dict_html import asset_url, css_rewrite, rewrite_html


def dictionary_select_columns():
    fields = ['id', 'name', 'lang', 'priority', 'css']
    if _db_local.mode == 'new': fields.insert(0, 'num_id')
    if 'group_id' in _db_local.dict_columns: fields.append('group_id')
    return ','.join(fields)


@app.on_event('startup')
def validate_release_on_startup():
    with connect():
        pass

def resolve(conn, ident, row, limit=20):
    results, seen_ids = [], set()
    pending = [(row, frozenset(), 0)]
    while pending and len(results) < limit:
        current, visited, depth = pending.pop(0)
        current_key = current['key_norm']
        if current_key in visited or depth > 5:
            continue
        visited = visited | {current_key}
        content = current['content']
        if isinstance(content, bytes):
            if content.startswith(b'Z1'):
                content = zlib.decompress(content[2:]).decode('utf-8')
            elif content.startswith(b'Z2'):
                if _db_local.mode != 'new':
                    raise RuntimeError('Z2 content in legacy database')
                dec = _db_local.decompressors.get(ident)
                if dec is None:
                    row_dict = conn.execute('SELECT zstd_dict FROM dictionaries WHERE num_id=?', (ident,)).fetchone()
                    if row_dict is None: raise RuntimeError('Missing dictionary')
                    zd = zstd.ZstdCompressionDict(row_dict[0]) if row_dict[0] is not None else None
                    dec = zstd.ZstdDecompressor(dict_data=zd)
                    _db_local.decompressors[ident] = dec
                content = dec.decompress(content[2:]).decode('utf-8')
            else:
                content = content.decode('utf-8')
        text = content.lstrip('\ufeff \r\n\t')
        if not text.startswith('@@@LINK='):
            if current['id'] not in seen_ids:
                seen_ids.add(current['id']); results.append(dict(current) | {'content': content})
            continue
        target = text[8:].strip().split('#', 1)[0].strip()
        if not target or depth == 5:
            continue
        target = target.splitlines()[0].strip(); target_norm = norm(target)
        if target_norm in visited:
            continue
        column = 'dict_num' if _db_local.mode == 'new' else 'dict_id'
        rows = conn.execute(f'SELECT * FROM entries WHERE {column}=? AND key_norm=? ORDER BY CASE WHEN key=? THEN 0 ELSE 1 END,id LIMIT ?', (ident,target_norm,target,limit)).fetchall()
        pending.extend((child, visited, depth+1) for child in rows)
        pending = pending[:limit*6]
    return results


@app.middleware('http')
async def auth(request: Request, call_next):
    configured = os.environ.get('DICT_AUTH_TOKEN', '')
    trusted_proxy = os.environ.get('DICT_TRUST_AUTHENTICATED_PROXY') == '1'
    bearer = request.headers.get('authorization', '')
    supplied = bearer[7:] if bearer.lower().startswith('bearer ') else request.cookies.get('dict_token', '')
    if not ((configured and hmac.compare_digest(configured, supplied)) or (trusted_proxy and request.client.host in ('127.0.0.1', '::1'))):
        return Response('Unauthorized', status_code=401, headers={'Cache-Control': 'no-store'})
    response = await call_next(request)
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; sandbox"
    return response


@app.get('/api/dict/list')
def list_dicts():
    with connect() as conn:
        rows = conn.execute(f'SELECT {dictionary_select_columns()} FROM dictionaries ORDER BY priority,id').fetchall()
    defaults_path = Path(os.environ.get('DICT_DEFAULTS_FILE', '/opt/mashiro-dict/app/dictionary-defaults.json'))
    try:
        defaults = json.loads(defaults_path.read_text(encoding='utf-8')) if defaults_path.exists() else {}
        if not isinstance(defaults, dict):
            raise ValueError('defaults must be an object')
    except (ValueError, OSError):
        logging.exception('Invalid dictionary defaults; using built-in defaults')
        defaults = {}
    result = []
    for r in rows:
        config = defaults.get(r['id'], {})
        if not isinstance(config, dict):
            config = {}
        groups = {'en': {'lu-gusun'}, 'jaja': {'kojien','nihon-kokugo','daijisen','meikyo','ingo','shinmeikai8'}, 'jazh': {'nihongo-shin','xinshiji','shogakukan-jc3','shogakukan-cj3'}, 'classic': {'kadokawa-kogo','gakken-kogo','guhanyu','shinjigen','jitsu','kanjipedia','scientific-ja-en'}}
        fallback = next((group for group, ids in groups.items() if r['id'] in ids), 'en' if r['lang'] == 'en' else 'classic' if r['lang'] == 'zh' else 'jaja')
        group = config.get('group_id', r['group_id'] if 'group_id' in r.keys() else fallback)
        if group not in groups: group = fallback
        enabled, pinned, order = config.get('default_enabled', True), config.get('default_pinned', False), config.get('default_order', r['priority'])
        result.append({'id': r['id'], 'name': r['name'], 'lang': r['lang'], 'priority': r['priority'], 'group_id': group, 'css': json.loads(r['css']), 'default_enabled': enabled if isinstance(enabled, bool) else True, 'default_pinned': pinned if isinstance(pinned, bool) else False, 'default_order': order if isinstance(order, (int, float)) and not isinstance(order, bool) else r['priority']})
    return sorted(result, key=lambda d: (d['default_order'], d['id']))


@app.get('/api/dict/ui.css')
def ui_css():
    return FileResponse(Path(__file__).parent / 'frontend' / 'dictionary.css', media_type='text/css', headers={'Cache-Control': 'private, max-age=300'})


@app.get('/api/dict/suggest')
def suggest(q: str = '', limit: int = 10):
    prefix = norm(q)
    if not prefix:
        return []
    limit = max(1, min(limit, 30))
    if len(prefix) > 128:
        raise HTTPException(400, 'query too long')
    # Escaping LIKE wildcards preserves literal prefix semantics. Range queries use the B-tree index.
    with connect() as conn:
        if _db_local.mode == 'new':
            rows = heapq.nsmallest(limit, conn.execute('SELECT key,key_len,key_norm FROM suggest_keys WHERE key_norm>=? AND key_norm<?', (prefix, prefix + chr(0x10ffff))), key=lambda r: (r['key_len'], r['key_norm']))
        else:
            rows = conn.execute('SELECT key,MIN(key_norm) n FROM entries WHERE key_norm>=? AND key_norm<? GROUP BY key ORDER BY length(key),n LIMIT ?', (prefix, prefix + chr(0x10ffff), limit)).fetchall()
    return [r['key'] for r in rows]


@app.get('/api/dict/lookup')
def lookup(q: str, dicts: str = 'all'):
    query = unicodedata.normalize('NFKC', q).strip()
    if not query or len(query) > 128:
        raise HTTPException(400, 'query must be 1 to 128 characters')
    selected = set(dicts.split(',')) if dicts != 'all' else None
    results = []
    with connect() as conn:
        dictionaries = conn.execute(f'SELECT {dictionary_select_columns()} FROM dictionaries ORDER BY priority,id').fetchall()
        for dic in dictionaries:
            if selected is not None and dic['id'] not in selected:
                continue
            seen = set()
            db_ident = dic['num_id'] if _db_local.mode == 'new' else dic['id']
            column = 'dict_num' if _db_local.mode == 'new' else 'dict_id'
            for rank, candidate in enumerate(candidates(query, dic['lang'])):
                rows = conn.execute(f'SELECT * FROM entries WHERE {column}=? AND key_norm=? ORDER BY CASE WHEN key=? THEN 0 ELSE 1 END,id LIMIT 50', (db_ident,candidate,query)).fetchall()
                for row in rows:
                    for resolved in resolve(conn, db_ident, row):
                        if resolved['id'] in seen:
                            continue
                        seen.add(resolved['id'])
                        results.append({'dict_id':dic['id'], 'name':dic['name'], 'lang':dic['lang'], 'key':row['key'], 'resolved_key':resolved['key'], 'exact':rank == 0, 'html':resolved['content'] if _db_local.mode == 'new' else rewrite_html(resolved['content'],dic['id']), 'css':[asset_url(dic['id'], c) for c in json.loads(dic['css'])]})
    return sorted(results, key=lambda r: not r['exact'])


def remote_asset_response(data, name, request, headers):
    headers={**headers,'Accept-Ranges':'bytes'}
    mime=mimetypes.guess_type(name)[0] or 'application/octet-stream'
    value=request.headers.get('range')
    if not value:return Response(data,media_type=mime,headers=headers)
    match=re.fullmatch(r'bytes=(\d*)-(\d*)',value.strip())
    if not match or not any(match.groups()):
        return Response(status_code=416,headers={**headers,'Content-Range':f'bytes */{len(data)}'})
    first,last=match.groups()
    if first:
        start=int(first);end=min(int(last),len(data)-1) if last else len(data)-1
    else:
        suffix=int(last);start=max(0,len(data)-suffix);end=len(data)-1
    if start>=len(data) or end<start:
        return Response(status_code=416,headers={**headers,'Content-Range':f'bytes */{len(data)}'})
    return Response(data[start:end+1],status_code=206,media_type=mime,headers={**headers,'Content-Range':f'bytes {start}-{end}/{len(data)}'})


@app.get('/dict-assets/{ident}/{path:path}')
def asset(ident: str, path: str, request: Request):
    if not re.fullmatch(r'[a-z0-9][a-z0-9_-]{0,63}', ident):
        raise HTTPException(404)
    root = (ASSETS / ident).resolve()
    target = (root / path).resolve()
    if not target.is_relative_to(root):
        raise HTTPException(404)
    if not target.is_file():
        current = root
        for part in Path(path).parts:
            if part in ('', '.', '..') or not current.is_dir():
                break
            exact = current / part
            if exact.exists(): current = exact
            else:
                matches = [x for x in current.iterdir() if unicodedata.normalize('NFC', x.name).casefold() == unicodedata.normalize('NFC', part).casefold()]
                if len(matches) != 1: break
                current = matches[0]
            current = current.resolve()
            if not current.is_relative_to(root): raise HTTPException(404)
        else:
            if current.is_file(): target = current
    headers = {'Cache-Control': 'private, max-age=86400'}
    packed_headers = {'Cache-Control': 'public, max-age=2592000'}
    if ident == 'kojien' and target.suffix.lower() in ('.jpg', '.jpeg') and os.environ.get('DICT_R2_KOJIEN') == '1' and remote_kojien is None and not target.is_file():
        raise HTTPException(503, 'Resource temporarily unavailable')
    if ident == 'kojien' and target.suffix.lower() in ('.jpg', '.jpeg') and remote_kojien is not None:
        try:
            resource = remote_kojien.get(target.relative_to(root).as_posix())
            if resource is not None:
                return remote_asset_response(resource,target.name,request,packed_headers)
        except Exception:
            logging.exception('R2 resource read failed for %s', target.name)
            if not target.is_file():
                raise HTTPException(503, 'Resource temporarily unavailable')
    media_extensions={'.jpg','.jpeg','.png','.webp','.gif','.svg','.ico','.mp3','.opus','.ogg','.wav','.m4a','.aac'}
    packed_index=Path(os.environ.get('DICT_R2_PACKED_INDEXES','/nonexistent'))/(ident+'.sqlite3')
    if target.suffix.lower() in media_extensions and os.environ.get('DICT_R2_PACKED')=='1' and packed_index.is_file():
        if remote_packed is None:
            if not target.is_file():raise HTTPException(503, 'Resource temporarily unavailable')
        else:
            try:
                resource=remote_packed.get(ident,target.relative_to(root).as_posix())
                if resource is not None:return remote_asset_response(resource,target.name,request,packed_headers)
            except Exception:
                logging.exception('R2 packed resource read failed for %s',target.name)
                if not target.is_file():raise HTTPException(503, 'Resource temporarily unavailable')
    if not target.is_file():
        raise HTTPException(404)
    if target.suffix.lower() == '.css':
        css = target.read_text(encoding='utf-8-sig', errors='replace')
        return Response(css_rewrite(css, ident, str(Path(path).parent)), media_type='text/css', headers=headers)
    return FileResponse(target, headers=headers)


def _load_admin_creds():
    cred_dir = os.environ.get('CREDENTIALS_DIRECTORY', '')
    p = Path(cred_dir) / 'admin.json' if cred_dir else Path('/etc/mashiro-dict/admin-auth.json')
    if not p.is_file():
        return None
    try:
        return json.loads(p.read_text(encoding='utf-8'))
    except Exception:
        return None


def _sign_admin_session(username: str, secret: str, exp: int) -> str:
    payload = f'{username}:{exp}'
    sig = hmac.new(secret.encode(), payload.encode(), 'sha256').hexdigest()
    return f'{payload}:{sig}'


def _verify_admin_session(request: Request) -> bool:
    creds = _load_admin_creds()
    if not creds:
        return False
    token = request.cookies.get('dict_admin_session', '')
    parts = token.split(':')
    if len(parts) != 3:
        return False
    username, exp_s, sig = parts
    if username != creds.get('username'):
        return False
    try:
        exp = int(exp_s)
    except ValueError:
        return False
    if exp < int(time.time()):
        return False
    expected = hmac.new(creds['session_secret'].encode(), f'{username}:{exp}'.encode(), 'sha256').hexdigest()
    return hmac.compare_digest(sig, expected)


@app.post('/api/dict/admin/login')
async def admin_login(request: Request):
    creds = _load_admin_creds()
    if not creds:
        raise HTTPException(503, 'Admin auth not configured')
    try:
        body = await request.json()
    except Exception:
        raise HTTPException(400, 'Invalid JSON')
    user = str(body.get('username', '')).strip()
    pw = str(body.get('password', ''))
    pw_hash = hashlib.pbkdf2_hmac('sha256', pw.encode(), creds['salt'].encode(), 200000).hex()
    if not (hmac.compare_digest(user, creds['username']) and hmac.compare_digest(pw_hash, creds['password_hash'])):
        raise HTTPException(401, '用户名或密码错误')
    max_age = 365 * 86400
    exp = int(time.time()) + max_age
    cookie_val = _sign_admin_session(user, creds['session_secret'], exp)
    resp = Response(json.dumps({'ok': True, 'username': user}), media_type='application/json')
    resp.set_cookie(
        'dict_admin_session',
        cookie_val,
        max_age=max_age,
        httponly=True,
        secure=True,
        samesite='lax',
        path='/',
    )
    return resp


@app.post('/api/dict/admin/logout')
def admin_logout():
    resp = Response(json.dumps({'ok': True}), media_type='application/json')
    resp.delete_cookie('dict_admin_session', path='/')
    return resp


@app.get('/api/dict/admin/stats')
def admin_stats(request: Request, refresh: int = 0):
    if not _verify_admin_session(request):
        raise HTTPException(401, 'Unauthorized')
    from admin_stats import collect_admin_stats
    return collect_admin_stats(force=bool(refresh))

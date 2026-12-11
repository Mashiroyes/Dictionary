"""Patch captured live files deterministically; fail if the live baseline differs."""
from pathlib import Path

root = Path(__file__).resolve().parents[1]
live = root.parent / 'live'
out = root / 'deploy' / 'web'
out.mkdir(parents=True, exist_ok=True)

def once(text, old, new):
    if text.count(old) != 1:
        raise RuntimeError(f'expected one occurrence, found {text.count(old)}: {old[:100]}')
    return text.replace(old, new, 1)

app = (live / 'plan-app-live-dict.js').read_text(encoding='utf-8')
app = "const dictionaryPage=document.createElement('section');dictionaryPage.id='dictionary-page';dictionaryPage.className='page';dictionaryPage.hidden=true;document.querySelector('.app-shell').appendChild(dictionaryPage);\n" + app
app = once(app, "const allowed=['diary-page'", "const allowed=['dictionary-page','diary-page'")
(out / 'app.js').write_text(app, encoding='utf-8')

toolbar = (live / 'plan-toolbar-live-dict.js').read_text(encoding='utf-8')
old = 'const rc=[{name:"概览"'
component = (root / 'frontend/dictionary-component.js').read_text(encoding='utf-8')
toolbar = once(toolbar, old, component + '\n' + old)
recommend = '{name:"每日推荐",icon:Ll,pages:[["recommendations-books-page","书籍推荐"],["recommendations-quotes-page","美句推荐"]]},'
diary = '{name:"日记",icon:Ll,pages:[["diary-page","日记"]]},'
toolbar = once(toolbar, recommend, '')
toolbar = once(toolbar, diary, '')
bookmark = '{name:"收藏",icon:cu,pages:[["tools-page","工具导航"],["books-page","书籍清单"],["saved-listening-page","英语视频收藏"],["bookmarks-page","网页收藏"]]},'
toolbar = once(toolbar, bookmark, bookmark + '{name:"词典",icon:Ll,pages:[["dictionary-page","词典"]]},' + recommend)
toolbox = '{name:"工具箱",icon:aj,pages:[["carrier-page","话费与流量"],["telecom-sign-page","电信签到"],["sign-tasks-page","自动任务"]]},'
toolbar = once(toolbar, toolbox, toolbox + diary)
mount = 'const mc=document.querySelector(".app-shell");'
toolbar = once(toolbar, mount, 'const dictionaryHost=document.getElementById("dictionary-page");dictionaryHost&&se(dictionaryHost).render(i.jsx(DictionaryPage,{}));' + mount)
# Preserve the two live Nginx substitutions used for the Magpie service.
toolbar = once(toolbar, 'const Ah=["Fast Sync","OpenList","Antigravity Tools","CPA","AIStudio2API"];', 'const Ah=["Fast Sync","OpenList","Antigravity Tools","CPA","AIStudio2API","Magpie"];')
toolbar = once(toolbar, 'async function s(a){o(a,{pending:!0});try{const l=await fetch("/api/link?name="+', 'async function s(a){if(a==="Magpie"){o(a,{url:"https://aliyun-2c2g40g.tail87943f.ts.net:3431/",note:"仅限 Tailscale 私网 · Magpie 管理后台"});return}o(a,{pending:!0});try{const l=await fetch("/api/link?name="+')
(out / 'shadcn-toolbar.js').write_text(toolbar, encoding='utf-8')

index = (live / 'plan-index-live-dict.html').read_text(encoding='utf-8')
index = once(index, '</head>', '<link rel="stylesheet" href="/api/dict/ui.css"></head>')
(out / 'index.html').write_text(index, encoding='utf-8')
(out / 'dictionary-ui.css').write_text((root / 'frontend/dictionary.css').read_text(encoding='utf-8'), encoding='utf-8')
print('frontend patched')

from pathlib import Path
import shutil, time
p=Path('/opt/mashiro-dict/app/public')
b=Path('/opt/mashiro-dict')/('pin-image-backup-'+time.strftime('%Y%m%d-%H%M%S'))
b.mkdir()
for name in ['dictionary.js','dictionary.css','index.html']: shutil.copy2(p/name,b/name)
s=(p/'dictionary.js').read_text()
def sub(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
sub('z=W.useRef(0),E=W.useRef(null);','[pins,setPins]=W.useState(()=>{try{let v=JSON.parse(localStorage.getItem("dict-pins-v1")||"[]");return Array.isArray(v)?v.filter(x=>typeof x==="string"):[]}catch{return []}}),z=W.useRef(0),E=W.useRef(null);')
sub('let za=I=>u(', 'let togglePin=id=>setPins(old=>{let next=old.includes(id)?old.filter(x=>x!==id):[...old,id];try{localStorage.setItem("dict-pins-v1",JSON.stringify(next))}catch{}return next}),za=I=>u(')
sub('R.entries.push(I)}),k.jsxs(', 'R.entries.push(I)}),Ua.sort((a,b)=>{let x=pins.indexOf(a.item.dict_id),y=pins.indexOf(b.item.dict_id);return x<0?(y<0?0:1):y<0?-1:x-y}),k.jsxs(')
sub('children:"\\u672C\\u6B21\\u67E5\\u8BE2"}),El.map(I=>{let R=Ua.filter(T=>T.group.id===I.id);', 'children:"\\u672C\\u6B21\\u67E5\\u8BE2"}),pins.some(id=>tt.has(id))&&k.jsxs("section",{className:"dictionary-toc-group dictionary-pinned",children:[k.jsx("div",{className:"dictionary-toc-group-title",children:k.jsx("strong",{children:"置顶"})}),Ua.filter(T=>pins.includes(T.item.dict_id)).map(T=>k.jsxs("button",{type:"button",className:"dictionary-toc-item"+(m===T.id?" is-active":""),onClick:()=>ol(T.id),children:[k.jsx("strong",{children:T.item.name}),T.entries.length>1&&k.jsx("span",{className:"dictionary-toc-count",children:"×"+T.entries.length})]},T.id))]}),El.map(I=>{let R=Ua.filter(T=>T.group.id===I.id&&!pins.includes(T.item.dict_id));')
sub('k.jsx(Kr,{type:"button",variant:"outline",size:"sm",className:"dictionary-collapse","aria-expanded":!ma', 'k.jsx("button",{type:"button",className:"dictionary-pin"+(pins.includes(R.dict_id)?" is-pinned":""),"aria-pressed":pins.includes(R.dict_id),onClick:()=>togglePin(R.dict_id),children:pins.includes(R.dict_id)?"取消置顶":"置顶"}),k.jsx(Kr,{type:"button",variant:"outline",size:"sm",className:"dictionary-collapse","aria-expanded":!ma')
sub('l.appendChild(f),e.dict_id==="lu-gusun"','l.appendChild(f),e.dict_id==="daijisen"&&(()=>{let d=document.createElement("style");d.textContent=".dict-content img:not(.gaiji):not(.icon):not([src$=\\\".svg\\\"]){zoom:.5}";l.appendChild(d)})(),e.dict_id==="lu-gusun"')
(p/'dictionary.js').write_text(s)
with (p/'dictionary.css').open('a') as f: f.write('\n.dictionary-pin{border:1px solid #cbd5e1;border-radius:6px;background:#fff;color:#475569;padding:5px 10px;cursor:pointer;font:inherit;white-space:nowrap}.dictionary-pin.is-pinned{color:#0f766e;border-color:#5fb3a2;background:#e6f5f1}.dictionary-pinned .dictionary-toc-group-title{background:#e6f5f1;color:#0f766e}.dictionary-card-heading{gap:8px}\n')
h=(p/'index.html').read_text();h=h.replace('v=20261211-27','v=20261211-pin1');(p/'index.html').write_text(h)
print('Backup:',b)

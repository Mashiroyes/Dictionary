from pathlib import Path
p=Path('/opt/mashiro-dict/app')
server=p/'dict_server.py'
s=server.read_text()
old="    return [{'id': r['id'], 'name':r['name'], 'lang':r['lang'], 'priority':r['priority'], 'css':json.loads(r['css'])} for r in rows]"
new="""    defaults_path = Path(os.environ.get('DICT_DEFAULTS_FILE', '/etc/mashiro-dict/dictionary-defaults.json'))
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
        enabled, pinned, order = config.get('default_enabled', True), config.get('default_pinned', False), config.get('default_order', r['priority'])
        result.append({'id': r['id'], 'name': r['name'], 'lang': r['lang'], 'priority': r['priority'], 'css': json.loads(r['css']), 'default_enabled': enabled if isinstance(enabled, bool) else True, 'default_pinned': pinned if isinstance(pinned, bool) else False, 'default_order': order if isinstance(order, (int, float)) and not isinstance(order, bool) else r['priority']})
    return sorted(result, key=lambda d: (d['default_order'], d['id']))"""
assert s.count(old)==1
server.write_text(s.replace(old,new))
pub=p/'public'; js=pub/'dictionary.js'; s=js.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:180],s.count(a))
 s=s.replace(a,b,1)
helper='''const prefKey="dict_user_prefs_v1";
function prefRead(){try{const x=JSON.parse(localStorage.getItem(prefKey)||"{}");return x&&typeof x==="object"&&!Array.isArray(x)?x:{}}catch{return {}}}
function prefDefaults(ds){return [...ds].sort((a,b)=>a.default_order-b.default_order||a.id.localeCompare(b.id)).map(x=>x.id)}
function prefMerge(ds,p){const ids=prefDefaults(ds),valid=new Set(ids),arr=k=>Array.isArray(p[k])?p[k].filter(x=>valid.has(x)):[],enabled=new Set(arr("enabled")),disabled=new Set(arr("disabled")),pinned=new Set(arr("pinned")),unpinned=new Set(arr("unpinned"));const order=[...new Set(arr("customOrder"))];for(const id of ids)if(!order.includes(id))order.push(id);const byId=new Map(ds.map(d=>[d.id,d]));return {order,selected:ids.filter(id=>enabled.has(id)||(!disabled.has(id)&&byId.get(id).default_enabled)),pins:order.filter(id=>pinned.has(id)||(!unpinned.has(id)&&byId.get(id).default_pinned))}}
function prefSave(ds,state){const p={},defaults=prefDefaults(ds),sel=new Set(state.selected),pin=new Set(state.pins);for(const [key,fn] of [["enabled",d=>sel.has(d.id)&&!d.default_enabled],["disabled",d=>!sel.has(d.id)&&d.default_enabled],["pinned",d=>pin.has(d.id)&&!d.default_pinned],["unpinned",d=>!pin.has(d.id)&&d.default_pinned]]){let a=ds.filter(fn).map(d=>d.id);if(a.length)p[key]=a}if(JSON.stringify(state.order)!==JSON.stringify(defaults))p.customOrder=state.order;try{Object.keys(p).length?localStorage.setItem(prefKey,JSON.stringify(p)):localStorage.removeItem(prefKey)}catch{}return p}
function prefMigrate(ds){let p=prefRead();try{if(localStorage.getItem(prefKey)!==null)return p;let old=JSON.parse(localStorage.getItem("dict-selection-v1")||"null"),pins=JSON.parse(localStorage.getItem("dict-pins-v1")||"null");if(old&&Array.isArray(old.selected)&&Array.isArray(old.known)){p.enabled=ds.filter(d=>old.known.includes(d.id)&&old.selected.includes(d.id)&&!d.default_enabled).map(d=>d.id);p.disabled=ds.filter(d=>old.known.includes(d.id)&&!old.selected.includes(d.id)&&d.default_enabled).map(d=>d.id)}if(Array.isArray(pins))p.pinned=pins;localStorage.removeItem("dict-selection-v1");localStorage.removeItem("dict-pins-v1");if(Object.keys(p).length)localStorage.setItem(prefKey,JSON.stringify(p))}catch{}return p}
'''
replace('function Pv(){',helper+'function Pv(){')
start='[pins,setPins]=W.useState(()=>{try{let v=JSON.parse(localStorage.getItem("dict-pins-v1")||"[]");return Array.isArray(v)?v.filter(x=>typeof x==="string"):[]}catch{return []}}),z=W.useRef(0)'
replace(start,'[prefs,setPrefs]=W.useState({}),z=W.useRef(0)')
replace('let R=null;try{R=JSON.parse(localStorage.getItem("dict-selection-v1")||"null")}catch{}let _=R&&Array.isArray(R.selected)&&Array.isArray(R.known),me=I.map(T=>T.id);u(_?me.filter(T=>R.selected.includes(T)||!R.known.includes(T)):me),f(I)','let R=prefMigrate(I);setPrefs(R),u(prefMerge(I,R).selected),f(I)')
replace('W.useEffect(()=>{if(o.length)try{localStorage.setItem("dict-selection-v1",JSON.stringify({selected:l,known:o.map(I=>I.id)}))}catch{}},[o,l]),','')
old='let togglePin=id=>setPins(old=>{let next=old.includes(id)?old.filter(x=>x!==id):[...old,id];try{localStorage.setItem("dict-pins-v1",JSON.stringify(next))}catch{}return next}),za=I=>u(R=>R.includes(I)?R.filter(_=>_!==I):[...R,I]),'
new='let state=prefMerge(o,prefs),pins=state.pins,applyState=next=>{setPrefs(prefSave(o,next));u(next.selected)},togglePin=id=>applyState({...state,pins:pins.includes(id)?pins.filter(x=>x!==id):[...pins,id]}),za=id=>applyState({...state,selected:l.includes(id)?l.filter(x=>x!==id):[...l,id]}),moveDict=(id,delta)=>{let order=[...state.order],i=order.indexOf(id),j=i+delta;if(i<0||j<0||j>=order.length)return;[order[i],order[j]]=[order[j],order[i]];applyState({...state,order})},resetPrefs=()=>{try{localStorage.removeItem(prefKey);localStorage.removeItem("dict-selection-v1");localStorage.removeItem("dict-pins-v1")}catch{}setPrefs({});u(prefMerge(o,{}).selected)},'
replace(old,new)
replace('return x<0?(y<0?0:1):y<0?-1:x-y','return x<0?(y<0?state.order.indexOf(a.item.dict_id)-state.order.indexOf(b.item.dict_id):1):y<0?-1:x-y')
old='u(R=>I.every(_=>R.includes(_))?R.filter(_=>!I.includes(_)):[...new Set([...R,...I])])'
new='applyState({...state,selected:I.every(_=>l.includes(_))?l.filter(_=>!I.includes(_)):[...new Set([...l,...I])]})'
replace(old,new)
needle='},I.id)})}),v&&k.jsxs("div",{id:"dictionary-filter-panel"'
replacement='},I.id)}).concat([k.jsx(Kr,{type:"button",variant:"outline",size:"sm",className:"dictionary-group-button",onClick:()=>D(v==="preferences"?null:"preferences"),children:"排序与默认"},"preferences")])}),v==="preferences"&&k.jsxs("div",{className:"dictionary-filter-panel dictionary-preferences",children:[k.jsxs("div",{className:"dictionary-pref-heading",children:[k.jsx("strong",{children:"词典顺序与置顶"}),k.jsx("button",{type:"button",className:"dictionary-select-all",onClick:resetPrefs,children:"恢复默认设置"})]}),state.order.map((id,index)=>{let d=o.find(x=>x.id===id);return k.jsxs("div",{className:"dictionary-pref-row",children:[k.jsx("span",{className:"dictionary-pref-name",children:d.name}),k.jsx("button",{type:"button",onClick:()=>togglePin(id),"aria-pressed":pins.includes(id),children:pins.includes(id)?"取消置顶":"置顶"}),k.jsx("button",{type:"button",disabled:index===0,onClick:()=>moveDict(id,-1),"aria-label":"上移 "+d.name,children:"↑"}),k.jsx("button",{type:"button",disabled:index===state.order.length-1,onClick:()=>moveDict(id,1),"aria-label":"下移 "+d.name,children:"↓"})]},id)})]}),v&&v!=="preferences"&&k.jsxs("div",{id:"dictionary-filter-panel"'
replace(needle,replacement)
js.write_text(s)
css=pub/'dictionary.css';css.write_text(css.read_text()+'''\n.dictionary-pref-heading,.dictionary-pref-row{display:flex;align-items:center;gap:8px}.dictionary-pref-heading{justify-content:space-between;margin-bottom:10px}.dictionary-pref-row{padding:5px 0}.dictionary-pref-name{flex:1;min-width:0}.dictionary-pref-row button{padding:4px 8px;border:1px solid #cbd5e1;border-radius:5px;background:white;color:#475569;cursor:pointer;white-space:nowrap}.dictionary-pref-row button[aria-pressed=true]{color:#0f766e;background:#e6f5f1}.dictionary-pref-row button:disabled{opacity:.35;cursor:default}\n''')
h=pub/'index.html';h.write_text(h.read_text().replace('20261211-pin1','20261211-prefs2'))
print('patched backend and frontend')

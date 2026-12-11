from pathlib import Path
p=Path('/opt/mashiro-dict/app/public');j=p/'dictionary.js';s=j.read_text()
def once(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
helper='''function lookupCount(word,increment){let key=word.normalize("NFKC").trim().toLowerCase(),data={};try{let v=JSON.parse(localStorage.getItem("dict_lookup_counts_v1")||"{}");if(v&&typeof v==="object"&&!Array.isArray(v))data=v}catch{}let previous=Object.prototype.hasOwnProperty.call(data,key)&&Number.isSafeInteger(data[key])&&data[key]>=0?data[key]:0;let count=increment?previous+1:previous;if(increment){try{Object.defineProperty(data,key,{value:count,writable:true,enumerable:true,configurable:true});localStorage.setItem("dict_lookup_counts_v1",JSON.stringify(data))}catch{}}return count}
'''
once('function Pv(){',helper+'function Pv(){')
once('[settingsOpen,setSettingsOpen]=W.useState(false),z=W.useRef(0)','[settingsOpen,setSettingsOpen]=W.useState(false),[queryCount,setQueryCount]=W.useState(null),z=W.useRef(0)')
once('if(I=I.trim(),!I)return;if(t(I),x(!1),d([]),D(null),R)', 'if(I=I.trim(),!I)return;if(setQueryCount({word:I,count:lookupCount(I,false)}),t(I),x(!1),d([]),D(null),R)')
once('T===z.current){c(Ma),b({}),i(Ma.length?', 'T===z.current){setQueryCount({word:I,count:lookupCount(I,R)}),c(Ma),b({}),i(Ma.length?')
once('k.jsx(Kr,{type:"submit",disabled:p,children:"\\u67E5\\u8BE2"})]}),k.jsxs("div",{className:"dictionary-filter-area"','k.jsx(Kr,{type:"submit",disabled:p,children:"\\u67E5\\u8BE2"}),queryCount&&queryCount.word===a.trim()&&queryCount.count>0&&k.jsxs("span",{className:"dictionary-query-count",role:"status",children:["第 ",queryCount.count," 次查询"]})]}),k.jsxs("div",{className:"dictionary-filter-area"')
j.write_text(s)
c=p/'dictionary.css';c.write_text(c.read_text()+'''\n.dictionary-search .dictionary-input{flex:0 1 325px;max-width:325px}.dictionary-query-count{align-self:center;flex:none;white-space:nowrap;color:#64798d;font-size:14px}@media(max-width:600px){.dictionary-search .dictionary-input{flex:0 1 50%;max-width:50%}.dictionary-query-count{font-size:12px}}\n''')
h=p/'index.html';s=h.read_text();assert '20261211-static12' in s;h.write_text(s.replace('20261211-static12','20261211-count13'));print('updated')

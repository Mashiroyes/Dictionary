from pathlib import Path
p=Path('/opt/mashiro-dict/app/public');j=p/'dictionary.js';s=j.read_text();start=s.index('function lookupCount(');end=s.index('function Pv(){',start)
new='''function lookupRecords(){try{const v=JSON.parse(localStorage.getItem("dict_lookup_counts_v1")||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch{return {}}}
function lookupKey(word){return word.normalize("NFKC").trim().toLowerCase()}
function lookupPrevious(word){const data=lookupRecords(),key=lookupKey(word),entry=Object.prototype.hasOwnProperty.call(data,key)?data[key]:null;return entry&&typeof entry==="object"&&Number.isFinite(entry.previousQueriedAt)?entry.previousQueriedAt:null}
function lookupCount(word,increment){
 const key=lookupKey(word),data=lookupRecords(),entry=Object.prototype.hasOwnProperty.call(data,key)?data[key]:null;
 let count=Number.isSafeInteger(entry)&&entry>=0?entry:entry&&Number.isSafeInteger(entry.count)&&entry.count>=0?entry.count:0;
 const last=entry&&typeof entry==="object"&&Number.isFinite(entry.lastCountedAt)?entry.lastCountedAt:0,now=Date.now();
 if(increment){
  const shouldCount=!last||now-last>=1200000;if(shouldCount)count++;
  const previous=entry&&typeof entry==="object"&&Number.isFinite(entry.lastQueriedAt)?entry.lastQueriedAt:null;
  try{Object.defineProperty(data,key,{value:{count,lastCountedAt:shouldCount?now:last,lastQueriedAt:now,previousQueriedAt:previous},writable:true,enumerable:true,configurable:true});localStorage.setItem("dict_lookup_counts_v1",JSON.stringify(data))}catch{}
 }
 return count;
}
'''
s=s[:start]+new+s[end:]
a='setQueryCount({word:I,count:lookupCount(I,false)})';b='setQueryCount({word:I,count:lookupCount(I,false),previous:lookupPrevious(I)})';assert s.count(a)==1;s=s.replace(a,b)
a='setQueryCount({word:I,count:lookupCount(I,R)})';b='setQueryCount({word:I,count:lookupCount(I,R),previous:lookupPrevious(I)})';assert s.count(a)==1;s=s.replace(a,b)
a='children:["第 ",queryCount.count," 次查询"]})]}),k.jsxs("div",{className:"dictionary-filter-area"';b='children:["第 ",queryCount.count," 次查询"]}),queryCount&&queryCount.word===a.trim()&&queryCount.previous&&k.jsxs("span",{className:"dictionary-last-query",children:["上次查询：",new Date(queryCount.previous).toLocaleString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false})]})]}),k.jsxs("div",{className:"dictionary-filter-area"';assert s.count(a)==1;s=s.replace(a,b);j.write_text(s)
c=p/'dictionary.css';c.write_text(c.read_text()+'''\n.dictionary-last-query{align-self:center;color:#64798d;font-size:13px;white-space:nowrap}@media(max-width:600px){.dictionary-search{flex-wrap:wrap}.dictionary-last-query{flex:1 0 100%;font-size:12px}}\n''')
h=p/'index.html';s=h.read_text();assert '20261211-count14' in s;h.write_text(s.replace('20261211-count14','20261211-last15'));print('updated')

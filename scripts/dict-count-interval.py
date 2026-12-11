from pathlib import Path
p=Path('/opt/mashiro-dict/app/public');j=p/'dictionary.js';s=j.read_text();start=s.index('function lookupCount(');end=s.index('function Pv(){',start)
new='''function lookupCount(word,increment){
 const key=word.normalize("NFKC").trim().toLowerCase();let data={};
 try{let v=JSON.parse(localStorage.getItem("dict_lookup_counts_v1")||"{}");if(v&&typeof v==="object"&&!Array.isArray(v))data=v}catch{}
 const entry=Object.prototype.hasOwnProperty.call(data,key)?data[key]:null;
 let count=Number.isSafeInteger(entry)&&entry>=0?entry:entry&&Number.isSafeInteger(entry.count)&&entry.count>=0?entry.count:0;
 const last=entry&&typeof entry==="object"&&Number.isFinite(entry.lastCountedAt)?entry.lastCountedAt:0,now=Date.now();
 if(increment&&(!last||now-last>=1200000)){
  count++;
  try{Object.defineProperty(data,key,{value:{count,lastCountedAt:now},writable:true,enumerable:true,configurable:true});localStorage.setItem("dict_lookup_counts_v1",JSON.stringify(data))}catch{}
 }
 return count;
}
'''
s=s[:start]+new+s[end:];j.write_text(s)
h=p/'index.html';s=h.read_text();assert '20261211-count13' in s;h.write_text(s.replace('20261211-count13','20261211-count14'));print('updated')

from pathlib import Path
p=Path('/opt/mashiro-dict/app/public');j=p/'dictionary.js';s=j.read_text();a=''' if(increment){
  const shouldCount=!last||now-last>=1200000;if(shouldCount)count++;
  const previous=entry&&typeof entry==="object"&&Number.isFinite(entry.lastQueriedAt)?entry.lastQueriedAt:null;
  try{Object.defineProperty(data,key,{value:{count,lastCountedAt:shouldCount?now:last,lastQueriedAt:now,previousQueriedAt:previous},writable:true,enumerable:true,configurable:true});localStorage.setItem("dict_lookup_counts_v1",JSON.stringify(data))}catch{}
 }''';b=''' if(increment&&(!last||now-last>=1200000)){
  count++;
  const previous=entry&&typeof entry==="object"&&Number.isFinite(entry.lastQueriedAt)?entry.lastQueriedAt:null;
  try{Object.defineProperty(data,key,{value:{count,lastCountedAt:now,lastQueriedAt:now,previousQueriedAt:previous},writable:true,enumerable:true,configurable:true});localStorage.setItem("dict_lookup_counts_v1",JSON.stringify(data))}catch{}
 }''';assert s.count(a)==1;j.write_text(s.replace(a,b))
h=p/'index.html';s=h.read_text();assert '20261211-relative17' in s;h.write_text(s.replace('20261211-relative17','20261211-interval18'));print('updated')

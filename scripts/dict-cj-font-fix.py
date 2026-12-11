from pathlib import Path
p=Path('/opt/mashiro-dict/app/public')
j=p/'dictionary.js';s=j.read_text();a='l.appendChild(f),e.dict_id==="shogakukan-jc3"';b='l.appendChild(f),e.dict_id==="shogakukan-cj3"&&(()=>{let d=document.createElement("style");d.textContent=".dict-content .xxg-entry,.dict-content .xxg-entry .excf,.dict-content .xxg-entry .description,.dict-content .xxg-entry p[data-orgtag=meaning],.dict-content .xxg-entry p[data-orgtag=example],.dict-content .xxg-entry a{font-size:inherit}";l.appendChild(d)})(),e.dict_id==="shogakukan-jc3"';assert s.count(a)==1;s=s.replace(a,b);j.write_text(s)
h=p/'index.html';s=h.read_text();assert '20261211-font5' in s;h.write_text(s.replace('20261211-font5','20261211-font6'))
print('updated')

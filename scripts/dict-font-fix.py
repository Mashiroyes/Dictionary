from pathlib import Path
p=Path('/opt/mashiro-dict/app/public')
j=p/'dictionary.js';s=j.read_text();a='l.appendChild(f),e.dict_id==="daijisen"';b='l.appendChild(f),e.dict_id==="shogakukan-jc3"&&(()=>{let d=document.createElement("style");d.textContent=".dict-content div:not(.wr){font-size:inherit}";l.appendChild(d)})(),e.dict_id==="daijisen"';assert s.count(a)==1;s=s.replace(a,b);j.write_text(s)
h=p/'index.html';s=h.read_text();assert '20261211-prefs4' in s;h.write_text(s.replace('20261211-prefs4','20261211-font5'))
print('updated')

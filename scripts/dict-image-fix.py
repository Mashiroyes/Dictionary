from pathlib import Path
p=Path('/opt/mashiro-dict/app/public/dictionary.js')
s=p.read_text(); a='d.textContent=".dict-content img:not(.gaiji):not(.icon):not([src$=\\\".svg\\\"]){zoom:.5}"'; b='d.textContent=".dict-content img:not(.gaiji):not(.icon):not([src$=\\\".svg\\\"]){zoom:.5;max-width:50%}@media(max-width:600px){.dict-content img:not(.gaiji):not(.icon):not(.FIGm):not(.sentiment-mark):not([src$=\\\".svg\\\"]){max-width:21%}}"'; assert s.count(a)==1; p.write_text(s.replace(a,b))
h=Path('/opt/mashiro-dict/app/public/index.html');h.write_text(h.read_text().replace('20261211-prefs2','20261211-prefs3'))

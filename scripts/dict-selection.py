from pathlib import Path
p=Path('/opt/mashiro-dict/app/public');j=p/'dictionary.js';s=j.read_text()
helper='''let selectionLookupButton=null,selectionLookupOwner=null;
function setupSelectionLookup(root,onLookup){
 let timer=null;
 function hide(){if(selectionLookupOwner?.root===root){selectionLookupButton.hidden=true;selectionLookupOwner=null}}
 function check(){
  const selection=typeof root.getSelection==="function"?root.getSelection():document.getSelection();
  if(!selection||selection.isCollapsed||!selection.anchorNode||selection.anchorNode.getRootNode()!==root){hide();return}
  const word=selection.toString().trim().replace(/\\s+/g," ");
  if(!word||word.length>128||!selection.rangeCount){hide();return}
  const rect=selection.getRangeAt(0).getBoundingClientRect();if(!rect.width&&!rect.height){hide();return}
  if(!selectionLookupButton){
   selectionLookupButton=document.createElement("button");selectionLookupButton.type="button";selectionLookupButton.className="dictionary-selection-lookup";selectionLookupButton.textContent="查询";selectionLookupButton.hidden=true;document.body.appendChild(selectionLookupButton);
   selectionLookupButton.addEventListener("pointerdown",event=>event.preventDefault());
   selectionLookupButton.addEventListener("click",()=>{const owner=selectionLookupOwner;if(!owner)return;selectionLookupButton.hidden=true;selectionLookupOwner=null;document.getSelection()?.removeAllRanges();owner.onLookup(owner.word)});
  }
  selectionLookupOwner={root,word,onLookup};selectionLookupButton.hidden=false;
  const width=selectionLookupButton.offsetWidth,height=selectionLookupButton.offsetHeight;
  selectionLookupButton.style.left=Math.max(6,Math.min(innerWidth-width-6,rect.left+(rect.width-width)/2))+"px";
  selectionLookupButton.style.top=(rect.top>height+8?rect.top-height-8:Math.min(innerHeight-height-6,rect.bottom+8))+"px";
 }
 function schedule(){clearTimeout(timer);timer=setTimeout(check,120)}
 function outside(event){if(selectionLookupButton&&!event.composedPath().includes(selectionLookupButton))hide()}
 root.addEventListener("mouseup",schedule);root.addEventListener("touchend",schedule);document.addEventListener("selectionchange",schedule);document.addEventListener("pointerdown",outside);window.addEventListener("scroll",hide,true);window.addEventListener("resize",hide);
 return ()=>{clearTimeout(timer);hide();root.removeEventListener("mouseup",schedule);root.removeEventListener("touchend",schedule);document.removeEventListener("selectionchange",schedule);document.removeEventListener("pointerdown",outside);window.removeEventListener("scroll",hide,true);window.removeEventListener("resize",hide)}
}
'''
a='function Hv({item:e,onLookup:a})';assert s.count(a)==1;s=s.replace(a,helper+a,1)
a='return l.addEventListener("click",r),()=>l.removeEventListener("click",r)';b='let cleanupSelection=setupSelectionLookup(l,a);return l.addEventListener("click",r),()=>{cleanupSelection();l.removeEventListener("click",r)}';assert s.count(a)==1;s=s.replace(a,b,1);j.write_text(s)
c=p/'dictionary.css';c.write_text(c.read_text()+'\n.dictionary-selection-lookup{position:fixed;z-index:1000;border:0;border-radius:7px;padding:7px 14px;background:#087fae;color:white;font:500 14px/1.2 system-ui,sans-serif;box-shadow:0 3px 12px #142f4555;cursor:pointer}.dictionary-selection-lookup[hidden]{display:none}\n')
h=p/'index.html';s=h.read_text();assert '20261211-align8' in s;h.write_text(s.replace('20261211-align8','20261211-select9'))
print('updated')

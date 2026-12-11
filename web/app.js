const diaryPage=document.createElement('section');diaryPage.id='diary-page';diaryPage.className='page';diaryPage.hidden=true;document.querySelector('.app-shell').appendChild(diaryPage);
let csrf='',busy=false;
const $=id=>document.getElementById(id); const esc=s=>String(s??'未知').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bytes=n=>Number.isFinite(n)?(n/1024**3).toFixed(1)+' GB':'未知';
const date=s=>{if(!s)return '未知';let d=new Date(s);return Number.isNaN(d.valueOf())?'未知':d.toLocaleString('zh-CN',{hour12:false})};
const row=(a,b)=>`<div class="row"><span>${esc(a)}</span><strong>${esc(b)}</strong></div>`;
function render(d){
 window.planStatusFailed=false;window.dispatchEvent(new CustomEvent('plan-status-error',{detail:false}));
 window.planLatestStatus=d;window.dispatchEvent(new CustomEvent('plan-status',{detail:d}));
 $('sync').disabled=!d.computerOnline;

}
async function refresh(){if(busy)return;busy=true;try{let r=await fetch('/api/status',{cache:'no-store'});if(!r.ok&&(r.status===503||r.status===429)){await new Promise(ok=>setTimeout(ok,1200));r=await fetch('/api/status',{cache:'no-store'})}if(!r.ok)throw Error();render(await r.json())}catch(e){window.planStatusFailed=true;window.dispatchEvent(new CustomEvent('plan-status-error',{detail:true}))}finally{busy=false}}
(async()=>{try{csrf=(await (await fetch('/api/token')).json()).token}catch(e){}await refresh();setInterval(refresh,10000)})();

function showPage(){
 const allowed=['diary-page','recommendations-page','recommendations-books-page','recommendations-quotes-page','overview','plan-page','query-page','subscriptions-page','bookmarks-page','tools-page','books-page','saved-listening-page','english-page','english-calendar','english-vocabulary','sync-page','links-page','process-page','carrier-page','telecom-sign-page','sign-tasks-page','settings-page'];
 const selected=allowed.includes(location.hash.slice(1))?location.hash.slice(1):'overview';
 const visiblePage=(selected==='recommendations-books-page'||selected==='recommendations-quotes-page')?'recommendations-page':selected==='english-calendar'||selected==='english-vocabulary'?'english-page':selected;
 document.querySelectorAll('.page').forEach(page=>{page.hidden=page.id!==visiblePage});
 document.querySelectorAll('.navigation a').forEach(link=>{if(link.dataset.page===selected||(selected==='carrier-page'&&link.dataset.page==='process-page'))link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')});
}
window.addEventListener('hashchange',showPage);
showPage();


async function generateReport(kind){const c=JSON.parse(localStorage.getItem('plan-ai-public')||'{}');c.key=sessionStorage.getItem('plan-ai-key')||'';if(!c.base||(!c.key&&c.base.replace(/\/$/,'')!=='http://127.0.0.1:8045/v1')||!c.model){$('cal-status').textContent='请先在设置中填写 API 和模型。';location.hash='#settings-page';return}if(!confirm('生成报告会将所选时间的计划数据发送到 '+c.base+'。确认继续？'))return;let date=$('cal-month').value||new Date().toLocaleDateString('sv-SE').slice(0,7);const reportName=kind==='day'?'日报':kind==='week'?'周报':'月报';const report=window.planReportDialog;if(report)report.show(reportName,'正在读取计划并请求模型…');else{$('report-title').textContent=reportName;$('report-output').textContent='正在读取计划并请求模型…';$('report-dialog').showModal()}try{let data;if(kind==='day'){data=await planApi('/api/plan-day?date='+encodeURIComponent(new Date().toLocaleDateString('sv-SE')))}else if(kind==='week'){let d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);let days=[];for(let i=0;i<7;i++){let x=new Date(d);x.setDate(d.getDate()+i);days.push(await planApi('/api/plan-day?date='+encodeURIComponent(x.toLocaleDateString('sv-SE'))))}data={days}}else{data=await planApi('/api/plan-month?month='+encodeURIComponent(date))}let prompt=`请根据提供的计划数据生成${kind==='day'?'日报':kind==='week'?'周报':'月报'}。用中文，分为：完成情况、时间投入、问题、下一步建议；不要推测未完成原因，不要编造数据。数据：${JSON.stringify(data)}`;let r=await fetch('/api/ai-chat',{method:'POST',headers:{'Content-Type':'application/json','X-Requested-With':'PlanDashboard','X-CSRF-Token':csrf},body:JSON.stringify({base:c.base,key:c.key,model:c.model,messages:[{role:'user',content:prompt}]})});let x=await r.json();if(!r.ok)throw Error(x.error||'HTTP '+r.status);report?report.update(x.choices?.[0]?.message?.content||'模型未返回内容'):$('report-output').textContent=x.choices?.[0]?.message?.content||'模型未返回内容'}catch(e){report?report.update('生成失败：'+e.message):$('report-output').textContent='生成失败：'+e.message}}
$('report-day').onclick=()=>generateReport('day');$('report-week').onclick=()=>generateReport('week');$('report-month').onclick=()=>generateReport('month');

const carrierPage = document.getElementById('process-page');
const carrierDetail = document.createElement('section');
carrierDetail.id='carrier-page'; carrierDetail.className='page'; carrierDetail.hidden=true;
carrierPage.insertAdjacentElement('afterend',carrierDetail);
showPage();
const signPage=document.createElement('section');signPage.id='telecom-sign-page';signPage.className='page';signPage.hidden=true;carrierDetail.insertAdjacentElement('afterend',signPage);
const signTasksPage=document.createElement('section');signTasksPage.id='sign-tasks-page';signTasksPage.className='page';signTasksPage.hidden=true;signPage.insertAdjacentElement('afterend',signTasksPage);showPage();


(()=>{const root=document.createElement('section');root.id='subscriptions-page';root.className='page';root.hidden=true;document.querySelector('#settings-page').insertAdjacentElement('beforebegin',root);showPage()})();

(()=>{
 let TOOL_CATEGORIES=['个人与服务器','AI与效率','开发与技术','素材与设计','语言与学术','生活与业务','其他'];
 let PRESET_CATEGORY_ORDER=TOOL_CATEGORIES.filter(x=>x!=='其他');
 const PIN_STORAGE_KEY='plan-tools-pinned-open';
 const ICON_EXTERNAL='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link workspace-icon" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>';
 const ICON_MORE='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-ellipsis lucide-more-horizontal workspace-icon" aria-hidden="true"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>';
 const ICON_PIN='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>';
 const ICON_EDIT='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>';
 const ICON_TRASH='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>';
 const ICON_CHEVRON='<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

 const root=document.createElement('section');root.id='bookmarks-page';root.className='page';root.hidden=true;
 root.innerHTML=`<div class="subscription-heading"><div><div class="section-kicker">BOOKMARKS</div><h2 id="bm-heading">网页收藏</h2><p>收藏阅读文章与网页资料，用标签快速找到它们。</p></div><div class="subscription-heading-actions"><button id="bm-new" type="button" class="subscription-primary">＋ 添加网页</button><button id="bm-import" type="button">导入书签</button><button id="bm-export" type="button">导出数据</button></div></div><div class="bookmark-tools"><input id="bm-search" type="search" placeholder="搜索标题、网址、作者、备注或标签" aria-label="搜索网页收藏"></div><div class="bookmark-filter-row"><button id="bm-liked-filter" type="button" aria-pressed="false">♡ 喜欢 0</button><div id="bm-filters" class="subscription-filters" aria-label="按标签筛选"></div><button id="bm-rename-tag" type="button" hidden>重命名标签</button></div><div id="bm-list" class="bookmark-list"></div><p id="bm-status" role="status"></p><dialog id="bm-setup"><div class="bm-setup-head"><h3>设置快速收藏</h3><button type="button" id="bm-setup-close" aria-label="关闭">×</button></div><p>在浏览器中新建书签，名称填写“收藏到 Plan”，网址粘贴下面的完整代码。以后浏览网页时点击这个书签即可。</p><textarea id="bm-code" readonly aria-label="书签脚本代码" rows="5"></textarea><button type="button" id="bm-copy">复制代码</button><p id="bm-copy-status" role="status"></p><p>如果浏览器隐藏书签栏，请先显示书签栏。部分网页或浏览器可能限制书签脚本。</p></dialog><dialog id="subscription-dialog-bookmarks"><form id="bm-form"><div class="subscription-dialog-head"><h3 id="bm-title">添加网页</h3><button type="button" id="bm-close" aria-label="关闭">×</button></div><input id="bm-id" type="hidden"><input id="bm-type" type="hidden" value="article"><div id="bm-tool-fields" hidden><label>一级分组<select id="bm-category-select">${TOOL_CATEGORIES.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}<option value="__custom__">自定义分组…</option></select></label><label id="bm-category-custom-wrap" hidden>自定义分组名称<input id="bm-category-custom" maxlength="80" placeholder="输入自定义分组名称"></label><label class="bm-checkbox-row"><input id="bm-pinned" type="checkbox"><span>置顶到「置顶常用」区域</span></label></div><label>网页地址<input id="bm-url" type="url" maxlength="2048" required placeholder="https://example.com"></label><label>标题（可选）<input id="bm-name" maxlength="200" placeholder="留空时自动获取网页标题，失败则使用域名"></label><label id="bm-author-wrap">作者（可选）<input id="bm-author" maxlength="120" placeholder="例如：知乎答主"></label><label>标签（可选）<input id="bm-tags" maxlength="500" placeholder="例如：英语, 工作, 工具"><small>多个标签用逗号分隔</small></label><label>备注（可选）<textarea id="bm-note" maxlength="500" rows="3" placeholder="手动填写备注；留空时自动生成工具介绍"></textarea></label><p id="bm-error" role="alert"></p><div class="subscription-form-actions"><button type="button" id="bm-cancel">取消</button><button class="subscription-primary" type="submit">保存</button></div></form></dialog>`;

 const toolsRoot=document.createElement('section');toolsRoot.id='tools-page';toolsRoot.className='page';toolsRoot.hidden=true;
 toolsRoot.innerHTML=`<div class="subscription-heading"><div><div class="section-kicker">TOOLS NAV</div><h2>工具导航</h2><p>高频工具、个人服务与效率网站入口，按分组集中管理。</p></div><div class="subscription-heading-actions"><button id="tool-new" type="button" class="subscription-primary">＋ 添加工具</button><button id="tool-groups" type="button">管理分组</button><button id="tool-batch-toggle" type="button">批量删除</button><button id="tool-import" type="button">导入书签</button><button id="tool-export" type="button">导出数据</button></div></div><div class="bookmark-tools"><input id="tool-search" type="search" placeholder="搜索工具标题、网址、备注、分组或标签" aria-label="搜索工具导航"></div><div class="bookmark-filter-row"><div id="tool-filters" class="subscription-filters" aria-label="按标签筛选工具"></div></div><div id="tool-batch-bar" class="tool-batch-bar" hidden><span id="tool-batch-count">已选 0 项</span><div class="tool-batch-btns"><button type="button" id="tool-batch-all">全选当前</button><button type="button" id="tool-batch-none">清空选择</button><button type="button" id="tool-batch-del" class="tool-batch-danger" disabled>删除所选</button><button type="button" id="tool-batch-exit">完成</button></div></div><div id="tools-content"></div><p id="tool-status" role="status"></p>`;


 // Reuse the existing controls so their established handlers remain intact.
 const toolbarIcons={search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',groups:'<rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><rect x="3" y="15" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/>',import:'<path d="M12 3v12m-4-4 4 4 4-4M4 17v3h16v-3"/>',export:'<path d="M12 16V4m-4 4 4-4 4 4M4 17v3h16v-3"/>',trash:'<path d="M4 7h16M10 3h4M6 7l1 13h10l1-13M10 11v5m4-5v5"/>'};
 const toolbarIcon=name=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${toolbarIcons[name]}</svg>`;
 function compactToolbar(page,prefix){
  const heading=page.querySelector('.subscription-heading'),actions=heading.querySelector('.subscription-heading-actions'),search=page.querySelector('.bookmark-tools'),filters=page.querySelector('.bookmark-filter-row');
  const bar=document.createElement('div');bar.className='compact-toolbar';heading.before(bar);const right=document.createElement('div');right.className='compact-toolbar-right';bar.append(filters,right);right.append(search,actions);heading.remove();
  const input=search.querySelector('input');input.placeholder=prefix==='tool'?'搜索工具、标签...':'搜索网页、标签...';search.insertAdjacentHTML('afterbegin',toolbarIcon('search'));
  const menu=document.createElement('details');menu.className='compact-more';menu.innerHTML=`<summary aria-label="更多操作" title="更多操作">${toolbarIcon('more')}</summary><div class="compact-menu"></div>`;const panel=menu.querySelector('.compact-menu');
  const rows=prefix==='tool'?[['tool-groups','groups'],['tool-import','import'],['tool-export','export'],['tool-batch-toggle','trash']]:[['bm-import','import'],['bm-export','export']];
  for(const [id,icon] of rows){const button=page.querySelector('#'+id);button.classList.add('compact-menu-item');button.insertAdjacentHTML('afterbegin',toolbarIcon(icon));if(icon==='trash'){button.classList.add('compact-menu-danger');const sep=document.createElement('div');sep.className='compact-menu-separator';panel.append(sep)}panel.append(button)}actions.append(menu);
  panel.addEventListener('click',e=>{if(e.target.closest('button'))menu.open=false});menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}});document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});
 }
 compactToolbar(toolsRoot,'tool');compactToolbar(root,'bm');
 const settingsPage=document.querySelector('#settings-page');
 settingsPage.insertAdjacentElement('beforebegin',root);
 settingsPage.insertAdjacentElement('beforebegin',toolsRoot);
 document.body.append(root.querySelector('#subscription-dialog-bookmarks'));
 showPage();

 const by=id=>document.getElementById(id);
 let records=[],selected=null,onlyLiked=false,showMoreTags=false;
 let collectionReady=false;
 window.planCollectionReady=false;
 function collectionState(state,message=''){window.planCollectionReady=state==='ready';window.dispatchEvent(new CustomEvent('plan-collection-loading',{detail:{ready:window.planCollectionReady}}));for(const [hostId,listId] of [['bm-list','bm-list'],['tools-content','tools-content']]){const list=by(listId);let box=by(hostId+'-load-state');if(!box){box=document.createElement('div');box.id=hostId+'-load-state';box.className='subscription-empty';list.before(box)}list.hidden=state!=='ready';box.hidden=state==='ready';box.replaceChildren();if(state==='loading')box.textContent='正在加载收藏…';if(state==='error'){box.setAttribute('role','alert');box.append(document.createTextNode('加载失败：'+message+' '));const retry=document.createElement('button');retry.type='button';retry.textContent='重试';retry.onclick=initialCollectionLoad;box.append(retry)}else box.setAttribute('role','status')}}
 async function initialCollectionLoad(){collectionState('loading');try{await load();collectionReady=true;collectionState('ready');by('bm-status').textContent='';by('tool-status').textContent='';render()}catch(e){collectionState('error',e.message)}}
 const searchQueries={bm:'',tool:''};
 let batchMode=false,batchBusy=false,selectedToolTag=null,showMoreToolTags=false;
 const selectedToolIds=new Set();

 // Rate-limited & cached favicon loader so large tool grids never flood Nginx / DuckDuckGo
 const iconStatusCache=new Map(); // host -> 'ok' | 'fail'
 const iconQueue=[];
 let iconInFlight=0;
 const ICON_MAX_CONCURRENT=2;
 const ICON_STEP_MS=80;
 let iconObserver=null;

 function pumpIconQueue(){
  while(iconInFlight<ICON_MAX_CONCURRENT&&iconQueue.length){
   const item=iconQueue.shift();
   const {img,host}=item;
   if(!img.isConnected)continue;
   const cached=iconStatusCache.get(host);
   if(cached==='fail'){img.hidden=true;continue}
   if(cached==='ok'){
    img.src='/api/bookmark-icon?host='+encodeURIComponent(host);
    img.classList.add('loaded');
    continue;
   }
   iconInFlight++;
   img.addEventListener('load',()=>{iconStatusCache.set(host,'ok');img.classList.add('loaded');iconInFlight--;setTimeout(pumpIconQueue,ICON_STEP_MS)},{once:true});
   img.addEventListener('error',()=>{iconStatusCache.set(host,'fail');img.hidden=true;iconInFlight--;setTimeout(pumpIconQueue,ICON_STEP_MS)},{once:true});
   img.src='/api/bookmark-icon?host='+encodeURIComponent(host);
  }
 }
 function queueIcon(img){
  const host=img.dataset.iconHost;
  if(!host){img.hidden=true;return}
  const cached=iconStatusCache.get(host);
  if(cached==='fail'){img.hidden=true;return}
  if(cached==='ok'){
   img.addEventListener('load',()=>img.classList.add('loaded'),{once:true});
   img.addEventListener('error',()=>{iconStatusCache.set(host,'fail');img.hidden=true},{once:true});
   img.src='/api/bookmark-icon?host='+encodeURIComponent(host);
   if(img.complete&&img.naturalWidth)img.classList.add('loaded');
   return;
  }
  iconQueue.push({img,host});
  pumpIconQueue();
 }
 function attachIconListeners(container){
  iconQueue.length=0;
  if(iconObserver)iconObserver.disconnect();
  const imgs=[...container.querySelectorAll('img[data-icon-host]')];
  if(!imgs.length)return;
  if(typeof IntersectionObserver==='function'){
   iconObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){
     if(!entry.isIntersecting)continue;
     const img=entry.target;
     iconObserver.unobserve(img);
     queueIcon(img);
    }
   },{rootMargin:'120px'});
   imgs.forEach(img=>{
    const host=img.dataset.iconHost;
    if(iconStatusCache.get(host)==='ok'||iconStatusCache.get(host)==='fail')queueIcon(img);
    else iconObserver.observe(img);
   });
  }else{
   imgs.forEach(queueIcon);
  }
 }

 function getHost(raw){try{return new URL(raw).hostname}catch{return ''}}
 function normalizeUrl(raw){
  try{
   const u=new URL(String(raw||'').trim());
   const scheme=u.protocol.toLowerCase(),host=u.hostname.toLowerCase();
   let port=u.port;
   if((scheme==='http:'&&port==='80')||(scheme==='https:'&&port==='443'))port='';
   const netloc=port?`${host}:${port}`:host;
   const path=u.pathname==='/'?'':u.pathname.replace(/\/+$/,'');
   return `${scheme}//${netloc}${path}${u.search}${u.hash}`;
  }catch{return String(raw||'').trim()}
 }
 function mapFolderToCategory(folder,folderPath){
  const candidates=[folder,folderPath].filter(Boolean);
  const rules=[
   ['个人与服务器',/(个人|服务器|server|vps|nas|homelab|self[-_ ]?host|自建|内网|面板|路由|docker|tailscale|synology|openlist|cloudflare|域名|dns|ssh|panel)/i],
   ['AI与效率',/(^ai$|ai|gpt|chatgpt|claude|gemini|llm|prompt|效率|办公|文档|notion|obsidian|笔记|云盘|网盘|自动化|workflow|n8n|rag|agent)/i],
   ['开发与技术',/(开发|编程|代码|github|gitlab|git|前端|后端|python|javascript|typescript|rust|golang|java|api|dev|tech|技术|数据库|sql|算法|linux|部署|sdk|文档)/i],
   ['素材与设计',/(设计|素材|ppt|图标|icon|字体|font|配色|color|图片|图库|插画|ui|ux|figma|canva|视频|剪辑|音频|灵感|模板)/i],
   ['语言与学术',/(英语|英文|语言|学习|学术|论文|paper|scholar|arxiv|翻译|词典|dict|阅读|课程|mooc|ted|podcast|听力|日语|外语)/i],
   ['生活与业务',/(生活|购物|商城|银行|金融|财务|支付|出行|地图|娱乐|音乐|影视|游戏|社交|论坛|新闻|业务|政务|快递)/i]
  ];
  for(const text of candidates){
   for(const [cat,re] of rules){if(re.test(text))return cat}
  }
  return '其他';
 }
 function parseBookmarksHtml(htmlText){
  const doc=new DOMParser().parseFromString(htmlText,'text/html');
  const results=[];
  const ROOT_FOLDERS=new Set(['书签栏','收藏夹栏','bookmarks bar','bookmarks toolbar','favorites bar','other bookmarks','其他书签','bookmarks','favorites','imported','菜单栏']);
  function pushAnchor(a,stack){
   const href=(a.getAttribute('href')||'').trim();
   if(!/^https?:\/\//i.test(href))return;
   const meaningful=stack.filter(s=>!ROOT_FOLDERS.has(s.toLowerCase()));
   const folder=meaningful.length?meaningful[meaningful.length-1]:(stack[stack.length-1]||'未分组书签');
   results.push({title:(a.textContent||'').trim()||getHost(href)||href,url:href,folder,folderPath:stack.join(' / ')||'未分组书签',icon:a.getAttribute('icon')||''});
  }
  function walkDl(dl,stack){
   let pendingFolder=null;
   for(const child of dl.children){
    const tag=child.tagName;
    if(tag==='DT'){
     const h3=[...child.children].find(el=>el.tagName==='H3');
     const a=[...child.children].find(el=>el.tagName==='A');
     const nestedDl=[...child.children].find(el=>el.tagName==='DL');
     if(h3){
      const name=h3.textContent.trim();
      if(nestedDl){walkDl(nestedDl,name?[...stack,name]:stack);pendingFolder=null}
      else pendingFolder=name||null;
     }else if(a){
      pendingFolder=null;
      pushAnchor(a,stack);
     }else if(nestedDl){
      walkDl(nestedDl,pendingFolder?[...stack,pendingFolder]:stack);
      pendingFolder=null;
     }
    }else if(tag==='DL'){
     walkDl(child,pendingFolder?[...stack,pendingFolder]:stack);
     pendingFolder=null;
    }else if(tag==='H3'){
     pendingFolder=child.textContent.trim()||null;
    }else if(tag==='A'){
     pendingFolder=null;
     pushAnchor(child,stack);
    }
   }
  }
  const topDls=[...doc.body.children].filter(el=>el.tagName==='DL');
  if(topDls.length)topDls.forEach(dl=>walkDl(dl,[]));
  else doc.querySelectorAll('dl').forEach(dl=>{if(!dl.parentElement?.closest('dl'))walkDl(dl,[])});
  if(!results.length){
   doc.querySelectorAll('a[href]').forEach(a=>pushAnchor(a,['导入的书签']));
  }
  return results;
 }

 async function api(action,data){
  const opts=action?{method:'POST',headers:{'Content-Type':'application/json','X-Requested-With':'PlanDashboard','X-CSRF-Token':csrf},body:JSON.stringify(data)}:{cache:'no-store'};
  const r=await fetch('/api/bookmarks'+(action?'/'+action:''),opts);
  if(!(r.headers.get('content-type')||'').includes('application/json'))throw Error(r.status===503||r.status===429?'请求过于频繁，请稍后刷新重试':'服务暂时不可用，请稍后重试');
  const d=await r.json();
  if(!r.ok)throw Error(d.error||'请求失败');
  return d;
 }

 function iconTag(host,cls){
  if(!host||iconStatusCache.get(host)==='fail')return '';
  return `<img data-icon-host="${esc(host)}" class="${cls||''}" alt="">`;
 }

 function publishFilters(prefix,items){window.planFilterState=window.planFilterState||{};window.planFilterState[prefix]=items;window.dispatchEvent(new CustomEvent('plan-filter-state',{detail:{prefix,items}}))}
 async function reorderCards(kind,ids){const target=by(kind==='tools'?'tool-status':'bm-status');try{await window.saveFavoriteOrder(kind,ids);try{await load();target.textContent='顺序已保存'}catch{target.textContent='顺序已保存，但列表刷新失败，请手动刷新页面。'}}catch(e){target.textContent='排序失败：'+e.message}}
 function renderArticles(){
  if(!collectionReady)return;
  const articles=records.filter(x=>(x.type||'article')==='article');
  const tags=[...new Set(articles.flatMap(x=>x.tags||[]))].sort((a,b)=>articles.filter(x=>(x.tags||[]).includes(b)).length-articles.filter(x=>(x.tags||[]).includes(a)).length||a.localeCompare(b,'zh-CN'));
  if(selected&&!tags.includes(selected))selected=null;
  const tagCount=t=>articles.filter(x=>(x.tags||[]).includes(t)).length;
  if(!window.planCollectionActions)by('bm-filters').innerHTML=[
   `<button type="button" data-index="all" aria-pressed="${selected===null&&!onlyLiked}">全部 <span>${articles.length}</span></button>`,
   ...tags.map((t,i)=>({t,i,count:tagCount(t)})).filter(x=>x.count>=3||showMoreTags||x.t===selected).map(({t,i,count})=>`<button type="button" data-index="${i}" aria-pressed="${t===selected}">${esc(t)} <span>${count}</span></button>`),
   ...(tags.some(t=>tagCount(t)<3)?[`<button type="button" data-index="more" aria-expanded="${showMoreTags}">${showMoreTags?'收起标签':'更多标签'} <span>${tags.filter(t=>tagCount(t)<3).length}</span></button>`]:[])
  ].join('');
  const q=searchQueries.bm.trim().toLowerCase();
  const shown=articles.filter(x=>(!onlyLiked||x.liked)&&(!selected||(x.tags||[]).includes(selected))&&(!q||[x.title,x.url,x.author||'',x.note||'',...(x.tags||[])].some(v=>v.toLowerCase().includes(q))));
  const cardItems=shown.map(x=>{const host=getHost(x.url);return {...x,host,iconHost:host&&iconStatusCache.get(host)!=='fail'?host:''}});
  if(!window.renderBookmarkCards?.({items:cardItems,total:articles.length,onReorder:ids=>reorderCards('articles',ids),onAction:(action,id)=>action==='edit'?edit(records.find(x=>x.id===id)):deleteBookmarkRecord(id)}))by('bm-list').innerHTML=shown.length?shown.map(x=>{
   const host=getHost(x.url);
   return `<article class="subscription-card bookmark-card"><div class="bookmark-card-top"><div class="subscription-mark bookmark-icon"><span>${esc((x.title||'?').slice(0,1).toUpperCase())}</span>${iconTag(host)}</div><a class="bookmark-title" title="${esc(x.title)}" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a><a class="bookmark-external" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" aria-label="打开网页">${ICON_EXTERNAL}</a></div><p class="bookmark-meta">${esc(host.replace(/^www\./,'')||x.url)}${x.author?` · ${esc(x.author)}`:''}</p>${x.preview?`<p class="bookmark-preview">${esc(x.preview)}${x.preview.length>=180?'…':''}</p>`:''}${x.note?`<p class="subscription-card-note">${esc(x.note)}</p>`:''}<div class="bookmark-card-footer"><div class="subscription-card-tags">${(x.tags||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div><button type="button" class="bookmark-like" data-like="${esc(x.id)}" aria-pressed="${!!x.liked}" aria-label="${x.liked?'取消喜欢':'喜欢'}" title="${x.liked?'取消喜欢':'喜欢'}">${x.liked?'♥':'♡'}</button><details class="book-more"><summary aria-label="网页更多操作">${ICON_MORE}</summary><div class="subscription-actions"><button type="button" data-edit="${esc(x.id)}">编辑</button><button type="button" data-delete="${esc(x.id)}">删除</button></div></details></div></article>`;
  }).join(''):`<div class="subscription-empty">${articles.length?'没有符合条件的网页。':'还没有收藏网页，点击右上角添加。'}</div>`;
  if(!window.planCollectionActions){by('bm-liked-filter').setAttribute('aria-pressed',String(onlyLiked));by('bm-liked-filter').textContent=(onlyLiked?'♥':'♡')+' 喜欢 '+articles.filter(x=>x.liked).length}
  if(!window.planCollectionActions)by('bm-rename-tag').hidden=selected===null;
  publishFilters('bm',[
   {key:'liked',label:(onlyLiked?'♥':'♡')+' 喜欢',count:articles.filter(x=>x.liked).length,pressed:onlyLiked,action:()=>{onlyLiked=!onlyLiked;selected=null;renderArticles()}},
   {key:'all',label:'全部',count:articles.length,pressed:selected===null&&!onlyLiked,action:()=>{selected=null;onlyLiked=false;renderArticles()}},
   ...tags.filter(t=>tagCount(t)>=3||showMoreTags||t===selected).map(t=>({key:'tag:'+t,label:t,count:tagCount(t),pressed:t===selected,action:()=>{selected=t;onlyLiked=false;renderArticles()}})),
   ...(tags.some(t=>tagCount(t)<3)?[{key:'more',label:showMoreTags?'收起标签':'更多标签',count:tags.filter(t=>tagCount(t)<3).length,expanded:showMoreTags,action:()=>{showMoreTags=!showMoreTags;renderArticles()}}]:[]),
   ...(selected!==null?[{key:'rename',label:'重命名标签',action:()=>renameBookmarkTag()}]:[])
  ]);
  if(location.hash==='#bookmarks-page')attachIconListeners(by('bm-list'));
  if(!window.planCollectionActions)by('bm-filters').onclick=e=>{
   const i=e.target.closest('button')?.dataset.index;if(i==null)return;
   if(i==='more'){showMoreTags=!showMoreTags;renderArticles();return}
   onlyLiked=i==='liked';selected=i==='all'||onlyLiked?null:tags[Number(i)];renderArticles();
  };
 }

 function getFilteredTools(){
  const tools=records.filter(x=>x.type==='tool');
  const q=searchQueries.tool.trim().toLowerCase();
  const shown=tools.filter(x=>(!selectedToolTag||(x.tags||[]).includes(selectedToolTag))&&(!q||[x.title,x.url,x.note||'',x.category||'',...(x.tags||[])].some(v=>v.toLowerCase().includes(q))));
  return {tools,q,shown};
 }

 function updateBatchBar(){
  window.planToolBatchState={active:batchMode,count:selectedToolIds.size,busy:batchBusy};window.dispatchEvent(new CustomEvent('plan-tool-batch-state',{detail:window.planToolBatchState}));
  if(window.planToolBatchActions)return;
  const bar=by('tool-batch-bar');
  const toggleBtn=by('tool-batch-toggle');
  if(!batchMode){
   bar.hidden=true;
   toggleBtn.setAttribute('aria-pressed','false');
   toggleBtn.innerHTML=toolbarIcon('trash')+'批量删除';
   return;
  }
  bar.hidden=false;
  toggleBtn.setAttribute('aria-pressed','true');
  toggleBtn.innerHTML=toolbarIcon('trash')+'退出批量';
  const count=selectedToolIds.size;
  by('tool-batch-count').textContent=`已选择 ${count} 个工具`;
  const delBtn=by('tool-batch-del');
  delBtn.disabled=count===0;
  delBtn.textContent=count?`删除所选 (${count})`:'删除所选';
 }

 function renderToolCard(x){
  const host=getHost(x.url);
  const tip=[x.title,x.note,x.url].filter(Boolean).join('\n');
  const isSelected=batchMode&&selectedToolIds.has(x.id);
  const cls=`tool-card${x.pinned?' is-pinned':''}${batchMode?' is-batch':''}${isSelected?' is-selected':''}`;
  const note=x.note?esc(x.note):(x.note_state==='pending'?'正在生成网站介绍…':x.note_state==='failed'?'暂时无法生成介绍，可手动编辑或重试':'');
  const content=`<span class="tool-card-icon"><span>${esc((x.title||'?').slice(0,1).toUpperCase())}</span>${iconTag(host)}</span><span class="tool-card-body"><strong class="tool-card-title">${esc(x.title)}</strong>${note?`<span class="tool-card-note">${note}</span>`:''}</span>`;
  if(batchMode){
   return `<article class="${cls}" data-batch-card="${esc(x.id)}"><button type="button" class="tool-card-link tool-card-select-btn" data-select-tool="${esc(x.id)}" aria-pressed="${isSelected}" title="${esc(tip)}"><input type="checkbox" class="tool-batch-cb" tabindex="-1" ${isSelected?'checked':''} aria-hidden="true">${content}</button></article>`;
  }
  return `<article class="${cls}"><a class="tool-card-link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" title="${esc(tip)}">${content}</a>${!x.note&&x.note_state==='failed'?`<button type="button" class="tool-note-retry" data-note-retry="${esc(x.id)}">重试生成</button>`:''}<div class="tool-card-actions"><button type="button" class="tool-act-pin${x.pinned?' active':''}" data-pin="${esc(x.id)}" title="${x.pinned?'取消置顶':'置顶常用'}" aria-label="${x.pinned?'取消置顶':'置顶常用'}" aria-pressed="${!!x.pinned}">${ICON_PIN}</button><button type="button" class="tool-act-edit" data-edit="${esc(x.id)}" title="编辑" aria-label="编辑">${ICON_EDIT}</button><button type="button" class="tool-act-del" data-delete="${esc(x.id)}" title="删除" aria-label="删除">${ICON_TRASH}</button></div></article>`;
 }

 function renderTools(){
  if(!collectionReady)return;
  const {tools,q,shown}=getFilteredTools();
  const tagCount=t=>tools.filter(x=>(x.tags||[]).includes(t)).length;
  const tags=[...new Set(tools.flatMap(x=>x.tags||[]))].sort((a,b)=>tagCount(b)-tagCount(a)||a.localeCompare(b,'zh-CN'));
  if(selectedToolTag&&!tags.includes(selectedToolTag)){selectedToolTag=null;return renderTools()}
  if(!window.planCollectionActions)by('tool-filters').innerHTML=[
   `<button type="button" data-index="all" aria-pressed="${selectedToolTag===null}">全部 <span>${tools.length}</span></button>`,
   ...tags.map((t,i)=>({t,i,count:tagCount(t)})).filter(x=>x.count>=3||showMoreToolTags||x.t===selectedToolTag).map(({t,i,count})=>`<button type="button" data-index="${i}" aria-pressed="${t===selectedToolTag}">${esc(t)} <span>${count}</span></button>`),
   ...(tags.some(t=>tagCount(t)<3)?[`<button type="button" data-index="more" aria-expanded="${showMoreToolTags}">${showMoreToolTags?'收起标签':'更多标签'} <span>${tags.filter(t=>tagCount(t)<3).length}</span></button>`]:[])
  ].join('');
  publishFilters('tool',[
   {key:'all',label:'全部',count:tools.length,pressed:selectedToolTag===null,action:()=>{selectedToolTag=null;renderTools()}},
   ...tags.filter(t=>tagCount(t)>=3||showMoreToolTags||t===selectedToolTag).map(t=>({key:'tag:'+t,label:t,count:tagCount(t),pressed:t===selectedToolTag,action:()=>{selectedToolTag=t;renderTools()}})),
   ...(tags.some(t=>tagCount(t)<3)?[{key:'more',label:showMoreToolTags?'收起标签':'更多标签',count:tags.filter(t=>tagCount(t)<3).length,expanded:showMoreToolTags,action:()=>{showMoreToolTags=!showMoreToolTags;renderTools()}}]:[])
  ]);
  if(!window.planCollectionActions)by('tool-filters').onclick=e=>{const i=e.target.closest('button')?.dataset.index;if(i==null)return;if(i==='more')showMoreToolTags=!showMoreToolTags;else selectedToolTag=i==='all'?null:tags[Number(i)];renderTools()};
  const validIds=new Set(tools.map(x=>x.id));
  for(const id of [...selectedToolIds]){if(!validIds.has(id))selectedToolIds.delete(id)}
  updateBatchBar();
  const pinned=shown.filter(x=>x.pinned);
  let pinnedOpen=true;
  try{const saved=localStorage.getItem(PIN_STORAGE_KEY);if(saved!==null)pinnedOpen=saved==='1'}catch{}
  const pinnedHtml=(pinned.length||(!q&&!selectedToolTag&&tools.length))?`<details id="tools-pinned-group" class="tool-group tool-pinned-group"${pinnedOpen?' open':''}><summary class="tool-group-head"><span class="tool-group-chevron">${ICON_CHEVRON}</span><span class="tool-group-title">置顶常用</span><span class="tool-group-count">${pinned.length}</span></summary>${pinned.length?`<div class="tool-grid">${pinned.map(renderToolCard).join('')}</div>`:'<p class="tool-pinned-empty">暂无置顶工具，悬停任意工具卡片点击右上角图钉图标即可加入置顶。</p>'}</details>`:'';
  const rawGroups=[...new Set(shown.map(x=>(x.category||'').trim()||'其他'))];
  const groups=rawGroups.sort((a,b)=>{
   if(a==='其他'&&b!=='其他')return 1;
   if(b==='其他'&&a!=='其他')return -1;
   const ia=PRESET_CATEGORY_ORDER.indexOf(a),ib=PRESET_CATEGORY_ORDER.indexOf(b);
   if(ia!==-1&&ib!==-1)return ia-ib;
   if(ia!==-1)return -1;
   if(ib!==-1)return 1;
   return a.localeCompare(b,'zh-CN');
  });
  const groupsHtml=groups.map(cat=>{
   const items=shown.filter(x=>((x.category||'').trim()||'其他')===cat);
   const allGroupSelected=batchMode&&items.length>0&&items.every(x=>selectedToolIds.has(x.id));
   const groupBtn=batchMode?`<button type="button" class="tool-group-select-btn" data-group-select="${esc(cat)}">${allGroupSelected?'取消本组':'全选本组'}</button>`:'';
   return `<section class="tool-group"><div class="tool-group-head"><h3 class="tool-group-title">${esc(cat)}</h3><span class="tool-group-count">${items.length}</span>${groupBtn}</div><div class="tool-grid">${items.map(renderToolCard).join('')}</div></section>`;
  }).join('');
  const container=by('tools-content');
  const reactShown=shown.map(x=>{const host=getHost(x.url);return {...x,iconHost:host&&iconStatusCache.get(host)!=='fail'?host:''}});
  if(!window.renderToolGroups?.({shown:reactShown,tools,groups,pinnedOpen,showPinned:!!(pinned.length||(!q&&!selectedToolTag&&tools.length)),batchMode,selectedIds:[...selectedToolIds],onReorder:ids=>reorderCards('tools',ids)}))container.innerHTML=shown.length?(pinnedHtml+groupsHtml):`<div class="subscription-empty">${tools.length?'没有匹配的工具，试试其他标签或关键词。':'还没有添加工具，点击右上角「＋ 添加工具」或「导入书签」批量导入。'}</div>`;
  if(location.hash==='#tools-page')attachIconListeners(container);
  const pinnedEl=by('tools-pinned-group');
  if(pinnedEl)pinnedEl.ontoggle=()=>{try{localStorage.setItem(PIN_STORAGE_KEY,pinnedEl.open?'1':'0')}catch{}};
 }

 window.addEventListener('plan-tool-cards-ready',renderTools);
 window.addEventListener('plan-bookmark-cards-ready',renderArticles);
 function render(){renderArticles();renderTools()}
 window.addEventListener('hashchange',()=>{
  if(location.hash==='#tools-page')attachIconListeners(by('tools-content'));
  else if(location.hash==='#bookmarks-page')attachIconListeners(by('bm-list'));
 });

 const likeSync=new Map();
 async function toggleLike(id){
  const record=records.find(x=>x.id===id);if(!record)return;
  let state=likeSync.get(id);
  if(!state){state={confirmed:!!record.liked,running:false};likeSync.set(id,state)}
  record.liked=!record.liked;render();
  if(state.running)return;
  state.running=true;
  try{
   while(true){
    const current=records.find(x=>x.id===id);
    if(!current||!!current.liked===state.confirmed)break;
    const desired=!!current.liked;
    await api('like',{id,liked:desired});
    state.confirmed=desired;
   }
  }catch(err){
   const current=records.find(x=>x.id===id);
   if(current){current.liked=state.confirmed;render()}
   by('bm-status').textContent='保存喜欢状态失败：'+err.message;
  }finally{likeSync.delete(id)}
 }
 async function togglePin(id){
  const record=records.find(x=>x.id===id);if(!record)return;
  const prev=!!record.pinned;
  record.pinned=!prev;render();
  try{
   await api('pin',{id,pinned:!prev});
   by('tool-status').textContent=!prev?'已置顶到「置顶常用」':'已取消置顶';
  }catch(err){
   record.pinned=prev;render();
   by('tool-status').textContent='更新置顶状态失败：'+err.message;
  }
 }
 async function saveWithDuplicateWarning(data){
  try{return await api('save',data)}
  catch(err){
   if(!err.message.startsWith('DUPLICATE_TITLE:'))throw err;
   if(!confirm(err.message.slice('DUPLICATE_TITLE:'.length)))return null;
   return await api('save',{...data,allowDuplicate:true});
  }
 }
 async function load(){
  const [items, groups]=await Promise.all([api(),fetch('/api/bookmarks/categories',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('无法读取分组');return r.json()})]);
  records=items; TOOL_CATEGORIES=groups; PRESET_CATEGORY_ORDER=groups.filter(x=>x!=='其他');
  by('bm-category-select').innerHTML=groups.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')+'<option value="__custom__">自定义分组…</option>';
  render();
 }
 const groupDialog=document.createElement('dialog');
 groupDialog.innerHTML='<div class="subscription-dialog-head"><h3>管理一级分组</h3><button type="button" id="group-close" aria-label="关闭">×</button></div><p>拖动分组调整顺序。删除分组后，其中的工具会移入“其他”。</p><form id="group-create-form" class="group-create"><input id="group-new-name" maxlength="80" placeholder="输入新分组名称" aria-label="新分组名称" required><button type="submit" class="secondary">新增分组</button></form><div id="group-list"></div><p id="group-error" role="status" aria-live="polite"></p>';
 document.body.append(groupDialog);
 function renderGroupManager(){
  if(window.renderToolGroupManager?.(TOOL_CATEGORIES))return;
  by('group-list').innerHTML=TOOL_CATEGORIES.map((name,i)=>`<div class="row group-row" data-group-index="${i}"><div class="group-name">${name==='其他'?'<span class="group-handle-spacer"></span>':`<button type="button" class="group-handle" data-group-drag="${i}" aria-label="拖动${esc(name)}排序" title="拖动排序">⠿</button>`}<strong>${esc(name)}</strong></div><span class="group-actions">${name==='其他'?'保留分组':`<button type="button" data-group-move="${i}" data-dir="-1" aria-label="上移${esc(name)}" ${i===0?'disabled':''}>↑</button><button type="button" data-group-move="${i}" data-dir="1" aria-label="下移${esc(name)}" ${i>=TOOL_CATEGORIES.length-2?'disabled':''}>↓</button><button type="button" data-group-edit="${i}" class="secondary">编辑</button><button type="button" data-group-delete="${i}" class="secondary">删除</button>`}</span></div>`).join('');
 }
 window.addEventListener('plan-tool-groups-ready',()=>{window.renderToolGroupCreate?.();if(groupDialog.open)renderGroupManager()});
 async function saveGroupOrder(from,to){
  const last=TOOL_CATEGORIES.length-2;if(from===to||from<0||to<0||from>last||to>last)return;
  const order=TOOL_CATEGORIES.slice();order.splice(to,0,order.splice(from,1)[0]);
  try{await api('category',{action:'reorder',order});await load();renderGroupManager();by('group-error').textContent='顺序已保存'}catch(err){by('group-error').textContent=err.message;await load();renderGroupManager()}
 }
 by('group-create-form').onsubmit=async e=>{e.preventDefault();const input=by('group-new-name'),name=input.value.trim();if(!name)return;try{await api('category',{action:'create',new:name});input.value='';await load();renderGroupManager();by('group-error').textContent='分组已新增'}catch(err){by('group-error').textContent=err.message}};
 let groupDrag=null;
 by('group-list').addEventListener('pointerdown',e=>{const handle=e.target.closest('[data-group-drag]');if(!handle||e.button!==0)return;e.preventDefault();groupDrag={from:Number(handle.dataset.groupDrag),to:Number(handle.dataset.groupDrag),pointer:e.pointerId};handle.setPointerCapture(e.pointerId);handle.closest('.group-row').classList.add('is-dragging')});
 by('group-list').addEventListener('pointermove',e=>{if(!groupDrag||e.pointerId!==groupDrag.pointer)return;const row=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-group-index]');document.querySelectorAll('#group-list .group-row').forEach(x=>x.classList.remove('is-drop-target'));if(row){const i=Number(row.dataset.groupIndex);if(i<TOOL_CATEGORIES.length-1){groupDrag.to=i;row.classList.add('is-drop-target')}}});
 function endGroupDrag(e,cancel){if(!groupDrag||e.pointerId!==groupDrag.pointer)return;const {from,to}=groupDrag;groupDrag=null;document.querySelectorAll('#group-list .group-row').forEach(x=>x.classList.remove('is-dragging','is-drop-target'));if(!cancel)saveGroupOrder(from,to)}
 by('group-list').addEventListener('pointerup',e=>endGroupDrag(e,false));by('group-list').addEventListener('pointercancel',e=>endGroupDrag(e,true));
 const openGroups=async()=>{try{await load();if(window.openToolGroupDialog){window.openToolGroupDialog(TOOL_CATEGORIES,async payload=>{await api('category',payload);try{await load();return TOOL_CATEGORIES}catch{by('tool-status').textContent='分组已更新，但列表刷新失败，请手动刷新页面。';throw Error('分组已更新，但列表刷新失败，请关闭对话框后刷新页面。')}});return}renderGroupManager();by('group-error').textContent='';groupDialog.showModal()}catch(e){by('tool-status').textContent=e.message}};by('tool-groups').onclick=openGroups;
 by('group-close').onclick=()=>groupDialog.close();
 by('group-list').onclick=async e=>{
  const move=e.target.closest('[data-group-move]');if(move){const i=Number(move.dataset.groupMove);await saveGroupOrder(i,i+Number(move.dataset.dir));return}
  const editBtn=e.target.closest('[data-group-edit]'),deleteBtn=e.target.closest('[data-group-delete]');
  if(!editBtn&&!deleteBtn)return;
  const old=TOOL_CATEGORIES[Number(editBtn?editBtn.dataset.groupEdit:deleteBtn.dataset.groupDelete)];
  let newName='';
  if(editBtn){newName=(window.planRename?await window.planRename('重命名分组',old):prompt('请输入新的分组名称',old));if(newName===null)return;newName=newName.trim();if(!newName||newName===old)return}
  else if(!confirm(`删除“${old}”？其中的工具将移到“其他”。`))return;
  try{await api('category',{action:editBtn?'rename':'delete',old,new:newName});await load();renderGroupManager();by('group-error').textContent=''}catch(err){by('group-error').textContent=err.message}
 };
 

 function syncFormFields(){
  const isTool=by('bm-type').value==='tool';
  by('bm-tool-fields').hidden=!isTool;
  by('bm-author-wrap').hidden=isTool;
  const isCustom=isTool&&by('bm-category-select').value==='__custom__';
  by('bm-category-custom-wrap').hidden=!isCustom;
  if(!by('bm-id').value)by('bm-title').textContent=isTool?'添加工具':'添加网页';
  else by('bm-title').textContent=isTool?'编辑工具':'编辑网页';
 }
 by('bm-type').onchange=syncFormFields;
 by('bm-category-select').onchange=syncFormFields;

 function edit(x,defaultType){
  const editorKind=x?.type||defaultType||(location.hash==='#tools-page'?'tool':'article');
  if(window.openBookmarkEditor){window.openBookmarkEditor(x,editorKind,TOOL_CATEGORIES,async payload=>{const saved=await saveWithDuplicateWarning(payload);if(!saved)return false;let message='已保存';try{await load()}catch{message='已保存，但列表刷新失败，请手动刷新页面。'}by('bm-status').textContent=message;by('tool-status').textContent=message;return true});return}
  if(window.mountBookmarkForm?.(TOOL_CATEGORIES)){by('bm-type').onchange=syncFormFields;by('bm-category-select').onchange=syncFormFields;by('bm-close').onclick=by('bm-cancel').onclick=()=>by('subscription-dialog-bookmarks').close()}
  by('bm-form').reset();
  for(const [key,id] of Object.entries({id:'bm-id',url:'bm-url',title:'bm-name',author:'bm-author',note:'bm-note'}))by(id).value=x?.[key]||'';
  const kind=x?.type||defaultType||(location.hash==='#tools-page'?'tool':'article');
  by('bm-type').value=kind;
  const cat=(x?.category||'').trim();
  if(cat&&!TOOL_CATEGORIES.includes(cat)){
   by('bm-category-select').value='__custom__';
   by('bm-category-custom').value=cat;
  }else{
   by('bm-category-select').value=cat||'AI与效率';
   by('bm-category-custom').value='';
  }
  by('bm-pinned').checked=!!x?.pinned;
  by('bm-tags').value=(x?.tags||[]).join(', ');
  by('bm-error').textContent='';
  syncFormFields();
  by('subscription-dialog-bookmarks').showModal();
 }

 window.name='plan-bookmark-target';if(window.opener)window.opener=null;
 const bookmarklet="javascript:(()=>{const u='https://plan.mashiroyes.xyz/?bookmark_url='+encodeURIComponent(location.href)+'&bookmark_title='+encodeURIComponent(document.title)+'#bookmarks-page';window.open(u,'plan-bookmark-target')})()";
 by('bm-setup-close').onclick=()=>by('bm-setup').close();
 by('bm-copy').onclick=async()=>{try{await navigator.clipboard.writeText(bookmarklet);by('bm-copy-status').textContent='已复制，请粘贴到新书签的网址栏。'}catch{by('bm-code').focus();by('bm-code').select();by('bm-copy-status').textContent='请手动复制选中的代码。'}};
 const params=new URLSearchParams(location.search);const incoming=params.get('bookmark_url');
 if(incoming){const title=(params.get('bookmark_title')||'').slice(0,200),author=(params.get('bookmark_author')||'').slice(0,120);history.replaceState(null,'',location.pathname+'#bookmarks-page');if(/^https?:\/\//i.test(incoming)&&incoming.length<=2048){edit({url:incoming,title,author,tags:[]},'article')}else{by('bm-status').textContent='无法收藏此地址，请使用 HTTP 或 HTTPS 网页。'}}
 window.addEventListener('message',event=>{if(event.source!==window||event.origin!==location.origin||event.data?.type!=='plan-extension-open-bookmark')return;const url=event.data.url,title=event.data.title;if(typeof url!=='string'||url.length>2048||!/^https?:\/\//i.test(url))return;location.hash='#bookmarks-page';const dialog=by('subscription-dialog-bookmarks');if(dialog.open)dialog.close();edit({url,title:typeof title==='string'?title.slice(0,200):'',author:typeof event.data.author==='string'?event.data.author.slice(0,120):'',tags:[]},'article')});

 by('bm-liked-filter').onclick=()=>{if(!window.planCollectionActions){onlyLiked=!onlyLiked;selected=null;renderArticles()}};
 const renameBookmarkTag=async()=>{if(selected===null)return;const old=selected;const next=(window.planRename?await window.planRename('重命名标签',old):prompt('将标签“'+old+'”改名为：',old));if(next===null)return;const newName=next.trim();if(!newName){by('bm-status').textContent='标签名不能为空';return}if(newName===old)return;by('bm-rename-tag').disabled=true;try{const result=await api('rename-tag',{old,new:newName});selected=newName;try{await load();by('bm-status').textContent='已更新 '+result.count+' 条收藏的标签'}catch{by('bm-status').textContent='标签已更新，但列表刷新失败，请手动刷新页面。'}}catch(err){by('bm-status').textContent=err.message}finally{by('bm-rename-tag').disabled=false}};
 by('bm-rename-tag').onclick=renameBookmarkTag;

 by('bm-new').onclick=()=>edit(null,'article');
 by('tool-new').onclick=()=>edit(null,'tool');
 by('bm-close').onclick=by('bm-cancel').onclick=()=>by('subscription-dialog-bookmarks').close();
 by('bm-search').oninput=e=>{if(!window.planCollectionActions){searchQueries.bm=e.target.value;renderArticles()}};
 by('tool-search').oninput=e=>{if(!window.planCollectionActions){searchQueries.tool=e.target.value;renderTools()}};

 // Batch delete controls
 const toggleBatch=()=>{if(batchBusy)return;batchMode=!batchMode;if(!batchMode)selectedToolIds.clear();renderTools()};by('tool-batch-toggle').onclick=toggleBatch;
 const batchExit=()=>{batchMode=false;selectedToolIds.clear();renderTools()};by('tool-batch-exit').onclick=batchExit;
 const batchAll=()=>{const {shown}=getFilteredTools();shown.forEach(x=>selectedToolIds.add(x.id));renderTools()};by('tool-batch-all').onclick=batchAll;
 const batchNone=()=>{selectedToolIds.clear();renderTools()};by('tool-batch-none').onclick=batchNone;
 const batchDelete=async()=>{
  if(batchBusy)return;
  const ids=[...selectedToolIds];
  if(!ids.length)return;
  if(!confirm(`确认删除选中的 ${ids.length} 个工具？此操作不可撤销。`))return;
  const btn=by('tool-batch-del');
  btn.disabled=true;batchBusy=true;updateBatchBar();
  try{
   const res=await api('delete-batch',{ids});
   selectedToolIds.clear();
   batchMode=false;
   let message=`已批量删除 ${res.deleted} 个工具`;
   try{await load()}catch{message+='；列表刷新失败，请手动刷新页面。'}
   by('tool-status').textContent=message;
  }catch(err){
   by('tool-status').textContent='批量删除失败：'+err.message;
  }finally{
   batchBusy=false;updateBatchBar();
  }
 };
 by('tool-batch-del').onclick=batchDelete;window.planToolBatchActions={exit:batchExit,all:batchAll,none:batchNone,remove:batchDelete};

 by('bm-form').onsubmit=async e=>{
  e.preventDefault();
  const button=e.submitter;button.disabled=true;
  try{
   const kind=by('bm-type').value;
   let category='';
   if(kind==='tool'){
    category=by('bm-category-select').value==='__custom__'?by('bm-category-custom').value.trim():by('bm-category-select').value;
    if(!category)category='其他';
   }
   const saved=await saveWithDuplicateWarning({
    id:by('bm-id').value,
    url:by('bm-url').value,
    title:by('bm-name').value,
    author:kind==='article'?by('bm-author').value:'',
    note:by('bm-note').value,
    type:kind,
    category,
    pinned:kind==='tool'?by('bm-pinned').checked:false,
    tags:by('bm-tags').value.split(/[,，]/).map(x=>x.trim()).filter(Boolean)
   });
   if(!saved)return;
   by('subscription-dialog-bookmarks').close();
   await load();
   by('bm-status').textContent='已保存';
   by('tool-status').textContent='已保存';
  }catch(err){by('bm-error').textContent=err.message}
  finally{button.disabled=false}
 };

 async function deleteBookmarkRecord(id){if(confirm('删除这条记录？'))try{await api('delete',{id});let message='已删除';try{await load()}catch{message='已删除，但列表刷新失败，请手动刷新页面。'}by('bm-status').textContent=message;by('tool-status').textContent=message}catch(err){by('bm-status').textContent=err.message;by('tool-status').textContent=err.message}}
 async function handleListAction(e){
  const retry=e.target.closest('[data-note-retry]');
  if(retry){retry.disabled=true;try{await api('note-retry',{id:retry.dataset.noteRetry});try{await load()}catch{by('tool-status').textContent='已请求更新介绍，但列表刷新失败，请手动刷新页面。'}}catch(err){by('tool-status').textContent=err.message;retry.disabled=false}return}
  const selectBtn=e.target.closest('[data-select-tool]');
  if(selectBtn&&batchMode){
   e.preventDefault();if(batchBusy)return;
   const id=selectBtn.dataset.selectTool;
   if(selectedToolIds.has(id))selectedToolIds.delete(id);
   else selectedToolIds.add(id);
   renderTools();
   return;
  }
  const groupBtn=e.target.closest('[data-group-select]');
  if(groupBtn&&batchMode){
   e.preventDefault();if(batchBusy)return;
   const cat=groupBtn.dataset.groupSelect;
   const {shown}=getFilteredTools();
   const items=shown.filter(x=>((x.category||'').trim()||'其他')===cat);
   const allSelected=items.length>0&&items.every(x=>selectedToolIds.has(x.id));
   items.forEach(x=>{if(allSelected)selectedToolIds.delete(x.id);else selectedToolIds.add(x.id)});
   renderTools();
   return;
  }
  const pinEl=e.target.closest('[data-pin]');
  const likeEl=e.target.closest('[data-like]');
  const editEl=e.target.closest('[data-edit]');
  const delEl=e.target.closest('[data-delete]');
  if(pinEl){e.preventDefault();e.stopPropagation();await togglePin(pinEl.dataset.pin);return}
  if(likeEl){toggleLike(likeEl.dataset.like);return}
  if(editEl){e.preventDefault();e.stopPropagation();edit(records.find(x=>x.id===editEl.dataset.edit));return}
  if(delEl){e.preventDefault();e.stopPropagation();await deleteBookmarkRecord(delEl.dataset.delete)}
 }
 by('bm-list').onclick=handleListAction;
 by('tools-content').onclick=handleListAction;

 function exportBookmarks(){const u=URL.createObjectURL(new Blob([JSON.stringify(records,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='bookmarks.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
 by('bm-export').onclick=exportBookmarks;
 by('tool-export').onclick=exportBookmarks;

 const fileInput=document.createElement('input');fileInput.type='file';fileInput.accept='.html,.htm,text/html';fileInput.hidden=true;document.body.append(fileInput);
 const importDlg=document.createElement('dialog');importDlg.id='bm-import-dialog';
 importDlg.innerHTML=`<form id="bm-import-form"><div class="subscription-dialog-head"><h3>导入浏览器书签</h3><button type="button" id="bm-import-close" aria-label="关闭">×</button></div><p id="bm-import-summary" class="bm-import-summary"></p><div class="bm-import-options"><label>导入为<select id="bm-import-type"><option value="tool" selected>工具（工具导航）</option><option value="article">文章（网页收藏）</option></select></label><label class="bm-checkbox-row"><input id="bm-import-keep-tag" type="checkbox" checked><span>同时将浏览器文件夹名保存为标签</span></label></div><div class="bm-import-toolbar"><span>选择要导入的文件夹及分组映射</span><div class="bm-import-select-btns"><button type="button" id="bm-import-all">全选</button><button type="button" id="bm-import-none">全不选</button></div></div><div id="bm-import-folders" class="bm-import-folders"></div><p id="bm-import-error" role="alert"></p><div class="subscription-form-actions"><button type="button" id="bm-import-cancel">取消</button><button id="bm-import-ok" type="submit" class="subscription-primary">导入选中</button></div></form>`;
 document.body.append(importDlg);

 let folderGroups=[];
 function updateImportSubmitState(){
  const type=by('bm-import-type').value;
  importDlg.querySelectorAll('.bm-import-cat-select').forEach(sel=>{sel.hidden=type!=='tool'});
  importDlg.querySelectorAll('.bm-import-tag-hint').forEach(el=>{el.hidden=type==='tool'});
  let total=0;
  importDlg.querySelectorAll('[data-import-folder]').forEach(cb=>{
   if(cb.checked)total+=Number(cb.dataset.count||0);
  });
  const okBtn=by('bm-import-ok');
  okBtn.textContent=total?`导入选中 (${total} 条)`:'导入选中';
  okBtn.disabled=total===0;
 }
 function renderImportPreview(){
  const container=by('bm-import-folders');
  if(!folderGroups.length){
   container.innerHTML='<div class="subscription-empty">未检测到有效的 HTTP/HTTPS 书签。</div>';
   updateImportSubmitState();
   return;
  }
  container.innerHTML=folderGroups.map((g,idx)=>`<div class="bm-import-folder-card${g.items.length?'':' is-empty'}"><div class="bm-import-folder-row"><label class="bm-import-folder-check"><input type="checkbox" data-import-folder="${idx}" data-count="${g.items.length}" ${g.items.length?'checked':'disabled'}><strong>${esc(g.folder)}</strong><span class="bm-import-badge">${g.items.length} 条新增</span>${g.dupCount?`<span class="bm-import-dup">已去重 ${g.dupCount}</span>`:''}</label><select class="bm-import-cat-select" data-folder-cat="${idx}" aria-label="${esc(g.folder)} 映射分组">${TOOL_CATEGORIES.map(c=>`<option value="${esc(c)}"${c===g.category?' selected':''}>${esc(c)}</option>`).join('')}</select><span class="bm-import-tag-hint" hidden>标签：${esc(g.folder)}</span></div>${g.items.length?`<details class="bm-import-preview"><summary>预览书签 (${g.items.length})</summary><ul>${g.items.slice(0,30).map(item=>`<li><span class="bm-preview-title">${esc(item.title)}</span><span class="bm-preview-host">${esc(getHost(item.url)||item.url)}</span></li>`).join('')}${g.items.length>30?`<li class="bm-preview-more">…其余 ${g.items.length-30} 条书签</li>`:''}</ul></details>`:''}</div>`).join('');
  updateImportSubmitState();
 }
 function triggerImport(){fileInput.value='';fileInput.click()}
 by('bm-import').onclick=triggerImport;
 by('tool-import').onclick=triggerImport;
 window.planCollectionActions={search:(prefix,value)=>{searchQueries[prefix]=value;prefix==='tool'?renderTools():renderArticles()},add:prefix=>edit(null,prefix==='tool'?'tool':'article'),groups:openGroups,import:triggerImport,export:exportBookmarks,batch:toggleBatch};
 by('bm-import-close').onclick=by('bm-import-cancel').onclick=()=>{importDlg.close();fileInput.value=''};
 by('bm-import-type').onchange=updateImportSubmitState;
 by('bm-import-folders').onchange=e=>{if(e.target.matches('[data-import-folder]'))updateImportSubmitState()};
 by('bm-import-all').onclick=()=>{importDlg.querySelectorAll('[data-import-folder]:not(:disabled)').forEach(cb=>{cb.checked=true});updateImportSubmitState()};
 by('bm-import-none').onclick=()=>{importDlg.querySelectorAll('[data-import-folder]:not(:disabled)').forEach(cb=>{cb.checked=false});updateImportSubmitState()};

 fileInput.onchange=async()=>{
  const f=fileInput.files[0];if(!f)return;
  try{
   const text=await f.text();
   const parsed=parseBookmarksHtml(text);
   const existingUrls=new Set(records.map(r=>normalizeUrl(r.url)));
   const seenInFile=new Set();
   const byFolder=new Map();
   let totalDup=0;
   for(const item of parsed){
    const norm=normalizeUrl(item.url);
    if(!byFolder.has(item.folder)){
     byFolder.set(item.folder,{folder:item.folder,folderPath:item.folderPath,category:mapFolderToCategory(item.folder,item.folderPath),items:[],dupCount:0});
    }
    const group=byFolder.get(item.folder);
    if(existingUrls.has(norm)||seenInFile.has(norm)){
     group.dupCount++;totalDup++;
    }else{
     seenInFile.add(norm);
     group.items.push(item);
    }
   }
   folderGroups=[...byFolder.values()];
   const newTotal=folderGroups.reduce((s,g)=>s+g.items.length,0);
   const summary=`共解析 ${parsed.length} 条书签：可导入 ${newTotal} 条新书签，自动跳过 ${totalDup} 条重复网址。`;
   if(window.openBookmarkImport){window.openBookmarkImport({groups:folderGroups,categories:TOOL_CATEGORIES,summary},async payload=>{const res=await api('import',payload);let msg=`导入完成：新增 ${res.added} 条`+(res.skipped?`，跳过重复 ${res.skipped} 条`:'')+(res.invalid?`，忽略无效 ${res.invalid} 条`:'');try{await load()}catch{msg+='；列表刷新失败，请手动刷新页面。'}by('bm-status').textContent=msg;by('tool-status').textContent=msg},()=>{fileInput.value=''});return}
   by('bm-import-summary').textContent=summary;
   by('bm-import-error').textContent='';
   by('bm-import-type').value='tool';
   renderImportPreview();
   importDlg.showModal();
  }catch(err){
   by('bm-status').textContent='解析书签文件失败：'+err.message;
   by('tool-status').textContent='解析书签文件失败：'+err.message;
  }
 };

 by('bm-import-form').onsubmit=async e=>{
  e.preventDefault();
  const okBtn=by('bm-import-ok');
  okBtn.disabled=true;
  by('bm-import-error').textContent='';
  try{
   const type=by('bm-import-type').value;
   const keepTag=by('bm-import-keep-tag').checked;
   const payload=[];
   importDlg.querySelectorAll('[data-import-folder]:checked').forEach(cb=>{
    const idx=Number(cb.dataset.importFolder);
    const group=folderGroups[idx];if(!group)return;
    const catSelect=importDlg.querySelector(`[data-folder-cat="${idx}"]`);
    const category=type==='tool'?(catSelect?.value||group.category||'其他'):'';
    const tags=(keepTag||type==='article')&&group.folder&&group.folder!=='未分组书签'?[group.folder]:[];
    for(const item of group.items){
     payload.push({url:item.url,title:item.title,type,category,tags,pinned:false});
    }
   });
   if(!payload.length){by('bm-import-error').textContent='请至少选择一个包含新书签的文件夹';return}
   const res=await api('import',{defaultType:type,items:payload});
   importDlg.close();
   fileInput.value='';
   await load();
   const msg=`导入完成：新增 ${res.added} 条`+(res.skipped?`，跳过重复 ${res.skipped} 条`:'')+(res.invalid?`，忽略无效 ${res.invalid} 条`:'');
   by('bm-status').textContent=msg;
   by('tool-status').textContent=msg;
   if(type==='tool'&&location.hash==='#bookmarks-page')location.hash='#tools-page';
  }catch(err){
   by('bm-import-error').textContent=err.message;
  }finally{
   okBtn.disabled=false;
   updateImportSubmitState();
  }
 };

 initialCollectionLoad();
 setInterval(()=>{if(location.hash==='#tools-page'&&records.some(x=>x.note_state==='pending')&&!document.querySelector('dialog[open]'))load().catch(()=>{})},5000);
})();

(()=>{const root=document.createElement('section');root.id='books-page';root.className='page';root.hidden=true;document.querySelector('#settings-page').insertAdjacentElement('beforebegin',root);showPage()})();

(()=>{const root=document.createElement('section');root.id='saved-listening-page';root.className='page';root.hidden=true;document.querySelector('#settings-page').insertAdjacentElement('beforebegin',root);showPage()})();

document.body.classList.add('workspace-ready');
// Move existing controls without replacing them, preserving their event listeners.
(()=>{
 const edit=document.getElementById('edit-plan'),header=document.querySelector('#plan-page .day-card .day-header');if(edit&&header)header.append(edit);

})();

{const script=document.createElement('script');script.type='module';script.src='/shadcn-toolbar.js?navigation=20261211';document.body.appendChild(script)}


  var El = [{ id: "en", name: "\u82F1\u6587", ids: ["lu-gusun"] }, { id: "jaja", name: "\u65E5\u65E5", ids: ["kojien", "nihon-kokugo", "daijisen", "meikyo", "ingo", "shinmeikai8"] }, { id: "jazh", name: "\u65E5\u6C49", ids: ["nihongo-shin", "xinshiji", "shogakukan-jc3", "shogakukan-cj3"] }, { id: "classic", name: "\u53E4\u8BED", ids: ["kadokawa-kogo", "gakken-kogo", "guhanyu", "shinjigen", "jitsu", "kanjipedia", "scientific-ja-en"] }];
  let dictionaryGroupsById = new Map();
  function ul(e) {
    const configured = e.group_id || dictionaryGroupsById.get(e.dict_id || e.id);
    const configuredGroup = El.find(group => group.id === configured);
    if (configuredGroup) return configuredGroup;
    return El.find((a) => a.ids.includes(e.id || e.dict_id)) || El[e.lang === "en" ? 0 : e.lang === "zh" ? 3 : 1];
  }
  let selectionLookupButton = null, selectionLookupOwner = null;
  const dictionaryAudio = new Audio();
  function setupSelectionLookup(root, onLookup) {
    let timer = null;
    function hide() {
      if (selectionLookupOwner?.root === root) {
        selectionLookupButton.hidden = true;
        selectionLookupOwner = null;
      }
    }
    function check() {
      const selection = typeof root.getSelection === "function" ? root.getSelection() : document.getSelection();
      if (!selection || selection.isCollapsed || !selection.anchorNode || selection.anchorNode.getRootNode() !== root) {
        hide();
        return;
      }
      const word = selection.toString().trim().replace(/\s+/g, " ");
      if (!word || !selection.rangeCount) {
        hide();
        return;
      }
      const rect = selection.getRangeAt(0).getBoundingClientRect();
      if (!rect.width && !rect.height) {
        hide();
        return;
      }
      if (!selectionLookupButton) {
        selectionLookupButton = document.createElement("div");
        const selectionSearch = document.createElement("button");
        selectionSearch.type = "button";
        selectionSearch.textContent = "查询";
        const selectionExcerpt = document.createElement("button");
        selectionExcerpt.type = "button";
        selectionExcerpt.textContent = "摘录";
        selectionLookupButton.append(selectionSearch, selectionExcerpt);
        selectionLookupButton.className = "dictionary-selection-lookup";
        selectionLookupButton.hidden = true;
        document.body.appendChild(selectionLookupButton);
        selectionLookupButton.addEventListener("pointerdown", (event) => event.preventDefault());
        selectionSearch.addEventListener("click", () => {
          const owner = selectionLookupOwner;
          if (!owner) return;
          selectionLookupButton.hidden = true;
          selectionLookupOwner = null;
          document.getSelection()?.removeAllRanges();
          owner.onLookup(owner.word);
        });
        selectionExcerpt.addEventListener("click", () => { const owner=selectionLookupOwner; if(!owner)return; selectionLookupButton.hidden=true; selectionLookupOwner=null; document.getSelection()?.removeAllRanges(); window.dispatchEvent(new CustomEvent("dict-note-excerpt",{detail:{text:owner.word}})); });
      }
      selectionLookupButton.querySelector("button").disabled = word.length > 128;
      selectionLookupOwner = { root, word, onLookup };
      selectionLookupButton.hidden = false;
      const width = selectionLookupButton.offsetWidth, height = selectionLookupButton.offsetHeight;
      selectionLookupButton.style.left = Math.max(6, Math.min(innerWidth - width - 6, rect.left + (rect.width - width) / 2)) + "px";
      selectionLookupButton.style.top = (rect.top > height + 8 ? rect.top - height - 8 : Math.min(innerHeight - height - 6, rect.bottom + 8)) + "px";
    }
    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(check, 120);
    }
    function outside(event) {
      if (selectionLookupButton && !event.composedPath().includes(selectionLookupButton)) hide();
    }
    root.addEventListener("mouseup", schedule);
    root.addEventListener("touchend", schedule);
    document.addEventListener("selectionchange", schedule);
    document.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    return () => {
      clearTimeout(timer);
      hide();
      root.removeEventListener("mouseup", schedule);
      root.removeEventListener("touchend", schedule);
      document.removeEventListener("selectionchange", schedule);
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
    };
  }
  function Hv({ item: e, onLookup: a }) {
    let t = W.useRef(null), lookupRef = W.useRef(a);
    lookupRef.current = a;
    return W.useEffect(() => {
      let l = t.current.shadowRoot || t.current.attachShadow({ mode: "open" });
      l.innerHTML = "";
      for (let d of e.css || []) {
        if (!d) continue;
        let s = document.createElement("link");
        s.rel = "stylesheet", s.href = d, l.appendChild(s);
      }
      let u = document.createElement("div");
      if (u.className = "dict-content", u.innerHTML = e.html, l.appendChild(u), e.dict_id === "kojien") for (let d of u.querySelectorAll('.honbun a[name^="y"]')) {
        let s = d.previousSibling, c = d.nextSibling;
        if (!c || c.nodeType !== Node.TEXT_NODE || !/^\s*[「『]/.test(c.data)) continue;
        if (s && s.nodeType === Node.TEXT_NODE) {
          let n = Math.max(s.data.lastIndexOf("\u3002"), s.data.lastIndexOf("\uFF01"), s.data.lastIndexOf("\uFF1F"));
          if (n >= 0 && n < s.data.length - 1) {
            let p = s.splitText(n + 1), g = document.createElement("span");
            g.className = "kojien-example", p.replaceWith(g), g.appendChild(p);
          }
        }
        let L = c.data.search(/[」』]/);
        if (L >= 0) {
          c.splitText(L + 1);
          let n = document.createElement("span");
          n.className = "kojien-example", c.replaceWith(n), n.appendChild(c);
        }
      }
      let o = document.createElement("style");
      if (o.textContent = ':host{display:block;overflow-wrap:anywhere;color:#111827;font:18px/1.75 "Hiragino Sans","Yu Gothic","Noto Sans JP","PingFang SC","Microsoft YaHei",sans-serif}.dict-content{color:#111827;font-family:inherit;font-size:18px;line-height:1.75}.dict-content img{max-width:100%}.dict-content :is(h1,h2,h3){font-size:1.4rem;font-weight:700;line-height:1.35;margin:0 0 .8em;padding-bottom:.4em;border-bottom:1px solid #e2e8f0}.dict-content p{margin:.6em 0}.dict-content [data-dict-entry],.dict-content [data-dict-sound]{cursor:pointer;border-radius:4px;text-decoration:none}.dict-content [data-dict-entry]:hover,.dict-content [data-dict-sound]:hover{background:#e0f2fe}.dict-content [data-dict-sound]{display:inline-block;padding:0 .25em}', l.appendChild(o), e.dict_id === "nihongo-shin") {
        let d = document.createElement("style");
        d.textContent = '.entry, .entry .ex-zh { font-family: "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", "Noto Sans SC", sans-serif; } .entry .sense-line, .entry .ex-zh { font-weight: 700; } .entry .sense-line .ja { font-weight: 400; }', l.appendChild(d);
      }
      if (e.dict_id === "nihon-kokugo") {
        let d = document.createElement("style");
        d.textContent = '.nikkoku .honmon { font-size: 18px; line-height: 1.75; } .nikkoku .honmon p.normal, .nikkoku .honmon p.example, .nikkoku .honmon p.partspeech, .nikkoku .honmon partspeech { font-size: 18px !important; } .nikkoku .honmon p.normal { font-weight: 700; } @media(max-width:600px){#main {padding:0 !important} #mainbody [id^="define"] {padding-left:0 !important;text-indent:0 !important} #mainbody p.normal,#mainbody p.example {text-indent:0 !important}}', l.appendChild(d);
      }
      if (e.dict_id === "kojien") {
        let d = document.createElement("style");
        d.textContent = ".honbun { font-weight: 700; } .honbun .kojien-example { font-weight: 400; }", l.appendChild(d);
      }
      let f = document.createElement("style");
      if (f.textContent = '@media(max-width:600px){.dict-content{font-size:17px;line-height:1.65}.dict-content .entry{padding:0}.dict-content .entry-title{flex-wrap:wrap;gap:.2rem .6rem}.dict-content .entry-head{font-size:1.16rem;line-height:1.4}.dict-content .definitions .sense-line[class*=display-depth-]{margin-left:0}.dict-content .definitions .examples[class*=example-display-depth-]{margin-left:0}.dict-content .example-item{margin:.3rem 0}.dict-content table{display:block;max-width:100%;overflow-x:auto}.dict-content img:not(.icon):not(.gaiji):not(.FIGm):not(.sentiment-mark):not([src$=".svg"]){max-width:42%;height:auto}.dict-content .nikkoku{overflow-wrap:anywhere}.dict-content .nikkoku .honmon p.normal,.dict-content .nikkoku .honmon p.example,.dict-content .nikkoku .honmon p.partspeech,.dict-content .nikkoku .honmon partspeech{font-size:17px !important}}', l.appendChild(f), e.dict_id === "shogakukan-cj3" && (() => {
        let d = document.createElement("style");
        d.textContent = ".dict-content .xxg-entry,.dict-content .xxg-entry .excf,.dict-content .xxg-entry .description,.dict-content .xxg-entry p[data-orgtag=meaning],.dict-content .xxg-entry p[data-orgtag=example],.dict-content .xxg-entry a{font-size:inherit}";
        l.appendChild(d);
      })(), e.dict_id === "shogakukan-jc3" && (() => {
        let d = document.createElement("style");
        d.textContent = ".dict-content div:not(.wr){font-size:inherit}";
        l.appendChild(d);
      })(), e.dict_id === "daijisen" && (() => {
        let d = document.createElement("style");
        d.textContent = '.dict-content img:not(.gaiji):not(.icon):not([src$=".svg"]){zoom:.5;max-width:50%}@media(max-width:600px){.dict-content img:not(.gaiji):not(.icon):not(.FIGm):not(.sentiment-mark):not([src$=".svg"]){max-width:21%}}';
        l.appendChild(d);
      })(), e.dict_id === "lu-gusun") {
        let d = document.createElement("style");
        d.textContent = '.e { font-family: "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", "Noto Sans SC", sans-serif; }', l.appendChild(d);
      }

      if(e.dict_id==="oald"){const _os=[...u.querySelectorAll(".oald")];if(_os.length){const _bar=document.createElement("div");_bar.className="oald-controls";const _g1=document.createElement("div");_g1.className="oald-ctrl-group";const _mk=(txt,cls,fn)=>{const b=document.createElement("button");b.type="button";b.className="oald-ctrl-btn"+(cls?" "+cls:"");b.textContent=txt;b.addEventListener("click",()=>fn(b));return b};_g1.appendChild(_mk("\u4E2D\u9690","",b=>{const on=u.classList.toggle("oald-hide-zh");b.classList.toggle("is-active",on)}));_g1.appendChild(_mk("\u4F8B\u9690","",b=>{const on=u.classList.toggle("oald-hide-ex");b.classList.toggle("is-active",on)}));_g1.appendChild(_mk("\u7B80\u660E","",b=>{const on=u.classList.toggle("oald-compact");b.classList.toggle("is-active",on)}));_bar.appendChild(_g1);const _blocks=_os.length>1?_os:[...u.querySelectorAll(".entry")];if(_blocks.length>1){const _pm={noun:"n.",verb:"v.",adjective:"adj.",adverb:"adv.",preposition:"prep.",conjunction:"conj.",pronoun:"pron.",exclamation:"excl.",determiner:"det.",number:"num."};const _g2=document.createElement("div");_g2.className="oald-ctrl-pos-group";const _pbtns=[];const _sel=(idx)=>{_blocks.forEach((el,k)=>el.classList.toggle("oald-entry-hidden",idx>=0&&k!==idx));_pbtns.forEach((pb,k)=>pb.classList.toggle("is-active",idx<0?k===_pbtns.length-1:k===idx))};_blocks.forEach((el,idx)=>{const raw=(el.querySelector(".pos")?.textContent||"").trim().toLowerCase();const lbl=_pm[raw]||(raw?raw.slice(0,6):String(idx+1));const pb=_mk(lbl,"oald-ctrl-pos",()=>_sel(idx));_pbtns.push(pb);_g2.appendChild(pb)});const _all=_mk("All","oald-ctrl-pos is-active",()=>_sel(-1));_pbtns.push(_all);_g2.appendChild(_all);_bar.appendChild(_g2);}u.prepend(_bar);u.querySelectorAll("div.collapse .unbox .box_title").forEach(bt=>{bt.addEventListener("click",()=>{const ux=bt.closest(".unbox");if(ux)ux.classList.toggle("is-active")})});}};
      const jaBoldStyles = {
        oald: ".dict-content{position:relative}.dict-content .oald{display:block!important;position:relative}.dict-content .oald [data-dict-sound]{padding:0!important;background-color:transparent!important;transition:opacity .15s,transform .15s}.dict-content .oald [data-dict-sound],.dict-content .oald [data-dict-sound]:hover{background-color:transparent!important;background-repeat:no-repeat!important;background-position:center!important;background-size:contain!important}.dict-content .oald [data-dict-sound]:hover{opacity:.78;transform:scale(1.08)}.dict-content .oald .pron-uk:hover,.dict-content .oald .pron-uk:active{background-image:url('/dict-assets/oald/image/audio_bre_initial.svg')!important}.dict-content .oald .pron-us:hover,.dict-content .oald .pron-us:active{background-image:url('/dict-assets/oald/image/audio_name_initial.svg')!important}.dict-content .oald-controls{float:right;position:relative;z-index:5;display:inline-flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin:2px 0 8px 16px}.dict-content .oald-ctrl-group{display:inline-flex;align-items:center;gap:5px}.dict-content .oald-ctrl-pos-group{display:inline-flex;align-items:center;gap:0;border-radius:6px;overflow:hidden;border:1.5px solid #0ea5c6}.dict-content .oald-ctrl-btn{appearance:none;border:1.5px solid #2e9e5b;background:#fff;color:#15803d;border-radius:6px;padding:4px 12px;min-height:34px;font:600 15px/1.3 system-ui,-apple-system,sans-serif!important;cursor:pointer;transition:all .15s}.dict-content .oald-ctrl-btn:hover{background:#ecfdf5;border-color:#15803d}.dict-content .oald-ctrl-btn.is-active{background:#16a34a;border-color:#16a34a;color:#fff}.dict-content .oald-ctrl-pos{border:none;border-right:1.5px solid #0ea5c6;border-radius:0;background:#e5e7eb;color:#0284c7;padding:4px 13px;min-height:34px;font:600 15px/1.3 system-ui,-apple-system,sans-serif!important}.dict-content .oald-ctrl-pos:last-child{border-right:none}.dict-content .oald-ctrl-pos:hover{background:#dbeafe;color:#0369a1}.dict-content .oald-ctrl-pos.is-active{background:#16a34a;color:#fff}@media(max-width:700px){.dict-content .oald-controls{float:none;display:flex;margin:0 0 10px 0}}.dict-content.oald-hide-zh chn,.dict-content.oald-hide-zh deft,.dict-content.oald-hide-zh xt,.dict-content.oald-hide-zh labelx,.dict-content.oald-hide-zh dtxtx,.dict-content.oald-hide-zh unboxx{display:none!important}.dict-content.oald-hide-ex ul.examples,.dict-content.oald-compact ul.examples{display:none!important}.dict-content.oald-compact div.collapse,.dict-content.oald-compact .idioms,.dict-content.oald-compact .phrasal_verb_links,.dict-content.oald-compact .un,.dict-content.oald-compact .xrefs,.dict-content.oald-compact .topic-g{display:none!important}.dict-content .oald-entry-hidden{display:none!important}.dict-content .oald div.collapse .box_title{cursor:pointer!important;user-select:none}.dict-content .oald div.collapse .unbox:not(.is-active) .body,.dict-content .oald div.collapse .unbox:not(.is-active) ul,.dict-content .oald div.collapse .unbox:not(.is-active) table,.dict-content .oald div.collapse .unbox:not(.is-active) .p{display:none!important}.dict-content .oald div.collapse .unbox.is-active .body,.dict-content .oald div.collapse .unbox.is-active ul,.dict-content .oald div.collapse .unbox.is-active .p{display:block!important}.dict-content .oald div.collapse .unbox.is-active table{display:table!important}.dict-content .oald ul.examples{margin:4px 0 6px!important}.dict-content .oald ul.examples>li{margin:2px 0!important;padding:1px 0!important;line-height:1.5!important}.dict-content .oald,.dict-content .oald .entry,.dict-content .oald .top-container,.dict-content .oald .top-g,.dict-content .oald .webtop{margin-top:0!important;padding-top:0!important}.dict-content .oald+.oald{margin-top:16px!important;padding-top:12px!important;border-top:1px dashed #e2e8f0}.dict-content .oald h1.headword{margin:0!important;padding:0!important;border-bottom:none!important}.dict-content .oald .jumplinks{margin-top:6px!important;margin-bottom:6px!important}",
        shinmeikai8: '.dict-content [data-name="語釈"]{font-weight:700!important}.dict-content [data-name="用例G"],.dict-content [data-name="用例"],.dict-content [data-name="用例G"] *{font-weight:400!important}',
        daijisen: '.dict-content section.description{font-weight:700}.dict-content section.description tatoe,.dict-content section.description tatoe *,.dict-content section.description dedokoro,.dict-content section.description .hinshi,.dict-content section.description bungot,.dict-content section.description bungo{font-weight:400!important}',
        meikyo: '.dict-content .語釈{font-weight:700!important}.dict-content .用例,.dict-content .用例 *{font-weight:400!important}',
        xinshiji: '.dict-content .xsjrh-sense-li>.xsjrh-j,.dict-content .xsjrh-sense-li>.xsjrh-c{font-weight:700!important}.dict-content .xsjrh-exbox,.dict-content .xsjrh-exbox *{font-weight:400!important}',
        "shogakukan-jc3": '.dict-content p[data-orgtag="meaning"]{font-weight:700}.dict-content p[data-orgtag="example"],.dict-content p[data-orgtag="example"] *{font-weight:400!important}',
        "shogakukan-cj3": '.dict-content p[data-orgtag="meaning"]{font-weight:700}.dict-content p[data-orgtag="example"],.dict-content p[data-orgtag="example"] *{font-weight:400!important}',
        "kadokawa-kogo": '.dict-content .honbun{font-weight:700}.dict-content .honbun .ex,.dict-content .honbun .ex *{font-weight:400!important}',
        "gakken-kogo": '.dict-content .lvlB{font-weight:700!important}.dict-content .lvlEx,.dict-content .lvlEx *{font-weight:400!important}',
        "nihongo-shin": '.dict-content .entry .sense-line{font-weight:700!important}.dict-content .entry .examples,.dict-content .entry .examples *{font-weight:400!important}'
      };
      if (jaBoldStyles[e.dict_id]) {
        let jb = document.createElement("style");
        jb.textContent = jaBoldStyles[e.dict_id];
        l.appendChild(jb);
      }

      let uniform = document.createElement("style");
      uniform.textContent = ":host,.dict-content{font-size:var(--dict-body-font-size,18px)!important}.dict-content :not(:is(h1,h2,h3,h4,h5,h6,sup,sub,rt,rp,small,svg,svg *)):not(:is(h1,h2,h3,h4,h5,h6,sup,sub,rt,rp,small) *){font-size:var(--dict-body-font-size,18px)!important}";
      l.appendChild(uniform);
      let r = (d) => {
        let s = d.target.closest("[data-dict-entry],[data-dict-sound]");
        if (s) { d.preventDefault(); if (s.dataset.dictEntry) lookupRef.current(s.dataset.dictEntry); if (s.dataset.dictSound) { dictionaryAudio.pause(); dictionaryAudio.src=s.dataset.dictSound; dictionaryAudio.play().catch(()=>{}); } return; }
        const anchor=d.target.closest('a[href^="#"]');
        if(anchor && anchor.getAttribute('href').length>1){ const id=decodeURIComponent(anchor.getAttribute('href').slice(1)); const target=[...l.querySelectorAll('[id],[name]')].find(node=>node.id===id||node.getAttribute('name')===id); if(target){d.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'});} }
      };
      let cleanupSelection = setupSelectionLookup(l, word => lookupRef.current(word));
      return l.addEventListener("click", r), () => {
        cleanupSelection();
        l.removeEventListener("click", r);
      };
    }, [e]), k.jsx("div", { ref: t });
  }
  const prefKey = "dict_user_prefs_v1";
  function prefRead() {
    try {
      const x = JSON.parse(localStorage.getItem(prefKey) || "{}");
      return x && typeof x === "object" && !Array.isArray(x) ? x : {};
    } catch {
      return {};
    }
  }
  function prefDefaults(ds) {
    return [...ds].sort((a, b) => a.default_order - b.default_order || a.id.localeCompare(b.id)).map((x) => x.id);
  }
  function prefMerge(ds, p) {
    const ids = prefDefaults(ds), valid = new Set(ids), arr = (k2) => Array.isArray(p[k2]) ? p[k2].filter((x) => valid.has(x)) : [], enabled = new Set(arr("enabled")), disabled = new Set(arr("disabled")), pinned = new Set(arr("pinned")), unpinned = new Set(arr("unpinned"));
    const order = [...new Set(arr("customOrder"))];
    for (const id of ids) if (!order.includes(id)) order.push(id);
    const byId = new Map(ds.map((d) => [d.id, d]));
    return { order, selected: ids.filter((id) => enabled.has(id) || !disabled.has(id) && byId.get(id).default_enabled), pins: order.filter((id) => pinned.has(id) || !unpinned.has(id) && byId.get(id).default_pinned) };
  }
  function prefSave(ds, state) {
    const p = {}, defaults = prefDefaults(ds), sel = new Set(state.selected), pin = new Set(state.pins);
    for (const [key, fn] of [["enabled", (d) => sel.has(d.id) && !d.default_enabled], ["disabled", (d) => !sel.has(d.id) && d.default_enabled], ["pinned", (d) => pin.has(d.id) && !d.default_pinned], ["unpinned", (d) => !pin.has(d.id) && d.default_pinned]]) {
      let a = ds.filter(fn).map((d) => d.id);
      if (a.length) p[key] = a;
    }
    if (JSON.stringify(state.order) !== JSON.stringify(defaults)) p.customOrder = state.order;
    try {
      Object.keys(p).length ? localStorage.setItem(prefKey, JSON.stringify(p)) : localStorage.removeItem(prefKey);
    } catch {
    }
    return p;
  }
  function prefMigrate(ds) {
    let p = prefRead();
    try {
      if (localStorage.getItem(prefKey) !== null) return p;
      let old = JSON.parse(localStorage.getItem("dict-selection-v1") || "null"), pins = JSON.parse(localStorage.getItem("dict-pins-v1") || "null");
      if (old && Array.isArray(old.selected) && Array.isArray(old.known)) {
        p.enabled = ds.filter((d) => old.known.includes(d.id) && old.selected.includes(d.id) && !d.default_enabled).map((d) => d.id);
        p.disabled = ds.filter((d) => old.known.includes(d.id) && !old.selected.includes(d.id) && d.default_enabled).map((d) => d.id);
      }
      if (Array.isArray(pins)) p.pinned = pins;
      localStorage.removeItem("dict-selection-v1");
      localStorage.removeItem("dict-pins-v1");
      if (Object.keys(p).length) localStorage.setItem(prefKey, JSON.stringify(p));
    } catch {
    }
    return p;
  }
  function relativeLookupTime(timestamp) {
    const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 6e4));
    if (minutes < 1) return "\u521A\u521A";
    if (minutes < 60) return minutes + " \u5206\u949F\u524D";
    let hours = Math.floor(minutes / 60);
    if (hours < 24) return hours + " \u5C0F\u65F6\u524D";
    let days = Math.floor(hours / 24), rest = hours % 24;
    return days + " \u5929" + (rest ? " " + rest + " \u5C0F\u65F6" : "") + "\u524D";
  }
  function lookupRecords() {
    try {
      const v = JSON.parse(localStorage.getItem("dict_lookup_counts_v1") || "{}");
      return v && typeof v === "object" && !Array.isArray(v) ? v : {};
    } catch {
      return {};
    }
  }
  function lookupKey(word) {
    return word.normalize("NFKC").trim().toLowerCase();
  }
  function lookupPrevious(word) {
    const data = lookupRecords(), key = lookupKey(word), entry = Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    return entry && typeof entry === "object" && Number.isFinite(entry.previousQueriedAt) ? entry.previousQueriedAt : null;
  }
  function lookupCount(word, increment) {
    const key = lookupKey(word), data = lookupRecords(), entry = Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    let count = Number.isSafeInteger(entry) && entry >= 0 ? entry : entry && Number.isSafeInteger(entry.count) && entry.count >= 0 ? entry.count : 0;
    const last = entry && typeof entry === "object" && Number.isFinite(entry.lastCountedAt) ? entry.lastCountedAt : 0, now = Date.now();
    if (increment && (!last || now - last >= 12e5)) {
      count++;
      const previous = entry && typeof entry === "object" && Number.isFinite(entry.lastQueriedAt) ? entry.lastQueriedAt : null;
      try {
        Object.defineProperty(data, key, { value: { count, lastCountedAt: now, lastQueriedAt: now, previousQueriedAt: previous }, writable: true, enumerable: true, configurable: true });
        localStorage.setItem("dict_lookup_counts_v1", JSON.stringify(data));
      } catch {
      }
    }
    return count;
  }
  function Pv() {
    let e = new URL(location.href).searchParams.get("dict_q") || "", [a, t] = W.useState(e), [l, u] = W.useState([]), [o, f] = W.useState([]), [r, d] = W.useState([]), [s, c] = W.useState([]), [L, n] = W.useState("\u8F93\u5165\u82F1\u8BED\u6216\u65E5\u8BED\u8BCD\u8BED\u5F00\u59CB\u67E5\u8BE2\u3002"), [p, g] = W.useState(false), [y, b] = W.useState({}), [m, i] = W.useState(""), [h, x] = W.useState(false), [v, D] = W.useState(null), [A, S] = W.useState({}), [prefs, setPrefs] = W.useState({}), [fontSize, setFontSize] = W.useState(() => {
      try {
        let n2 = Number(localStorage.getItem("dict_font_size_v1"));
        return Number.isInteger(n2) && n2 >= 14 && n2 <= 30 ? n2 : 18;
      } catch {
        return 18;
      }
    }), [settingsOpen, setSettingsOpen] = W.useState(false), [queryCount, setQueryCount] = W.useState(null), [clockTick, setClockTick] = W.useState(0), z = W.useRef(0), E = W.useRef(null);
    W.useEffect(() => {
      let id = setInterval(() => setClockTick((t2) => t2 + 1), 6e4);
      return () => clearInterval(id);
    }, []), W.useEffect(() => {
      document.documentElement.style.setProperty("--dict-body-font-size", fontSize + "px");
      try {
        fontSize === 18 ? localStorage.removeItem("dict_font_size_v1") : localStorage.setItem("dict_font_size_v1", String(fontSize));
      } catch {
      }
    }, [fontSize]), W.useEffect(() => {
      let I = (_) => {
        E.current && !_.composedPath().includes(E.current) && (x(false), d([]));
      }, R = (_) => {
        _.key === "Escape" && (x(false), d([]));
      };
      return document.addEventListener("pointerdown", I), document.addEventListener("keydown", R), () => {
        document.removeEventListener("pointerdown", I), document.removeEventListener("keydown", R);
      };
    }, []), W.useEffect(() => {
      fetch("/api/dict/list").then((I) => {
        if (!I.ok) throw Error("\u65E0\u6CD5\u8BFB\u53D6\u8BCD\u5178\u5217\u8868");
        return I.json();
      }).then((I) => {
        dictionaryGroupsById = new Map(I.map(item => [item.id, item.group_id]));
        let R = prefMigrate(I);
        setPrefs(R), u(prefMerge(I, R).selected), f(I);
      }).catch((I) => n(I.message));
    }, []), W.useEffect(() => {
      if (!a.trim() || !h) {
        d([]);
        return;
      }
      let I = new AbortController(), R = setTimeout(() => fetch("/api/dict/suggest?q=" + encodeURIComponent(a) + "&limit=10", { signal: I.signal }).then((_) => _.ok ? _.json() : []).then(d).catch(() => {
      }), 250);
      return () => {
        clearTimeout(R), I.abort();
      };
    }, [a, h]);
    let ne = W.useCallback(async (I, R = true, _ = null) => {
      if (I = I.trim(), !I) return;
      if (setQueryCount({ word: I, count: lookupCount(I, false), previous: lookupPrevious(I) }), t(I), x(false), d([]), D(null), R) {
        let K = new URL(location.href);
        K.searchParams.set("dict_q", I), K.hash = "", history.pushState({}, "", K);
      }
      let me = _ || (o.length && l.length === o.length ? "all" : l.join(",") || "none"), T = ++z.current, ma = false;
      try {
        let K = JSON.parse(sessionStorage.getItem("dict-last-result") || "null");
        K && K.query === I && K.filter === me && Date.now() - K.at < 3e5 && Array.isArray(K.data) && (c(K.data), b({}), i(K.data.length ? "dict-result-0" : ""), n(K.data.length ? "\u627E\u5230 " + K.data.length + " \u6761\u91CA\u4E49" : "\u6CA1\u6709\u627E\u5230\u91CA\u4E49\uFF0C\u53EF\u5C1D\u8BD5\u5176\u4ED6\u8BCD\u5F62\u3002"), ma = true);
      } catch {
      }
      g(true), ma || n("\u6B63\u5728\u67E5\u8BE2\u2026");
      try {
        let K = await fetch("/api/dict/lookup?q=" + encodeURIComponent(I) + "&dicts=" + encodeURIComponent(me));
        if (!K.ok) throw Error("\u67E5\u8BE2\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
        let Ma = await K.json();
        if (Ma.sort((lt, ve) => Number(ve.exact) - Number(lt.exact) || El.indexOf(ul(lt)) - El.indexOf(ul(ve))), T === z.current) {
          setQueryCount({ word: I, count: lookupCount(I, R), previous: lookupPrevious(I) }), c(Ma), b({}), i(Ma.length ? "dict-result-0" : ""), n(Ma.length ? "\u627E\u5230 " + Ma.length + " \u6761\u91CA\u4E49" : "\u6CA1\u6709\u627E\u5230\u91CA\u4E49\uFF0C\u53EF\u5C1D\u8BD5\u5176\u4ED6\u8BCD\u5F62\u3002");
          try {
            let lt = JSON.stringify({ query: I, filter: me, at: Date.now(), data: Ma });
            lt.length < 1e6 && sessionStorage.setItem("dict-last-result", lt);
          } catch {
          }
        }
      } catch (K) {
        T === z.current && n(ma ? "\u663E\u793A\u6700\u8FD1\u67E5\u8BE2\u7ED3\u679C\uFF0C\u66F4\u65B0\u5931\u8D25" : K.message);
      } finally {
        T === z.current && g(false);
      }
    }, [l, o.length]);
    W.useEffect(() => {
      e && o.length && ne(e, false);
    }, [o]), W.useEffect(() => {
      let I = () => {
        let R = new URL(location.href).searchParams.get("dict_q") || "";
        R && ne(R, false);
      };
      return window.addEventListener("popstate", I), () => window.removeEventListener("popstate", I);
    }, [ne]), W.useEffect(() => {
      if (!s.length || !window.IntersectionObserver) return;
      let I = new IntersectionObserver((R) => {
        for (let _ of R) _.isIntersecting && i(_.target.id);
      }, { rootMargin: "-145px 0px -65% 0px" });
      return document.querySelectorAll(".dictionary-card").forEach((R) => I.observe(R)), () => I.disconnect();
    }, [s]);
    let state = prefMerge(o, prefs), pins = state.pins, applyState = (next) => {
      setPrefs(prefSave(o, next));
      u(next.selected);
    }, togglePin = (id) => applyState({ ...state, pins: pins.includes(id) ? pins.filter((x2) => x2 !== id) : [...pins, id] }), za = (id) => applyState({ ...state, selected: l.includes(id) ? l.filter((x2) => x2 !== id) : [...l, id] }), moveDict = (id, delta) => {
      let order = [...state.order], i2 = order.indexOf(id), j = i2 + delta;
      if (i2 < 0 || j < 0 || j >= order.length) return;
      [order[i2], order[j]] = [order[j], order[i2]];
      applyState({ ...state, order });
    }, resetPrefs = () => {
      try {
        localStorage.removeItem(prefKey);
        localStorage.removeItem("dict-selection-v1");
        localStorage.removeItem("dict-pins-v1");
      } catch {
      }
      setPrefs({});
      u(prefMerge(o, {}).selected);
    }, ol = (I) => {
      i(I), document.getElementById(I)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, Ua = [], tt = /* @__PURE__ */ new Map();
    return s.forEach((I) => {
      let R = tt.get(I.dict_id);
      R || (R = { item: I, entries: [], id: "dict-result-" + Ua.length, group: ul(I) }, tt.set(I.dict_id, R), Ua.push(R)), R.entries.push(I);
    }), Ua.sort((a2, b2) => {
      let x2 = pins.indexOf(a2.item.dict_id), y2 = pins.indexOf(b2.item.dict_id);
      return x2 < 0 ? y2 < 0 ? state.order.indexOf(a2.item.dict_id) - state.order.indexOf(b2.item.dict_id) : 1 : y2 < 0 ? -1 : x2 - y2;
    }), k.jsxs("div", { className: "plan-shadcn dictionary-page" + (s.length ? " has-results" : ""), children: [!s.length && k.jsx("div", { className: "page-heading", children: k.jsx("p", { children: "\u67E5\u8BE2\u82F1\u8BED\u4E0E\u65E5\u8BED\u8BCD\u5178\uFF0C\u652F\u6301\u5E38\u89C1\u8BCD\u5F62\u53D8\u5316\u3002" }) }), k.jsxs("div", { className: "dictionary-header", children: [k.jsx("button", { type: "button", className: "dictionary-settings-button", "aria-expanded": settingsOpen, "aria-controls": "dictionary-font-settings", onClick: () => setSettingsOpen(!settingsOpen), children: "\u5B57\u4F53\u5927\u5C0F" }), settingsOpen && k.jsxs("div", { id: "dictionary-font-settings", className: "dictionary-font-settings", children: [k.jsx("label", { htmlFor: "dictionary-font-size", children: "\u6B63\u6587\u5B57\u53F7" }), k.jsxs("div", { className: "dictionary-font-controls", children: [k.jsx("input", { id: "dictionary-font-size", type: "range", min: 14, max: 30, step: 1, value: fontSize, onChange: (I) => setFontSize(Number(I.target.value)) }), k.jsxs("output", { htmlFor: "dictionary-font-size", children: [fontSize, "px"] })] }), k.jsx("button", { type: "button", className: "dictionary-font-reset", onClick: () => setFontSize(18), children: "\u6062\u590D\u9ED8\u8BA4\u5B57\u53F7" })] }), k.jsxs("form", { className: "dictionary-search", onSubmit: (I) => {
      I.preventDefault(), ne(a);
    }, children: [k.jsx("a", { href: "/", className: "dictionary-home-link", "aria-label": "\u8FD4\u56DE\u8BCD\u5178\u9996\u9875", title: "\u8FD4\u56DE\u9996\u9875", onClick: (I) => { if (I.metaKey || I.ctrlKey || I.shiftKey || I.altKey || I.button !== 0) return; I.preventDefault(); z.current++; t(""); d([]); c([]); n("\u8F93\u5165\u82F1\u8BED\u6216\u65E5\u8BED\u8BCD\u8BED\u5F00\u59CB\u67E5\u8BE2\u3002"); x(false); D(null); setSettingsOpen(false); setQueryCount(null); try { history.replaceState(null, "", location.pathname); } catch {} window.scrollTo({ top: 0, behavior: "smooth" }); }, children: k.jsx("img", { src: "/favicon.svg", alt: "\u8BCD\u5178", className: "dictionary-home-icon" }) }), k.jsxs("div", { className: "dictionary-input", ref: E, children: [k.jsx(gg, { value: a, onChange: (I) => {
      t(I.target.value), x(true);
    }, onFocus: () => x(true), autoComplete: "off", "aria-label": "\u67E5\u8BE2\u8BCD\u8BED" }), r.length > 0 && k.jsx("div", { className: "dictionary-suggestions", role: "listbox", children: r.map((I, R) => k.jsx("button", { type: "button", role: "option", "aria-selected": false, onClick: () => ne(I), children: I }, R)) })] }), k.jsx(Kr, { type: "submit", disabled: p, children: "\u67E5\u8BE2" }), queryCount && queryCount.word === a.trim() && queryCount.count > 0 && k.jsxs("span", { className: "dictionary-query-count", role: "status", children: ["\u7B2C ", queryCount.count, " \u6B21\u67E5\u8BE2"] }), queryCount && queryCount.word === a.trim() && queryCount.previous && k.jsxs("span", { className: "dictionary-last-query", children: ["\u4E0A\u6B21\u67E5\u8BE2\uFF1A", relativeLookupTime(queryCount.previous)] })] }), k.jsxs("div", { className: "dictionary-filter-area", children: [k.jsx("div", { className: "dictionary-group-bar", "aria-label": "\u8BCD\u5178\u5206\u7EC4", children: El.map((I) => {
      let R = o.filter((me) => ul(me).id === I.id), _ = R.filter((me) => l.includes(me.id)).length;
      return k.jsxs(Kr, { type: "button", variant: "outline", size: "sm", className: "dictionary-group-button dictionary-group-" + I.id + (v === I.id ? " is-open" : "") + (!_ || s.length && !s.some((me) => ul(me).id === I.id) ? " is-muted" : ""), "aria-expanded": v === I.id, "aria-controls": "dictionary-filter-panel", disabled: !R.length, onClick: () => D(v === I.id ? null : I.id), children: [I.name, k.jsx("span", { className: "dictionary-group-count", children: _ + "/" + R.length })] }, I.id);
    }).concat([k.jsx(Kr, { type: "button", variant: "outline", size: "sm", className: "dictionary-group-button", onClick: () => D(v === "preferences" ? null : "preferences"), children: "\u6392\u5E8F\u4E0E\u9ED8\u8BA4" }, "preferences")]) }), v === "preferences" && k.jsxs("div", { className: "dictionary-filter-panel dictionary-preferences", children: [k.jsxs("div", { className: "dictionary-pref-heading", children: [k.jsx("strong", { children: "\u8BCD\u5178\u987A\u5E8F\u4E0E\u7F6E\u9876" }), k.jsx("button", { type: "button", className: "dictionary-select-all", onClick: resetPrefs, children: "\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E" })] }), state.order.map((id, index) => {
      let d2 = o.find((x2) => x2.id === id);
      return k.jsxs("div", { className: "dictionary-pref-row", children: [k.jsx("span", { className: "dictionary-pref-name", children: d2.name }), k.jsx("button", { type: "button", onClick: () => togglePin(id), "aria-pressed": pins.includes(id), children: pins.includes(id) ? "\u53D6\u6D88\u7F6E\u9876" : "\u7F6E\u9876" }), k.jsx("button", { type: "button", disabled: index === 0, onClick: () => moveDict(id, -1), "aria-label": "\u4E0A\u79FB " + d2.name, children: "\u2191" }), k.jsx("button", { type: "button", disabled: index === state.order.length - 1, onClick: () => moveDict(id, 1), "aria-label": "\u4E0B\u79FB " + d2.name, children: "\u2193" })] }, id);
    })] }), v && v !== "preferences" && k.jsxs("div", { id: "dictionary-filter-panel", className: "dictionary-filter-panel", children: [k.jsx("div", { className: "dictionary-filter-panel-head", children: k.jsxs("div", { children: [k.jsx("strong", { children: El.find((I) => I.id === v)?.name + "\u8BCD\u5178" }), k.jsx("button", { type: "button", className: "dictionary-select-all", onClick: () => {
      let I = o.filter((R) => ul(R).id === v).map((R) => R.id);
      applyState({ ...state, selected: I.every((_) => l.includes(_)) ? l.filter((_) => !I.includes(_)) : [.../* @__PURE__ */ new Set([...l, ...I])] });
    }, children: o.filter((I) => ul(I).id === v).every((I) => l.includes(I.id)) ? "\u53D6\u6D88\u5168\u9009" : "\u5168\u9009" })] }) }), k.jsx("div", { className: "dictionary-filters", "aria-label": "\u9009\u62E9\u8BCD\u5178", children: o.filter((I) => ul(I).id === v).map((I) => k.jsxs("label", { children: [k.jsx(Sg, { checked: l.includes(I.id), onCheckedChange: () => za(I.id), "aria-label": I.name }), k.jsx("span", { children: I.name })] }, I.id)) })] })] })] }), k.jsx("p", { className: "dictionary-status", role: "status", children: L }), k.jsxs("div", { className: "dictionary-layout", children: [s.length > 0 && k.jsxs("nav", { className: "dictionary-toc", "aria-label": "\u672C\u6B21\u67E5\u8BE2\u7ED3\u679C", children: [k.jsx("div", { className: "dictionary-toc-title", children: "\u672C\u6B21\u67E5\u8BE2" }), pins.some((id) => tt.has(id)) && k.jsxs("section", { className: "dictionary-toc-group dictionary-pinned", children: [k.jsx("div", { className: "dictionary-toc-group-title", children: k.jsx("strong", { children: "\u7F6E\u9876" }) }), Ua.filter((T) => pins.includes(T.item.dict_id)).map((T) => k.jsxs("button", { type: "button", className: "dictionary-toc-item" + (m === T.id ? " is-active" : ""), onClick: () => ol(T.id), children: [k.jsx("strong", { children: T.item.name }), T.entries.length > 1 && k.jsx("span", { className: "dictionary-toc-count", children: "\xD7" + T.entries.length })] }, T.id))] }), El.map((I) => {
      let R = Ua.filter((T) => T.group.id === I.id && !pins.includes(T.item.dict_id));
      if (!R.length) return null;
      let _ = !!A[I.id], me = R.reduce((T, ma) => T + ma.entries.length, 0);
      return k.jsxs("section", { className: "dictionary-toc-group dictionary-group-" + I.id, children: [k.jsxs("button", { type: "button", className: "dictionary-toc-group-title", "aria-expanded": !_, onClick: () => S((T) => ({ ...T, [I.id]: !_ })), children: [k.jsx("span", { className: "dictionary-group-dot", "aria-hidden": true }), k.jsx("strong", { children: I.name }), k.jsx("span", { className: "dictionary-toc-summary", children: R.length + "\u672C \xB7 " + me + "\u6761" }), k.jsx("span", { className: "dictionary-toc-chevron", "aria-hidden": true, children: _ ? "\u25B8" : "\u25BE" })] }), !_ && R.map((T) => k.jsxs("button", { type: "button", className: "dictionary-toc-item" + (m === T.id ? " is-active" : ""), onClick: () => ol(T.id), children: [k.jsx("strong", { children: T.item.name }), T.entries.length > 1 && k.jsx("span", { className: "dictionary-toc-count", children: "\xD7" + T.entries.length })] }, T.id))] }, I.id);
    })] }), k.jsxs("div", { className: "dictionary-results", children: [k.jsx(NotesUI,{word:queryCount?.word || "",results:p?[]:s,onLookup:ne}), ...Ua.map((I) => {
      let { item: R, id: _, entries: me, group: T } = I, ma = !!y[_];
      return k.jsxs(Cg, { id: _, className: "dictionary-card dictionary-group-" + T.id, children: [k.jsxs("div", { className: "dictionary-card-heading", children: [k.jsxs("div", { className: "dictionary-card-labels", children: [k.jsx(bi, { className: "dictionary-name", children: R.name }), k.jsx("span", { className: "dictionary-word", children: R.key }), me.every((K) => !K.exact) && k.jsx(bi, { className: "dictionary-match", children: "\u539F\u5F62\u5339\u914D" })] }), k.jsx("button", { type: "button", className: "dictionary-pin" + (pins.includes(R.dict_id) ? " is-pinned" : ""), "aria-pressed": pins.includes(R.dict_id), onClick: () => togglePin(R.dict_id), children: pins.includes(R.dict_id) ? "\u53D6\u6D88\u7F6E\u9876" : "\u7F6E\u9876" }), k.jsx(Kr, { type: "button", variant: "outline", size: "sm", className: "dictionary-collapse", "aria-expanded": !ma, onClick: () => b((K) => ({ ...K, [_]: !K[_] })), children: ma ? "\u5C55\u5F00" : "\u6298\u53E0" })] }), !ma && me.map((K, Ma) => k.jsx("div", { className: "dictionary-body", children: k.jsx(Hv, { item: K, onLookup: ne }) }, Ma))] }, R.dict_id);
    })] })] })] });
  }
  (0, Ig.createRoot)(document.getElementById("dictionary-root")).render(k.jsx(Pv, {}));
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/Icon.mjs:
  (**
   * @license lucide-react v1.90.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

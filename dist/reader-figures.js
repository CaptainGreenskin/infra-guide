/* Early pre-paint theme/language/hydration bootstrap & SVG figure viewer. */
(()=>{
 try{
  const r=document.documentElement;
  if(r?.nodeType===1){
   const ls=typeof localStorage==='object'&&localStorage,loc=typeof location==='object'&&location;
   if(ls&&(ls.getItem('cloudinfra-dark')==='true'))r.classList.add('dark');
   const q=loc?(loc.search||''):'',p=loc?(loc.pathname||''):'';
   const en=/(?:^|[?&])lang=en(?:&|$)/.test(q)||(!/(?:^|[?&])lang=zh(?:&|$)/.test(q)&&!!ls&&ls.getItem('infraguide-lang')==='en');
   if(en){r.dataset.infraLang='en';r.lang='en';}
   if(/\/(?:article|track|module)\//.test(p)&&ls){
    const pref=JSON.parse(ls.getItem('infraguide-reading')||'null');
    if(pref?.large===true)r.classList.add('reading-large');
    if(pref?.focus===true)r.classList.add('reading-focus');
   }
   const clean=p.replace(/^\/infra-guide(?=\/)/,'')||'/';
   const hasHomeAct=clean==='/'&&!!ls&&['cloudinfra-progress','infraguide-reading-position','infraguide-course-progress','cloudinfra-checks','infraguide-bookmarks','infraguide-notes','infraguide-quiz'].some(k=>{const v=ls.getItem(k);return !!v&&v!=='{}'&&v!=='null';});
   if(en||(clean!=='/'&&clean!=='/about/'&&clean!=='/start/')||hasHomeAct){
    r.classList.add('infra-hydrating');
    setTimeout(()=>r.classList.remove('infra-hydrating'),1100);
   }
  }
 }catch{}
 const figureSelector='#main .training-figure',svgLink='a[href*=".svg"]:not([download])';
 let view,opener;
 function isEn(){
  try{
   const dl=document.documentElement?.dataset?.infraLang;
   if(dl==='en'||dl==='zh')return dl==='en';
   if(typeof location==='object'&&/(?:^|[?&])lang=en(?:&|$)/.test(location.search||''))return true;
   return typeof localStorage==='object'&&localStorage.getItem('infraguide-lang')==='en';
  }catch{return false;}
 }

 function createView(){
  const dialog=document.createElement('dialog');
  if(typeof dialog.showModal!=='function')return;
  dialog.className='reader-dialog reader-figure-dialog';
  dialog.setAttribute('aria-labelledby','reader-figure-title');
  dialog.innerHTML='<div class="reader-dialog-head"><h2 id="reader-figure-title"></h2><div class="reader-zoom-controls"><button type="button" data-reader-prev hidden></button><button type="button" data-reader-next hidden></button><button type="button" data-reader-fit></button><button type="button" data-reader-zoom-out></button><button type="button" data-reader-zoom></button><button type="button" data-reader-close></button></div></div><p class="reader-pan-hint"></p><div class="reader-image-stage" tabindex="0"><img alt=""></div><p class="reader-image-caption"></p>';
  const stage=dialog.querySelector('.reader-image-stage'),expandedImage=stage.querySelector('img');
  const caption=dialog.querySelector('.reader-image-caption');
  const prevBtn=dialog.querySelector('[data-reader-prev]'),nextBtn=dialog.querySelector('[data-reader-next]');
  const fitBtn=dialog.querySelector('[data-reader-fit]'),zoomOutBtn=dialog.querySelector('[data-reader-zoom-out]'),zoomBtn=dialog.querySelector('[data-reader-zoom]'),closeBtn=dialog.querySelector('[data-reader-close]');
  let scale=1,fits=true,aspect=0,lastImage=null,lastFigure=null;
  function galleryList(){
   const all=[...(document.querySelectorAll(figureSelector+' img')||[])];
   const active=all.filter(img=>!img.closest?.('details:not([open]),[hidden]'));
   if(lastImage&&!active.includes(lastImage))active.push(lastImage);
   return active.length?active:all;
  }
  function humanizeSvgStem(img){
   const raw=((img?.currentSrc||img?.src||'').match(/([^/]+)\.svg/)?.[1]||'').replace(/[-_]+/g,' ').trim();
   return raw?raw.replace(/\b([a-z0-9]+)/gi,w=>/^(cpu|gpu|tpu|npu|kv|mla|cpo|ocs|wal|lsm|ebpf|cilium|rdma|roce|nvme|pcie|numa|cxl|hbm|oom|tlb|cfs|rpc|slo|sre|rag|mcp|gui|rl|ppo|dpo|grpo|ddp|fsdp|tp|pp|io|acl|cas|dns|tcp|tls|vpc|k8s|csi|cni|hpa)$/i.test(w)?w.toUpperCase():w[0].toUpperCase()+w.slice(1)):'';
  }
  function enCaptionFor(img,fig){
   const secH2=fig?.closest?.('.article-section')?.querySelector?.('h2')?.textContent?.trim()||'';
   const cleanSec=secH2&&!/[\u4e00-\u9fff]/.test(secH2)?secH2.replace(/^(\d{2})(?=\S)/,'$1 · '):'';
   const stem=humanizeSvgStem(img);
   const h1Txt=document.querySelector?.('.article h1')?.textContent?.trim()||'';
   const cleanH1=h1Txt&&!/[\u4e00-\u9fff]/.test(h1Txt)?h1Txt:'';
   if(stem&&cleanSec)return 'Figure · '+stem+' — '+cleanSec;
   if(stem&&cleanH1)return 'Figure · '+stem+' ('+cleanH1+')';
   return 'Figure · '+(stem||cleanSec||cleanH1||'Systems Architecture');
  }
  function syncTitle(){
   const titleEl=dialog.querySelector('#reader-figure-title');
   if(!titleEl)return;
   const enNow=isEn(),list=galleryList(),idx=lastImage?list.indexOf(lastImage):-1,multi=list.length>1&&idx>=0;
   const counter=multi?(' ('+(idx+1)+' / '+list.length+')'):'';
   const zoomTag=fits?'':(' · '+Math.round(scale*100)+'%');
   titleEl.textContent=(enNow?'Architecture Diagram':'图解')+counter+zoomTag;
  }
  function fit(){
   fits=true;scale=1;
   const frame=getComputedStyle(stage);
   const limit=parseFloat(frame.maxHeight)-parseFloat(frame.borderTopWidth)-parseFloat(frame.borderBottomWidth)-parseFloat(frame.paddingTop)-parseFloat(frame.paddingBottom);
   const ratio=aspect||expandedImage.naturalWidth/expandedImage.naturalHeight;
   const width=Number.isFinite(limit)&&Number.isFinite(ratio)&&ratio>0?Math.min(stage.clientWidth,Math.max(1,limit)*ratio):stage.clientWidth;
   expandedImage.style.width=width+'px';expandedImage.style.maxWidth='100%';
   expandedImage.style.maxHeight=Number.isFinite(limit)?Math.max(1,limit)+'px':'none';
   expandedImage.style.margin='0 auto';stage.scrollTo({top:0,left:0,behavior:'instant'});
   syncTitle();
  }
  function zoomIn(){
   const first=Math.max(1.5*expandedImage.getBoundingClientRect().width/stage.clientWidth,960/stage.clientWidth);
   scale=Math.min(fits?first:scale+0.5,4);fits=false;
   expandedImage.style.maxWidth='none';expandedImage.style.maxHeight='none';expandedImage.style.margin='0';expandedImage.style.width=(scale*100)+'%';
   syncTitle();
  }
  function zoomOut(){
   if(fits)return;
   if(scale<=1.35){fit();return;}
   scale=Math.max(1,scale-0.5);
   expandedImage.style.width=(scale*100)+'%';
   syncTitle();
  }
  function syncChrome(){
   const enNow=isEn();
   const list=galleryList(),idx=lastImage?list.indexOf(lastImage):-1,multi=list.length>1&&idx>=0;
   syncTitle();
   const hintEl=dialog.querySelector('.reader-pan-hint');
   if(hintEl)hintEl.textContent=enNow?(multi?'Scroll to pan when zoomed · Keys: [ / ] switch · + / − / 0 / Esc':'Scroll to pan when zoomed · Keys: + / − / 0 / Esc'):(multi?'放大后可滑动 · 快捷键：[ / ] 换图 · + / − / 0 / Esc':'放大后可横向和纵向滑动 · 快捷键：+ / − / 0 / Esc');
   if(prevBtn){prevBtn.hidden=!multi;prevBtn.textContent=enNow?'‹ Prev':'‹ 上一幅';prevBtn.setAttribute('aria-label',enNow?'Previous diagram':'上一幅图解');prevBtn.setAttribute('title',enNow?'Previous figure ([)':'上一幅 ([)');}
   if(nextBtn){nextBtn.hidden=!multi;nextBtn.textContent=enNow?'Next ›':'下一幅 ›';nextBtn.setAttribute('aria-label',enNow?'Next diagram':'下一幅图解');nextBtn.setAttribute('title',enNow?'Next figure (])':'下一幅 (])');}
   fitBtn.textContent=enNow?'Fit Window':'适合窗口';fitBtn.setAttribute('title',enNow?'Shortcut: 0':'快捷键：0');
   if(zoomOutBtn){zoomOutBtn.textContent=enNow?'Zoom −':'缩小 −';zoomOutBtn.setAttribute('aria-label',enNow?'Zoom out diagram':'缩小图解');zoomOutBtn.setAttribute('title',enNow?'Shortcut: -':'快捷键：-');}
   zoomBtn.textContent=enNow?'Zoom +':'放大 +';zoomBtn.setAttribute('aria-label',enNow?'Zoom in diagram':'放大图解');zoomBtn.setAttribute('title',enNow?'Shortcut: +':'快捷键：+');
   closeBtn.textContent=enNow?'Close ×':'关闭 ×';closeBtn.setAttribute('aria-label',enNow?'Close diagram':'关闭图解');
   stage.setAttribute('aria-label',enNow?'Architecture diagram, scrollable':'图解，可滚动查看');
   if(lastImage&&lastFigure){
    const rawCap=lastFigure.querySelector('figcaption')?.childNodes[0]?.textContent.trim()||lastImage.alt;
    const capTxt=(enNow&&/[\u4e00-\u9fff]/.test(rawCap||''))?enCaptionFor(lastImage,lastFigure):rawCap;
    caption.textContent=capTxt;
    expandedImage.alt=(enNow&&/[\u4e00-\u9fff]/.test(lastImage.alt||''))?(capTxt||enCaptionFor(lastImage,lastFigure)):lastImage.alt;
   }
  }
  function stepGallery(delta){
   const list=galleryList();
   if(list.length<2||!lastImage)return;
   const idx=list.indexOf(lastImage);
   if(idx<0)return;
   const nextImg=list[(idx+delta+list.length)%list.length];
   const nextFig=nextImg?.closest?.(figureSelector);
   if(!nextImg||!nextFig)return;
   const nextLink=nextImg.closest?.('a');
   opener=(nextLink&&nextFig.contains?.(nextLink)&&nextLink.matches?.(svgLink))?nextLink:nextImg;
   load(nextImg,nextFig);
   fit();
  }
  function load(image,figure){
   lastImage=image;lastFigure=figure;
   expandedImage.src=image.currentSrc||image.src;
   expandedImage.alt=image.alt;
   const width=Number(image.getAttribute('width'))||image.naturalWidth,height=Number(image.getAttribute('height'))||image.naturalHeight;
   aspect=width>0&&height>0?width/height:0;
   syncChrome();
  }
  prevBtn?.addEventListener('click',()=>stepGallery(-1));
  nextBtn?.addEventListener('click',()=>stepGallery(1));
  fitBtn.addEventListener('click',fit);
  zoomOutBtn?.addEventListener('click',zoomOut);
  zoomBtn.addEventListener('click',zoomIn);
  expandedImage.addEventListener('load',()=>{if(dialog.open&&fits)fit();});
  window.addEventListener('resize',()=>{if(dialog.open&&fits)fit();});
  closeBtn.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{
   if(event.target!==dialog)return;
   const box=dialog.getBoundingClientRect();
   if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>{
   if(dialog.open)return;
   const previous=opener;opener=null;
   if(document.querySelector('dialog.reader-dialog[open]'))return;
   document.body.classList.remove('reader-modal-open');
   if(previous?.isConnected)previous.focus({preventScroll:true});
  });
  document.body.appendChild(dialog);
  return {dialog,fit,zoomIn,zoomOut,stepGallery,isFitted:()=>fits,syncChrome,load};
 }

 function activate(event){
  if(event.defaultPrevented||event.button>0||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
  const target=event.target,figure=target?.closest?.(figureSelector);
  if(!figure)return;
  const link=target.closest('a');
  if(link&&(!figure.contains(link)||!link.matches(svgLink)))return;
  const image=link?link.querySelector('img'):target.closest('img');
  if(!image||image.closest(figureSelector)!==figure)return;
  view??=createView();
  if(!view||view.dialog.open)return;
  view.load(image,figure);
  try{view.dialog.showModal();}catch{return;}
  opener=link||image;
  event.preventDefault();
  document.body.classList.add('reader-modal-open');
  view.fit();
 }
 document.addEventListener('click',activate);
 document.addEventListener('keydown',event=>{
  if(view?.dialog.open&&!event.altKey&&!event.ctrlKey&&!event.metaKey){
   if(event.key==='+'||event.key==='='){event.preventDefault();view.zoomIn();return;}
   if(event.key==='-'||event.key==='_'){event.preventDefault();view.zoomOut();return;}
   if(event.key==='0'){event.preventDefault();view.fit();return;}
   if(event.key==='['||(event.key==='ArrowLeft'&&view.isFitted())){event.preventDefault();view.stepGallery(-1);return;}
   if(event.key===']'||(event.key==='ArrowRight'&&view.isFitted())){event.preventDefault();view.stepGallery(1);return;}
  }
  if(event.repeat||(event.key!=='Enter'&&event.key!==' '))return;
  if(event.target?.matches?.(figureSelector+' img[role="button"]')&&!event.target.closest('a'))activate(event);
 });

 function enhanceOpeners(){
  if(typeof HTMLDialogElement!=='function'||typeof HTMLDialogElement.prototype.showModal!=='function')return;
  const en=isEn();
  for(const image of document.querySelectorAll(figureSelector+' img')){
   const link=image.closest('a');
   if(link&&!link.matches(svgLink))continue;
   const trigger=link||image;
   trigger.setAttribute('aria-haspopup','dialog');
   image.style.cursor='zoom-in';
   if(!link){
    image.tabIndex=0;
    image.setAttribute('role','button');
    const rawAlt=image.alt||'';
    const enLbl=(en&&/[\u4e00-\u9fff]/.test(rawAlt))?(((image.currentSrc||image.src||'').match(/([^/]+)\.svg/)?.[1]||'Diagram').replace(/[-_]+/g,' ')):rawAlt;
    image.setAttribute('aria-label',(en?'Zoom: ':'放大：')+enLbl);
   }
  }
  if(view)view.syncChrome();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhanceOpeners,{once:true});
 else enhanceOpeners();
 window.addEventListener('infra-ready',enhanceOpeners);
 if(typeof MutationObserver==='function'&&document.documentElement?.nodeType===1){
  new MutationObserver(()=>enhanceOpeners()).observe(document.documentElement,{attributes:true,attributeFilter:['data-infra-lang']});
 }
})();

(function(){
 'use strict';
 const version=__VERSION__,articleIds=__ARTICLE_IDS__.split(' '),trackEntries=__TRACK_ENTRIES__,runtimeURL=__RUNTIME_URL__;
 const base=document.querySelector('base')?.getAttribute('href')||'/';
 const hosted=value=>base==='/'?value:base.replace(/\/$/,'')+value;
 const pathname=base==='/'?location.pathname:location.pathname.startsWith(base)?'/'+location.pathname.slice(base.length):location.pathname;
 let mode='pending';
 function failed(reason){
  document.documentElement.setAttribute('data-reader-fallback',reason);
  if(document.getElementById('site-recovery'))return;
  const en=document.documentElement?.lang==='en';
  const banner=document.createElement('aside');banner.id='site-recovery';banner.className='site-recovery';banner.setAttribute('role','status');
  const message=document.createElement('p');message.textContent=en?'Reader controls failed to load; article text remains readable. Reload to retry.':'阅读控件加载失败，正文仍可阅读。请重新载入重试。';
  const retry=document.createElement('button');retry.type='button';retry.className='site-recovery-retry';retry.textContent=en?'Reload':'重新载入';retry.onclick=()=>location.reload();
  banner.append(message,retry);document.body.append(banner);
 }
 function full(reason){
  if(mode==='full')return;mode='full';
  document.documentElement.removeAttribute('data-site-ready');
  document.documentElement.setAttribute('data-reader-runtime','full');
  document.documentElement.setAttribute('data-reader-fallback',reason);
  const template=document.querySelector('#reader-full-runtime');
  const scripts=[...(template?.content?.querySelectorAll('script[src]')||[])];
  if(scripts.length!==9){failed('完整阅读控件清单缺失，请重新载入重试。');return;}
  (async()=>{for(const original of scripts)await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=original.getAttribute('src');script.async=false;script.onload=resolve;script.onerror=reject;document.head.appendChild(script);});})().catch(()=>{
   failed('完整阅读控件加载失败，请重新载入重试。');
  });
 }
 window.addEventListener('reader-full-runtime',event=>full(event.detail?.reason||'explicit runtime fallback'));
 const app=document.querySelector('#app');
 const id=pathname.match(/^\/article\/([a-z0-9-]+)\/$/)?.[1]||trackEntries[pathname];
 const reason=!id?'unsupported reading route':!articleIds.includes(id)?'unknown article':app?.getAttribute('data-static-path')!==pathname?'static path mismatch':app.getAttribute('data-static-version')!==version?'static version mismatch':app.getAttribute('data-static-article')!==id?'static article mismatch':!document.querySelector('.doc-layout .article')?'missing static article':document.querySelector('[data-field-map]')?'unsupported article field map':null;
 if(reason){full(reason);return;}
 mode='light';
 const script=document.createElement('script');script.src=hosted(runtimeURL);script.onerror=()=>full('light runtime asset failed');document.head.appendChild(script);
})();

const readerAbort=new AbortController(),listen=(t,k,h,o={})=>t.addEventListener(k,h,{...o,signal:readerAbort.signal}),searchCatalog={url:'/reader-assets/search-catalog.'+_cH.slice(0,12)+'.json',sha256:_cH},searchSuggestions=__SEARCH_SUGGESTIONS__,searchAssetCache=new Map(),_iI=Number.isInteger,_err=m=>{throw Error(m);};
let latestSearchQuery='',searchGeneration=0;
function _lSA(a,k,nS){
const c=searchAssetCache,u=a.url;
return c.get(u)||c.set(u,(async()=>{
const r=await fetch(hostedPath(u),{credentials:'same-origin',signal:readerAbort.signal});
if(!r.ok)_err();
const b=await r.arrayBuffer();
if(globalThis.crypto?.subtle&&[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(n=>(256+n).toString(16).slice(1)).join('')!==a.sha256)_err();
const p=JSON.parse(new TextDecoder().decode(b));
if(p.schema!==2||p.kind!==k)_err();
if(k==='catalog'){
const ok=w=>/^\/(?!\/)[a-z\d_/-]+\.[a-f\d]{12}\.json$/i.test(w?.url)&&/^[a-f\d]{64}$/.test(w.sha256)&&/^[a-f\d]{16}$/.test(w.token);
return p.staticReadingVersion===staticReadingVersion&&[p.routes,p.shards].every(x=>Array.isArray(x)&&x[0]&&x.every(ok))?p:_err();
}
const rows=p.rows;
if(p.token!==a.token||!Array.isArray(rows))_err();
if(k==='routes'){
if(!rows.every(w=>Array.isArray(w)&&w.length===2&&_1(w[0])&&w[0]&&w[0].length<=3&&Array.isArray(w[1])&&w[1].every(n=>_iI(n)&&n>=0&&n<nS)))_err();
const m=new Map(rows);
return m.size===rows.length?m:_err();
}
const vR=g=>Array.isArray(g)&&!(g.length&1)&&g.every((v,i)=>Number.isSafeInteger(v)&&v>=0&&(!i||v>g[i-1])),vS=s=>{let u=s?.proseNorm===void 0;return s&&[s.heading,s.text].every(_1)&&(u||_1(s.proseNorm))&&(s.proseRanges===void 0||(u&&vR(s.proseRanges)));};
return rows.every(e=>e&&[e.id,e.title,e.desc,e.path].every(_1)&&moduleFor(e.module)&&_iI(e.order)&&e.order>=0&&Array.isArray(e.segments)&&e.segments.every(vS))?rows.map(restoreSearchEntry):_err();
})().catch(e=>{c.delete(u);throw e;})).get(u);
}
async function loadSearchCandidates(v,cur=()=>!0){
const tm=[...new Set(normalizeSearchText(v).split(' ').filter(Boolean))];
if(!tm.length)return[];
const cat=await _lSA(searchCatalog,'catalog');
if(!cur())return null;
const gr=[...new Set(tm.flatMap(routingGrams))],bk=g=>routingBucket(g,cat.routes.length),ps=new Map(await Promise.all([...new Set(gr.map(bk))].map(async s=>[s,await _lSA(cat.routes[s],'routes',cat.shards.length)])));
if(!cur())return null;
let cs=null;
for(const g of gr){
const l=ps.get(bk(g)).get(g)||[];
cs=cs?cs.filter(s=>l.includes(s)):l;
if(!cs.length)return[];
}
const rw=await Promise.all(cs.map(s=>_lSA(cat.shards[s],'entries')));
return cur()?rw.flat():null;
}
function suspendSearch(){
searchGeneration++;latestSearchQuery='';clearSearchSelection();_sSt().textContent='';_sRs().innerHTML='';
}
async function search(q=''){
if(readerAbort.signal.aborted)return;
latestSearchQuery=q;const g=++searchGeneration,cur=()=>g===searchGeneration&&!readerAbort.signal.aborted;
if(!normalizeSearchText(q))return renderSearch(q,_rS(q,searchSuggestions));
clearSearchSelection();
const en=getInfraLang()==='en',st=_sSt(),rs=_sRs();
st.textContent=en?'Searching chapters, concepts & code…':'正在搜索相关内容…';
rs.innerHTML='<p class="search-empty">'+(en?'Matching canonical chapters, concepts, and deterministic labs…':'正在查找匹配的章节、知识点和代码。')+'</p>';
try{
await new Promise(r=>setTimeout(r,100));
if(!cur())return;
const c=await loadSearchCandidates(q,cur);
if(cur())renderSearch(latestSearchQuery,_rS(latestSearchQuery,c));
}catch{
if(!cur())return;
st.textContent=en?'Search shard failed to load — please retry.':'搜索数据加载失败，可重试。';
rs.innerHTML='<button type="button" class="btn secondary" data-search-retry>'+(en?'Retry Search':'重试搜索')+'</button>';
listen(rs.querySelector('[data-search-retry]'),'click',()=>{if(cur())_sr(_sI().value);},{once:!0});
}
}
function readingToolbarHTML(){return'<div class="reading-toolbar" role="group" aria-label="阅读工具"><button type="button" data-reader-contents aria-haspopup="dialog">本页目录 <span aria-hidden="true">≡</span></button><div class="reading-display"><button type="button" data-reader-large aria-pressed="false" title="切换大字阅读">大字</button><button type="button" data-reader-focus aria-pressed="false">专注阅读</button></div></div>';}
let comfortAbort,collectionAbort;
const chapterReadingMinutes={},chapterAnimatedScenes={};
const formatLectureInline=s=>escapeHTML(String(s??'')).replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/`([^`\n]+)`/g,'<code class="human-inline-code">$1</code>');
const beginnerGlossaryCategories=['系统与计算','云网络与存储','容器与 K8s','交付与可靠性','模型与注意力','GPU 与分布式训练','推理服务','Agent 与工作流'];
const beginnerGlossaryTotal=530;
let beginnerGlossary=[];
const beginnerGlossaryMap=new Map(),_shardPromises=new Map();
const _isObj=x=>!!x&&typeof x==='object',_pm=()=>typeof infraChapterPackManifest==='object'&&infraChapterPackManifest;
function _loadDeferredShard(key,relPath,verHash,onOk,onFail){
if(typeof document.createElement!=='function'||!document.head)return null;
let p=_shardPromises.get(key);
if(!p){
p=new Promise(resolve=>{
const s=document.createElement('script');
s.src=hostedPath(relPath)+(verHash?'?v='+verHash:'');
s.async=true;
s.onload=()=>resolve(Boolean(onOk()));
s.onerror=()=>{_shardPromises.delete(key);onFail?.();resolve(false);};
document.head.appendChild(s);
});
_shardPromises.set(key,p);
}
return p;
}
function hydrateBeginnerGlossary(list){
if(!Array.isArray(list)||beginnerGlossary.length)return;
beginnerGlossary=list;
for(const[term,cat,def,ch,inline]of list)beginnerGlossaryMap.set(term,{term,cat,category:beginnerGlossaryCategories[cat],def,ch,inline});
}
function ensureGlossaryDataLoaded(cb){
if(beginnerGlossary.length){cb?.();return;}
if(Array.isArray(globalThis.__infraBeginnerGlossary)){hydrateBeginnerGlossary(globalThis.__infraBeginnerGlossary);cb?.();return;}
_loadDeferredShard('gl','/glossary-data.js',_pm()?.glHash,()=>{hydrateBeginnerGlossary(globalThis.__infraBeginnerGlossary||[]);return true;})?.then(()=>cb?.());
}
function closeGlossaryPopover(restoreFocus=false){globalThis.__infraCloseGlossaryPopover?.(restoreFocus);}
function openGlossaryDialog(initialQuery=''){
if(document.activeElement&&document.activeElement!==document.body&&!document.activeElement.closest?.('dialog.glossary-dialog'))globalThis.__infraLastModalOpener=document.activeElement;
if(typeof getInfraLang==='function'&&getInfraLang()==='en'){ensureEnglishUiLoaded(api=>api.openEnglishGlossaryDialog(initialQuery));return;}
if(!beginnerGlossary.length||typeof globalThis.__infraOpenChineseGlossaryDialog!=='function'){ensureGlossaryDataLoaded(()=>openGlossaryDialog(initialQuery));return;}
globalThis.__infraOpenChineseGlossaryDialog(initialQuery,{
beginnerGlossary,beginnerGlossaryCategories,escapeHTML,hostedPath,readStore,writeStore,
toast:typeof toast==='function'?toast:undefined,
articleById:typeof articleById==='function'?articleById:undefined,closeGlossaryPopover
});
}
function canonicalChapterFromPath(pathname){
const clean=String(pathname||'').replace(/^\/infra-guide(?=\/)/,'');
const m=clean.match(/^\/article\/([a-z0-9-]+)\/?$/);
if(m)return m[1];
const t=clean.match(/^\/track\/(cloud|ai|agent)\/?$/);
return t?((typeof trackDefinitions!=='undefined'&&trackDefinitions[t[1]]?.start)||({cloud:'cloud-overview',ai:'transformer-model',agent:'agent-runtime'}[t[1]]||'')):'';
}
function initChapterCompass(article,toolbar,signal){
if(!canonicalChapterFromPath(documentPathname()))_collectionWorkbenchApi?.initModuleCompass?.(article,toolbar,signal);
}
function initSearchGlossaryHook(){
const input=document.getElementById('search-input'),openBtn=document.getElementById('search-open'),dlg=document.getElementById('search-dialog');
if(!input||input.dataset.searchLazyBound)return;
input.dataset.searchLazyBound='1';
let searchOpener=null,searchNavigated=false;
const remember=el=>{if(el&&el!==document.body&&!dlg?.contains?.(el))searchOpener=el;};
const load=()=>ensureCollectionWorkbenchLoaded(cw=>cw.initSearchGlossaryHook?.());
openBtn?.addEventListener('click',()=>{remember(openBtn);load();});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key?.toLowerCase()==='k'&&!dlg?.open){remember(document.activeElement||openBtn);load();}},true);
input.addEventListener('focus',load,{once:true});
dlg?.addEventListener('click',e=>{if(e.target.closest('a[href]'))searchNavigated=true;});
dlg?.addEventListener('close',()=>{
const op=searchOpener;searchOpener=null;
if(!searchNavigated&&op?.isConnected)op.focus?.({preventScroll:true});
searchNavigated=false;
});
}
let _collectionWorkbenchApi=null;
function _baseShardEnv(){
return{
escapeHTML,formatLectureInline,hostedPath,documentPathname,canonicalChapterFromPath,readStore,writeStore,
toast:typeof toast==='function'?toast:undefined,
articleById:typeof articleById==='function'?articleById:undefined,
chapterDirectoryTitle:typeof chapterDirectoryTitle==='function'?chapterDirectoryTitle:undefined,
plainChapterGuides:typeof plainChapterGuides!=='undefined'?plainChapterGuides:undefined,
conceptGenealogyCards:typeof conceptGenealogyCards!=='undefined'?conceptGenealogyCards:undefined,
chapterQuizzes:typeof chapterQuizzes!=='undefined'?chapterQuizzes:undefined,
chapterReadingMinutes,chapterAnimatedScenes,chapterMicroSimMap,deepMicroSimDefinitions,
openGlossaryDialog,closeGlossaryPopover,ensureGlossaryDataLoaded,getChapterEnBrief,
infraSixPillars,chapterToPillarMap,moduleToPillarMap,exportStudyMarkdown,openStudyNotebookDialog,getInfraLang,setInfraLang,
ensureEnglishUiLoaded,ensureEnglishEditionsLoaded,applyInfraLanguage
};
}
function getCollectionWorkbenchApi(){
if(_collectionWorkbenchApi)return _collectionWorkbenchApi;
if(typeof globalThis.__infraBuildCollectionWorkbench!=='function')return null;
_collectionWorkbenchApi=globalThis.__infraBuildCollectionWorkbench(Object.assign(_baseShardEnv(),{
articles:typeof articles!=='undefined'?articles:undefined,
moduleFor:typeof moduleFor==='function'?moduleFor:undefined,
trackDefinitions:typeof trackDefinitions!=='undefined'?trackDefinitions:undefined,
plainModuleGuides:typeof plainModuleGuides!=='undefined'?plainModuleGuides:undefined,
interviewBankData:typeof interviewBankData!=='undefined'?interviewBankData:undefined,
selectedLearningProfile:typeof selectedLearningProfile==='function'?selectedLearningProfile:undefined,
learningProfilePriority:typeof learningProfilePriority==='function'?learningProfilePriority:undefined,
beginnerGlossaryCategories,getBeginnerGlossary:()=>beginnerGlossary,ensureInterviewBankLoaded,
cleanPillarChapterTitles:typeof cleanPillarChapterTitles!=='undefined'?cleanPillarChapterTitles:undefined,
infraPillarMetaEn
}));
return _collectionWorkbenchApi;
}
function openReaderShortcutsDialog(){ensureCollectionWorkbenchLoaded(cw=>cw.openReaderShortcutsDialog?.());}
function markInfraHydrated(){document.documentElement?.classList?.remove?.('infra-hydrating');}
function ensureCollectionWorkbenchLoaded(cb){
const ready=getCollectionWorkbenchApi();
if(ready){cb?.(ready);return;}
_loadDeferredShard('cw','/collection-workbench.js',_pm()?.cwHash,()=>getCollectionWorkbenchApi(),()=>{globalThis.__infraCollectionWorkbenchFailed=true;})?.then(ok=>{const cw=getCollectionWorkbenchApi();if(cw)cb?.(cw);else if(!ok)initBilingualEngine(null);});
}
function initCollectionWorkbench(){
if(typeof document.getElementById==='function'&&document.getElementById('article-reader'))return false;
const path=documentPathname();
if(path==='/'||path==='/outline/'||path.startsWith('/roadmap/')||path==='/labs/'||path==='/problems/'||path==='/interview/'||path.startsWith('/interview/')||path==='/resources/'||path.startsWith('/module/')){
if(path==='/interview/')ensureInterviewBankLoaded(null);
ensureCollectionWorkbenchLoaded(cw=>cw.initCollectionWorkbench());
return true;
}
return false;
}
function openInfraToolkitDialog(initialTab='ai'){
if(document.activeElement&&document.activeElement!==document.body&&!document.activeElement.closest?.('dialog.toolkit-dialog'))globalThis.__infraLastModalOpener=document.activeElement;
if(typeof getInfraLang==='function'&&getInfraLang()==='en'){ensureEnglishUiLoaded(api=>api.openEnglishToolkitDialog(initialTab));return;}
ensureCollectionWorkbenchLoaded(cw=>cw.openInfraToolkitDialog(initialTab));
}
function exportStudyMarkdown(){ensureCollectionWorkbenchLoaded(cw=>cw.exportStudyMarkdown());}
function openStudyNotebookDialog(q=''){if(document.activeElement&&document.activeElement!==document.body&&!document.activeElement.closest?.('dialog.notebook-dialog'))globalThis.__infraLastModalOpener=document.activeElement;ensureCollectionWorkbenchLoaded(cw=>cw.openStudyNotebookDialog?.(typeof q==='string'?q:''));}
const chapterLecturePrimers={},microSimDefinitions={},chapterMicroSimMap={},chapterDeepWalkthroughs={},deepMicroSimDefinitions={};
function getChapterEnBrief(chId){
if(!chId)return null;
if(typeof infraEnglishEditions==='object'&&infraEnglishEditions?.[chId])return infraEnglishEditions[chId];
const p=globalThis.__infraChapterEnPitches?.[chId];
if(p)return p;
const b=globalThis.__infraEnChapterBriefs?.[chId]||_pm()?.briefs?.[chId];
return Array.isArray(b)?{dirTitleEn:b[0],titleEn:b[1],subtitleEn:b[2]}:null;
}
globalThis.__registerInfraChapterPack=function(id,pack){
if(!id||!pack)return;
const pg=typeof plainChapterGuides==='object'&&plainChapterGuides;
if(pack.guide&&pg){
const g=pack.guide;
if(!g.flowSteps&&Array.isArray(g.flow))g.flowSteps=g.flow.map(s=>[s.stage||s[0]||'',s.action||s[1]||'',s.out||s[2]||'']);
if(!g.calcBody&&g.calcHtml)g.calcBody=g.calcHtml;
pg[id]=g;
}
if(pack.neighborSubs&&pg)for(const[nid,nsub]of Object.entries(pack.neighborSubs))if(!pg[nid])pg[nid]={subtitle:nsub};
if(_isObj(pack.neighborMins))Object.assign(chapterReadingMinutes,pack.neighborMins);
if(pack.sceneId)chapterAnimatedScenes[id]=pack.sceneId;
if(Array.isArray(pack.secRewrites)&&typeof fullSectionRewrites==='object'&&fullSectionRewrites)fullSectionRewrites[id]=pack.secRewrites;
if(Array.isArray(pack.quizzes)&&typeof chapterQuizzes==='object'&&chapterQuizzes){
for(const q of pack.quizzes){if(!q.opts&&Array.isArray(q.options))q.opts=q.options;if(typeof q.ans!=='number'&&typeof q.answer==='number')q.ans=q.answer;if(!q.why&&q.explain)q.why=q.explain;}
chapterQuizzes[id]=pack.quizzes;
}
if(pack.genealogy&&typeof conceptGenealogyCards==='object'&&conceptGenealogyCards)conceptGenealogyCards[id]=pack.genealogy;
if(pack.primer)chapterLecturePrimers[id]=pack.primer;
if(pack.walkthrough)chapterDeepWalkthroughs[id]=pack.walkthrough;
if(pack.simKey){
chapterMicroSimMap[id]=pack.simKey;
if(pack.sim)microSimDefinitions[pack.simKey]=pack.sim;
if(pack.deepSim)deepMicroSimDefinitions[pack.simKey]=pack.deepSim;
}
if(pack.diagrams&&typeof plainDiagramGuides==='object'&&plainDiagramGuides)Object.assign(plainDiagramGuides,pack.diagrams);
if(pack.enPitch)(globalThis.__infraChapterEnPitches||={})[id]=pack.enPitch;
if(pack.ivCnt)(globalThis.__infraChapterIvCounts||={})[id]=pack.ivCnt;
(globalThis.__infraLoadedChapterPacks||={})[id]=true;
};
function ensureChapterPackLoaded(chapterId,cb){
if(!chapterId){cb?.(false);return;}
if(globalThis.__infraLoadedChapterPacks?.[chapterId]||Array.isArray(typeof fullSectionRewrites==='object'&&fullSectionRewrites?.[chapterId])){cb?.(true);return;}
if(globalThis.__infraFailedChapterPacks?.[chapterId]){cb?.(false);return;}
const p=_loadDeferredShard('cp:'+chapterId,'/chapter-packs/'+chapterId+'.js',_pm()?.hashes?.[chapterId],()=>globalThis.__infraLoadedChapterPacks?.[chapterId],()=>{(globalThis.__infraFailedChapterPacks||={})[chapterId]=true;});
if(!p){cb?.(false);return;}
p.then(ok=>cb?.(ok));
}
globalThis.__registerInfraInterviewBank=function(data){
if(!_isObj(data))return;
if(typeof interviewBankData==='object'&&interviewBankData){
if(Array.isArray(data.questions))interviewBankData.questions=data.questions;
if(data.workshopGuides)interviewBankData.workshopGuides=data.workshopGuides;
}
globalThis.__infraInterviewBankLoaded=true;
};
function ensureInterviewBankLoaded(cb){
if(globalThis.__infraInterviewBankLoaded||(typeof interviewBankData==='object'&&Array.isArray(interviewBankData?.questions)&&interviewBankData.questions.length)){cb?.(true);return;}
if(globalThis.__infraInterviewBankFailed){cb?.(false);return;}
const p=_loadDeferredShard('iv','/interview-bank-data.js',_pm()?.ivHash,()=>globalThis.__infraInterviewBankLoaded,()=>{globalThis.__infraInterviewBankFailed=true;});
if(!p){cb?.(false);return;}
p.then(ok=>cb?.(ok));
}
function initCodeBlockPolish(scope){
if(scope?.querySelector?.('.code-block pre'))ensureChapterCalculatorsLoaded(api=>api.initCodeBlockPolish?.(scope));
}
function initTrackEntryCockpit(article,signal){
if(!article?.querySelector?.(':scope > .track-entry-overview'))return;
ensureCollectionWorkbenchLoaded(cw=>{if(!signal?.aborted){cw.initTrackEntryCockpit?.(article,signal);if(getInfraLang()==='en')applyInfraLanguage('en');}});
}
const infraSixPillars=[
{id:'hardware',code:'01',short:'硬件体系',label:'硬件体系与智算互连',entry:'/article/gpu-execution/',ids:'cpu-cache-numa-cxl gpu-execution tpu-npu-accelerators roofline-model pcie-nvme-media nvlink-rdma-fabric cpo-ocs-liquid-power'},
{id:'systems',code:'02',short:'系统内核',label:'操作系统与网络内核',entry:'/article/linux-resource/',ids:'linux-resource virtual-memory-oom sched-ext-hugepages concurrency-pools vpc-network network-diagnosis tcp-event-loop io-uring-ebpf distributed-systems'},
{id:'data',code:'03',short:'数据·AI Data',label:'数据系统与 AI Data',entry:'/article/database-index-locks/',ids:'training-storage storage-recovery k8s-storage database-index-locks mysql-recovery mysql-replication lsm-columnar-storage serverless-wal-pageserver control-plane-consensus cache-consistency message-delivery vector-hybrid-search ai-data-curation-dedup ai-data-mixing-packing data-pipeline ai-synthetic-data ai-multimodal-flywheel'},
{id:'cloud',code:'04',short:'云原生',label:'云原生与可靠性工程',entry:'/track/cloud/',ids:'cloud-overview cloud-compute container-runtime firecracker-microvm kubernetes-basics k8s-workloads scheduling-resources k8s-networking cilium-ebpf-cell-architecture config-secrets k8s-autoscaling serverless-execution delivery terraform-state gitops-reconciliation iam-security elasticity slo observability incident resilience cloud-service-lab'},
{id:'ai',code:'05',short:'大模型系统',label:'大模型系统与训推强化',entry:'/track/ai/',ids:'transformer-model tokenization-embedding attention-mechanics transformer-block position-encoding autograd-training flash-attention-io operator-profiling gpu-cluster distributed-training gpu-memory tensor-parallel-math ddp-code training-communication multinode-lab checkpoint-recovery training-performance megascale-goodput training-lab training-platform gpu-scheduling kubernetes-training model-serving quantization-serving inference-performance moe-routing speculative-decoding llm-gateway-routing mla-dualpipe-kv-pool ai-lifecycle rl-post-training ppo-dpo-grpo rl-rollout-engine rl-verifier-sandbox'},
{id:'agent',code:'06',short:'智能体系统',label:'智能体系统与运行时',entry:'/track/agent/',ids:'agent-runtime mcp-protocol tool-gateway-discovery agent-security agent-sandbox agent-memory context-cache-compaction agent-retrieval agent-recovery durable-workflows subagent-browser-harness multimodal-computer-use-cascades agent-observability agent-evaluation kairo-practice production-readiness'}
];
const chapterToPillarMap=(()=>{const m=new Map();for(const p of infraSixPillars){const a=p.ids.split(' ');p.groups=[{ids:a}];for(const id of a)m.set(id,p.id);}return m;})();
const moduleToPillarMap={foundation:'systems',network:'systems','cloud-data':'data',compute:'cloud',native:'cloud',serverless:'cloud','cloud-delivery':'cloud','cloud-security':'cloud','cloud-capacity':'cloud',sre:'cloud','model-foundations':'ai',training:'ai',platform:'ai',agent:'agent',practice:'agent'};
function resolveActivePillarId(currentChapterId){
if(currentChapterId&&chapterToPillarMap.has(currentChapterId))return chapterToPillarMap.get(currentChapterId);
const cleanPath=String(documentPathname()||'').replace(/^\/infra-guide(?=\/)/,'');
const mod=cleanPath.match(/^\/module\/([a-z0-9-]+)\/?$/)?.[1];
if(mod&&moduleToPillarMap[mod])return moduleToPillarMap[mod];
const trk=cleanPath.match(/^\/track\/([a-z0-9-]+)\/?$/)?.[1];
return trk==='ai'?'ai':trk==='agent'?'agent':'cloud';
}
function initSixPillarHeaderNav(){
const topNav=document.querySelector('header .top-nav');
if(!topNav)return;
if(topNav.dataset.sixPillarNavReady==='1'){syncSixPillarHeaderActive();return;}
topNav.dataset.sixPillarNav=topNav.dataset.sixPillarNavReady='1';
topNav.innerHTML='<a href="'+escapeHTML(hostedPath('/outline/'))+'">全栈大纲</a>'+
infraSixPillars.map(p=>'<a href="'+escapeHTML(hostedPath(p.entry))+'" data-pillar-nav="'+p.id+'" class="'+(p.id==='ai'?'ai-nav':'')+'">'+escapeHTML(p.code+' '+p.short)+'</a>').join('')+
'<a href="'+escapeHTML(hostedPath('/courses/'))+'">剧场</a><a href="'+escapeHTML(hostedPath('/labs/'))+'">实验</a><a href="'+escapeHTML(hostedPath('/interview/'))+'">面试</a>';
syncSixPillarHeaderActive();
}
function syncSixPillarHeaderActive(){
const topNav=document.querySelector('header .top-nav');
if(!topNav||topNav.dataset.sixPillarNav!=='1')return;
const cleanPath=String(documentPathname()||'').replace(/^\/infra-guide(?=\/)/,''),cur=canonicalChapterFromPath(cleanPath);
const activePid=cur&&chapterToPillarMap.has(cur)?chapterToPillarMap.get(cur):(cleanPath.startsWith('/module/')||cleanPath.startsWith('/track/')?resolveActivePillarId(null):null);
for(const a of topNav.querySelectorAll('a')){
const pid=a.dataset.pillarNav;
if(pid)a.classList.toggle('active',pid===activePid);
else{const href=new URL(a.href,location.href).pathname.replace(/^\/infra-guide(?=\/)/,'');a.classList.toggle('active',href!=='/'&&cleanPath.startsWith(href));}
}
}
let sharedBackToTopBtn=null,_chapterCalcsApi=null;
function getChapterCalculatorsApi(){
if(_chapterCalcsApi)return _chapterCalcsApi;
if(typeof globalThis.__infraBuildChapterCalculators!=='function')return null;
_chapterCalcsApi=globalThis.__infraBuildChapterCalculators(Object.assign(_baseShardEnv(),{
getInfraEnglishEditions:()=>typeof infraEnglishEditions==='object'?infraEnglishEditions:globalThis.infraEnglishEditions,
getLiveCalcEnSpecs:()=>liveCalcEnSpecs,getBuildEnglishMicroSim:()=>buildEnglishMicroSim,getBuildEnglishScenarioQuiz:()=>buildEnglishScenarioQuiz,
microSimDefinitions,chapterDeepWalkthroughs,chapterLecturePrimers,initCodeBlockPolish,openInfraToolkitDialog,
getBeginnerGlossaryMap:()=>beginnerGlossaryMap,getArticles:()=>typeof articles!=='undefined'?articles:undefined,
resolveActivePillarId,readingArticleURL:typeof readingArticleURL==='function'?readingArticleURL:undefined,
ensureCollectionWorkbenchLoaded,getSyncSidebarEnglish:()=>syncSidebarEnglish,getInfraPillarMetaEn:()=>infraPillarMetaEn,
fullSectionRewrites:typeof fullSectionRewrites!=='undefined'?fullSectionRewrites:undefined,
plainDiagramGuides:typeof plainDiagramGuides!=='undefined'?plainDiagramGuides:undefined,
getLearningProfiles:()=>typeof learningProfiles!=='undefined'?learningProfiles:undefined,
readerInternalHref:typeof readerInternalHref==='function'?readerInternalHref:undefined,
learningGoalEvidenceReturn:typeof learningGoalEvidenceReturn==='function'?learningGoalEvidenceReturn:undefined,
openReaderShortcutsDialog
}));
return _chapterCalcsApi;
}
function ensureChapterCalculatorsLoaded(cb,onSettled){
const ready=getChapterCalculatorsApi();
if(ready){cb?.(ready);onSettled?.(true);return;}
if(globalThis.__infraChapterCalcsFailed){onSettled?.(false);return;}
const p=_loadDeferredShard('calc','/chapter-calculators.js',_pm()?.calcHash,()=>getChapterCalculatorsApi(),()=>{globalThis.__infraChapterCalcsFailed=true;});
if(!p){onSettled?.(false);return;}
p.then(ok=>{const api=getChapterCalculatorsApi();if(api)cb?.(api);onSettled?.(Boolean(ok&&api));});
}
function initBackToTopButton(){
if(sharedBackToTopBtn||!document.body||typeof document.body.appendChild!=='function'||typeof window.addEventListener!=='function')return;
const btn=document.createElement('button'),en=typeof getInfraLang==='function'&&getInfraLang()==='en';
btn.type='button';btn.className='back-to-top-btn';
btn.setAttribute('aria-label',en?'Back to top of page':'回到页面顶部');
btn.title=en?'Back to top':'回到顶部';btn.textContent='↑';
const sync=()=>btn.classList.toggle('is-visible',(window.scrollY||0)>420);
btn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
window.addEventListener('scroll',sync,{passive:true});
document.body.appendChild(btn);sharedBackToTopBtn=btn;sync();
}
function getInfraLang(){
try{
const q=new URLSearchParams(location.search).get('lang');
if(q==='en'||q==='zh'){try{localStorage.setItem('infraguide-lang',q);}catch{}return q;}
const saved=localStorage.getItem('infraguide-lang');
if(saved==='en'||saved==='zh')return saved;
}catch{}
return'zh';
}
function setInfraLang(nextLang){
const lang=nextLang==='en'?'en':'zh';
try{localStorage.setItem('infraguide-lang',lang);}catch{}
try{
const url=new URL(location.href);
if(lang==='en')url.searchParams.set('lang','en');else url.searchParams.delete('lang');
history.replaceState(history.state,'',url.pathname+url.search+url.hash);
}catch{}
if(lang==='en'&&!(typeof infraEnglishEditions==='object'&&infraEnglishEditions)){
applyInfraLanguage('en');
ensureEnglishEditionsLoaded(()=>{
if(getInfraLang()!=='en')return;
const art=document.querySelector('.doc-layout .article');
if(art)initChapterInterviewPitchCard(art,comfortAbort?.signal);
applyInfraLanguage('en');
});
return;
}
applyInfraLanguage(lang);
}
function ensureHeaderLangSwitch(){
if(typeof document.createElement!=='function')return;
const searchBtn=document.getElementById('search-open'),host=searchBtn?.parentElement||document.querySelector('.top-actions, header .topbar-inner, header');
if(!host)return;
let sw=document.querySelector('.infra-lang-switch');
if(!sw){
sw=document.createElement('div');sw.className='infra-lang-switch';sw.setAttribute('role','group');sw.setAttribute('aria-label','Language Switch / 语言切换');
sw.innerHTML='<button type="button" class="infra-lang-btn" data-set-lang="zh">中文</button><button type="button" class="infra-lang-btn" data-set-lang="en">EN</button>';
if(searchBtn)searchBtn.before(sw);else host.prepend(sw);
}
if(!sw.dataset.langBound){
sw.dataset.langBound='1';
sw.addEventListener('click',e=>{const btn=e.target.closest('[data-set-lang]');if(btn)setInfraLang(btn.dataset.setLang);});
}
const cur=getInfraLang();
sw.querySelectorAll('[data-set-lang]').forEach(b=>{const active=b.dataset.setLang===cur;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});
}
function rememberZhText(el){if(!el)return'';if(el.dataset.zhText===undefined)el.dataset.zhText=el.textContent||'';return el.dataset.zhText;}
function rememberZhHTML(el){if(!el)return'';if(el.dataset.zhHtml===undefined)el.dataset.zhHtml=el.innerHTML||'';return el.dataset.zhHtml;}
let infraPillarMetaEn=globalThis.__infraPillarMetaEn||{},buildEnglishMicroSim=()=>null,buildEnglishScenarioQuiz=()=>null,liveCalcEnSpecs,syncSidebarEnglish,_enUiApi=null;
function getEnUiApi(){
if(_enUiApi)return _enUiApi;
if(typeof globalThis.__infraBuildEnUi!=='function')return null;
_enUiApi=globalThis.__infraBuildEnUi(Object.assign(_baseShardEnv(),{
ensureHeaderLangSwitch,rememberZhText,rememberZhHTML,syncSixLayerContinuationLabel,
initSystemInteractive:typeof initSystemInteractive==='function'?initSystemInteractive:undefined,
sinusoidalPositionDemoHTML:typeof sinusoidalPositionDemoHTML==='function'?sinusoidalPositionDemoHTML:undefined,
initAttentionDemo:typeof initAttentionDemo==='function'?initAttentionDemo:undefined,
initScalingDemo:typeof initScalingDemo==='function'?initScalingDemo:undefined
}));
({infraPillarMetaEn,buildEnglishMicroSim,buildEnglishScenarioQuiz,liveCalcEnSpecs,syncSidebarEnglish}=_enUiApi);
return _enUiApi;
}
function ensureEnglishUiLoaded(cb){
const ready=getEnUiApi();
if(ready){cb?.(ready);return;}
_loadDeferredShard('enUi','/i18n-en-ui.js',_pm()?.enUiHash,()=>getEnUiApi())?.then(()=>{const api=getEnUiApi();if(api)cb?.(api);});
}
function applyInfraLanguage(lang){
if(typeof document.createElement!=='function')return;
const isEn=lang==='en';
document.documentElement.dataset.infraLang=lang;
document.documentElement.lang=isEn?'en':'zh-CN';
const api=getEnUiApi();
if(api){api.applyInfraLanguage(lang);return;}
if(!isEn){delete document.documentElement.dataset.enViewMode;ensureHeaderLangSwitch();syncSixLayerContinuationLabel('zh');return;}
ensureHeaderLangSwitch();syncSixLayerContinuationLabel('en');
ensureEnglishUiLoaded(loaded=>{if(getInfraLang()==='en')loaded.applyInfraLanguage('en');});
}
function initChapterInterviewPitchCard(article,signal){
if(article)ensureChapterCalculatorsLoaded(api=>{if(!signal?.aborted)api.initChapterInterviewPitchCard?.(article,signal);});
}
function ensureEnglishEditionsLoaded(cb){
if(typeof infraEnglishEditions==='object'&&infraEnglishEditions){cb?.();return;}
if(_isObj(globalThis.infraEnglishEditions)){try{infraEnglishEditions=globalThis.infraEnglishEditions;}catch{}cb?.();return;}
_loadDeferredShard('enEd','/i18n-en-editions.js',_pm()?.enHash,()=>{if(globalThis.infraEnglishEditions)try{infraEnglishEditions=globalThis.infraEnglishEditions;}catch{}return true;})?.then(()=>cb?.());
}
function syncSixLayerContinuationLabel(lang){
const seqLbl=document.querySelector('.reading-sequence-label');
if(!seqLbl)return;
const curId=canonicalChapterFromPath(documentPathname()),pId=curId?chapterToPillarMap.get(curId):null;
const pZh=pId?infraSixPillars.find(p=>p.id===pId):null,pEn=pId?infraPillarMetaEn[pId]:null;
if(pZh&&pEn)seqLbl.textContent=lang==='en'?'Continue in Full-Stack Layer · '+pEn.title:'按六层全栈主线连续精读 · '+pZh.code+' '+pZh.label;
}
function initBilingualEngine(article,signal){
if(typeof document.createElement!=='function')return;
ensureHeaderLangSwitch();
const curLang=getInfraLang();
syncSixLayerContinuationLabel(curLang);
if(curLang==='en'){
applyInfraLanguage('en');
ensureEnglishUiLoaded(()=>{
ensureEnglishEditionsLoaded(()=>{
if(signal?.aborted||getInfraLang()!=='en'){markInfraHydrated();return;}
if(article)initChapterInterviewPitchCard(article,signal);
applyInfraLanguage('en');
markInfraHydrated();
setTimeout(()=>{if(!signal?.aborted&&getInfraLang()==='en')applyInfraLanguage('en');},0);
});
});
}else{
if(article)initChapterInterviewPitchCard(article,signal);
applyInfraLanguage('zh');
markInfraHydrated();
}
}
function _checkBootGlossaryUrl(){
if(globalThis.__infraBootGlossaryChecked||typeof location!=='object')return;
const qs=location.search||'';
if(!/(?:^|[?&])(?:glossary|toolkit|notebook)=/.test(qs))return;
globalThis.__infraBootGlossaryChecked=true;
const sp=new URLSearchParams(qs),gq=sp.get('glossary'),tq=sp.get('toolkit'),nq=sp.get('notebook');
if(gq!==null)setTimeout(()=>openGlossaryDialog(gq),0);
else if(tq&&/^(?:ai|cloud|frontier|scale)$/.test(tq))setTimeout(()=>openInfraToolkitDialog(tq),0);
else if(nq!==null)setTimeout(()=>openStudyNotebookDialog(nq==='1'?'':nq),0);
}
function initReadingComfort(){
if(typeof document.createElement!=='function')return;
comfortAbort?.abort();
initSixPillarHeaderNav();syncSixPillarHeaderActive();initSearchGlossaryHook();initBackToTopButton();
const article=document.querySelector('.doc-layout .article'),root=document.documentElement;
if(getInfraLang()==='en'){ensureEnglishUiLoaded();if(article||documentPathname()==='/outline/')ensureEnglishEditionsLoaded();}
const preference=readStore('infraguide-reading',{large:false,focus:false});
root.classList.toggle('reading-large',!!article&&preference.large===true);
root.classList.toggle('reading-focus',!!article&&preference.focus===true);
if(!article){
root.classList.remove('reading-controls-ready');
const handled=initCollectionWorkbench();
if(!handled)initBilingualEngine(null);
initCodeBlockPolish(document.getElementById('app'));
_checkBootGlossaryUrl();
return;
}
const pendingChId=canonicalChapterFromPath(documentPathname());
const needPack=pendingChId&&!globalThis.__infraLoadedChapterPacks?.[pendingChId]&&!Array.isArray(typeof fullSectionRewrites==='object'&&fullSectionRewrites?.[pendingChId])&&!globalThis.__infraFailedChapterPacks?.[pendingChId];
const needCalcs=!_chapterCalcsApi&&!globalThis.__infraChapterCalcsFailed&&typeof globalThis.__infraBuildChapterCalculators!=='function';
const isModuleRoute=!pendingChId&&/^\/module\/[a-z0-9-]+\/?$/.test(String(documentPathname()||'').replace(/^\/infra-guide(?=\/)/,''));
const needWorkbench=isModuleRoute&&!_collectionWorkbenchApi&&!globalThis.__infraCollectionWorkbenchFailed;
if(needPack||needCalcs||needWorkbench){
root.classList.add('reading-controls-ready');
let pending=(needPack?1:0)+(needCalcs?1:0)+(needWorkbench?1:0);
const onReady=()=>{if(--pending===0)initReadingComfort();};
if(needPack)ensureChapterPackLoaded(pendingChId,onReady);
if(needCalcs)ensureChapterCalculatorsLoaded(null,onReady);
if(needWorkbench)ensureCollectionWorkbenchLoaded(onReady);
return;
}
collectionAbort?.abort();
comfortAbort=new AbortController();
const signal=comfortAbort.signal;
root.classList.add('reading-controls-ready');
const calcApi=getChapterCalculatorsApi();
if(calcApi?.mountArticleComfortSession)calcApi.mountArticleComfortSession({article,root,signal,initChapterCompass,initTrackEntryCockpit,initBilingualEngine});
else initBilingualEngine(article,signal);
_checkBootGlossaryUrl();
}

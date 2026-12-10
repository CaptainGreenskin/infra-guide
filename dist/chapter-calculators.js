'use strict';
globalThis.__infraBuildChapterCalculators=function(env={}){
const escapeHTML=env.escapeHTML||globalThis.escapeHTML;
const formatLectureInline=env.formatLectureInline||globalThis.formatLectureInline||(s=>escapeHTML(String(s??'')));
const hostedPath=env.hostedPath||globalThis.hostedPath||(p=>p);
const readStore=env.readStore||globalThis.readStore;
const writeStore=env.writeStore||globalThis.writeStore;
const _rawToast=env.toast||globalThis.toast,toast=typeof _rawToast==='function'?_rawToast:undefined;
const getInfraLang=env.getInfraLang||globalThis.getInfraLang;
const setInfraLang=env.setInfraLang||globalThis.setInfraLang;
const canonicalChapterFromPath=env.canonicalChapterFromPath||globalThis.canonicalChapterFromPath;
const documentPathname=env.documentPathname||globalThis.documentPathname;
const getInfraEnglishEditions=env.getInfraEnglishEditions||(()=>globalThis.infraEnglishEditions);
const getLiveCalcEnSpecs=env.getLiveCalcEnSpecs||(()=>undefined);
const getBuildEnglishMicroSim=env.getBuildEnglishMicroSim||(()=>()=>null);
const getBuildEnglishScenarioQuiz=env.getBuildEnglishScenarioQuiz||(()=>()=>null);
const chapterMicroSimMap=env.chapterMicroSimMap||globalThis.chapterMicroSimMap||{};
const microSimDefinitions=env.microSimDefinitions||globalThis.microSimDefinitions||{};
const deepMicroSimDefinitions=env.deepMicroSimDefinitions||globalThis.deepMicroSimDefinitions||{};
const chapterAnimatedScenes=env.chapterAnimatedScenes||globalThis.chapterAnimatedScenes||{};
const plainChapterGuides=env.plainChapterGuides||globalThis.plainChapterGuides;
const chapterDeepWalkthroughs=env.chapterDeepWalkthroughs||globalThis.chapterDeepWalkthroughs||{};
const chapterLecturePrimers=env.chapterLecturePrimers||globalThis.chapterLecturePrimers||{};
const chapterQuizzes=env.chapterQuizzes||globalThis.chapterQuizzes;
const openInfraToolkitDialog=env.openInfraToolkitDialog||globalThis.openInfraToolkitDialog;
const openGlossaryDialog=env.openGlossaryDialog||globalThis.openGlossaryDialog;
const ensureGlossaryDataLoaded=env.ensureGlossaryDataLoaded||globalThis.ensureGlossaryDataLoaded;
const getBeginnerGlossaryMap=env.getBeginnerGlossaryMap||(()=>new Map());
const getChapterEnBrief=env.getChapterEnBrief||globalThis.getChapterEnBrief||(()=>null);
const articleById=env.articleById||globalThis.articleById;
const chapterDirectoryTitle=env.chapterDirectoryTitle||globalThis.chapterDirectoryTitle;
const getArticles=env.getArticles||(()=>globalThis.articles);
const infraSixPillars=[
{id:'hardware',code:'01',short:'硬件体系',label:'硬件体系与智算互连',en:'ARCHITECTURE & FABRIC',entry:'/article/gpu-execution/',tagline:'CPU/Cache/NUMA · HBM/CXL · GPU/TPU/NPU · PCIe/NVMe · NVLink/RDMA 机房',groups:[{code:'H1',name:'计算芯片、多级缓存与 HBM/CXL 内存墙',ids:['cpu-cache-numa-cxl']},{code:'H2',name:'GPU/TPU/NPU 微架构与 Roofline 屋顶定律',ids:['gpu-execution','tpu-npu-accelerators','roofline-model']},{code:'H3',name:'PCIe 机内总线拓扑与 NVMe 闪存介质',ids:['pcie-nvme-media']},{code:'H4',name:'NVLink 超节点、CPO/OCS 硅光网与液冷机房',ids:['nvlink-rdma-fabric','cpo-ocs-liquid-power']}]},
{id:'systems',code:'02',short:'系统内核',label:'操作系统与网络内核',en:'OS KERNEL & NETWORKING',entry:'/article/linux-resource/',tagline:'进程调度 · 虚拟内存与 OOM · 并发锁 · TCP/epoll/io_uring · eBPF',groups:[{code:'S1',name:'进程调度、sched_ext、Cgroup 与大页内存 OOM',ids:['linux-resource','virtual-memory-oom','sched-ext-hugepages']},{code:'S2',name:'并发原语、锁竞争与线程池容量背压',ids:['concurrency-pools']},{code:'S3',name:'网络边界、TCP/epoll、io_uring 与 eBPF',ids:['vpc-network','network-diagnosis','tcp-event-loop','io-uring-ebpf']},{code:'S4',name:'分布式超时未知态、重试风暴与幂等原语',ids:['distributed-systems']}]},
{id:'data',code:'03',short:'数据·AI Data',label:'数据系统与 AI Data',en:'STORAGE, DB & AI DATA',entry:'/article/database-index-locks/',tagline:'存储/事务/共识检索 + PB 级语料去重 · 配比装箱 · 合成轨迹与数据飞轮',groups:[{code:'D1',name:'块、文件、对象存储与持久卷恢复',ids:['training-storage','storage-recovery','k8s-storage']},{code:'D2',name:'事务数据库、B+Tree/LSM 与存算分离内核',ids:['database-index-locks','mysql-recovery','mysql-replication','lsm-columnar-storage','serverless-wal-pageserver']},{code:'D3',name:'分布式共识、缓存一致性、MQ 与向量检索',ids:['control-plane-consensus','cache-consistency','message-delivery','vector-hybrid-search']},{code:'D4',name:'AI Data：PB 级语料清洗、去重与防污染',ids:['ai-data-curation-dedup']},{code:'D5',name:'AI Data：数据湖格式、配比退火与装箱喂数',ids:['ai-data-mixing-packing','data-pipeline']},{code:'D6',name:'AI Data：合成轨迹、多模态管线与数据飞轮',ids:['ai-synthetic-data','ai-multimodal-flywheel']}]},
{id:'cloud',code:'04',short:'云原生',label:'云原生与可靠性工程',en:'CLOUD-NATIVE & SRE',entry:'/track/cloud/',tagline:'虚拟化与微虚机 · Kubernetes 编排 · GitOps 交付 · SLO 与多活容灾',groups:[{code:'N1',name:'云计算架构、微虚拟机与容器运行时隔离',ids:['cloud-overview','cloud-compute','container-runtime','firecracker-microvm']},{code:'N2',name:'Kubernetes 控制面、Cilium eBPF 网格与混洗单元',ids:['kubernetes-basics','k8s-workloads','scheduling-resources','k8s-networking','cilium-ebpf-cell-architecture','config-secrets','k8s-autoscaling']},{code:'N3',name:'平台工程：Serverless、IaC、安全与容量',ids:['serverless-execution','delivery','terraform-state','gitops-reconciliation','iam-security','elasticity']},{code:'N4',name:'SRE 可观测性、故障时间线与容灾实战',ids:['slo','observability','incident','resilience','cloud-service-lab']}]},
{id:'ai',code:'05',short:'大模型系统',label:'大模型系统与训推强化',en:'AI & RL SYSTEMS',entry:'/track/ai/',tagline:'Transformer/MLA · FlashAttention 算子 · 万卡 3D 并行 · PD 推理与 GRPO',groups:[{code:'M1',name:'模型架构、注意力演进与自动微分账本',ids:['transformer-model','tokenization-embedding','attention-mechanics','transformer-block','position-encoding','autograd-training']},{code:'M2',name:'IO 感知注意力（FlashAttention）与算子剖析',ids:['flash-attention-io','operator-profiling']},{code:'M3',name:'万卡分布式预训练、3D 并行与容错自愈',ids:['gpu-cluster','distributed-training','gpu-memory','tensor-parallel-math','ddp-code','training-communication','multinode-lab','checkpoint-recovery','training-performance','megascale-goodput','training-lab']},{code:'M4',name:'AI 调度平台、MLA/跨机 KV 池与大模型推理网关',ids:['training-platform','gpu-scheduling','kubernetes-training','model-serving','quantization-serving','inference-performance','moe-routing','speculative-decoding','llm-gateway-routing','mla-dualpipe-kv-pool','ai-lifecycle']},{code:'M5',name:'强化学习与推理后训练系统（RL Systems）',ids:['rl-post-training','ppo-dpo-grpo','rl-rollout-engine','rl-verifier-sandbox']}]},
{id:'agent',code:'06',short:'智能体系统',label:'智能体系统与运行时',en:'AGENT SYSTEMS & HARNESS',entry:'/track/agent/',tagline:'无头主循环与门禁 · 双网关与沙箱 · 上下文压缩检索 · 工作流评测',groups:[{code:'G1',name:'运行时主循环、流式状态机与完工门禁',ids:['agent-runtime']},{code:'G2',name:'工具协议、双网关路由、零信任权限与沙箱',ids:['mcp-protocol','tool-gateway-discovery','agent-security','agent-sandbox']},{code:'G3',name:'上下文前缀缓存、成对压缩与混合检索',ids:['agent-memory','context-cache-compaction','agent-retrieval']},{code:'G4',name:'持久状态、多智能体工作流与多模态 GUI 级联',ids:['agent-recovery','durable-workflows','subagent-browser-harness','multimodal-computer-use-cascades']},{code:'G5',name:'全链路追踪、四元组评测与生产系统验收',ids:['agent-observability','agent-evaluation','kairo-practice','production-readiness']}]}
];
const resolveActivePillarId=env.resolveActivePillarId||globalThis.resolveActivePillarId||(()=>'cloud');
const chapterReadingMinutes=env.chapterReadingMinutes||globalThis.chapterReadingMinutes||{};
function readingResumeStore(){
const v=readStore('infraguide-reading-position',{});
return v&&typeof v==='object'&&!Array.isArray(v)?v:{};
}
function collectChapterStatus(){
const manual=readStore('cloudinfra-progress',{}),positions=readingResumeStore();
const done=new Set(),inProgress=new Map();
let latest=null;
if(manual&&typeof manual==='object')for(const[k,v]of Object.entries(manual))if(v)done.add(k);
const cutoff=Date.now()-60*864e5;
for(const[pathKey,entry]of Object.entries(positions)){
if(!entry||typeof entry!=='object'||Number(entry.at||0)<cutoff)continue;
const id=entry.chapter||(typeof canonicalChapterFromPath==='function'?canonicalChapterFromPath(pathKey):'');
if(!id)continue;
if(entry.done)done.add(id);
else if(entry.id&&entry.id!=='section-1'&&!done.has(id))inProgress.set(id,entry);
if(entry.id&&(!latest||Number(entry.at||0)>Number(latest.at||0)))latest={id,path:pathKey,section:entry.id,label:entry.label||'',at:entry.at,done:Boolean(entry.done)};
}
for(const id of done)inProgress.delete(id);
return{done,inProgress,latest};
}
function syncSidebarProgress(sidebar){
if(!sidebar||typeof sidebar.querySelectorAll!=='function')return;
const{done,inProgress}=collectChapterStatus();
const links=[...sidebar.querySelectorAll('details a[href*="/article/"]:not(.fp-bridge-chip)')];
const trackIds=new Set();
let readInTrack=0;
for(const a of links){
const id=new URL(a.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
if(!id)continue;
if(!a.closest('summary')){
trackIds.add(id);
a.classList.toggle('is-read-chapter',done.has(id));
a.classList.toggle('is-reading-chapter',!done.has(id)&&inProgress.has(id));
}
}
for(const id of trackIds)if(done.has(id))readInTrack++;
const progBox=sidebar.querySelector('.side-progress');
if(progBox&&trackIds.size>0){
const b=progBox.querySelector('b'),barSpan=progBox.querySelector('.progress-bar span');
if(b)b.textContent=readInTrack+' / '+trackIds.size;
if(barSpan)barSpan.style.width=Math.min(100,Math.round(readInTrack/trackIds.size*100))+'%';
}
}
const readingArticleURL=env.readingArticleURL||globalThis.readingArticleURL;
function hasPublishedChapter(id){
const arts=getArticles();
if(Array.isArray(arts))return arts.some(a=>a.id===id);
if(plainChapterGuides&&typeof plainChapterGuides==='object')return Boolean(plainChapterGuides[id]);
return Object.hasOwn(chapterReadingMinutes,id);
}
const ensureCollectionWorkbenchLoaded=env.ensureCollectionWorkbenchLoaded||globalThis.ensureCollectionWorkbenchLoaded;
const ensureEnglishUiLoaded=env.ensureEnglishUiLoaded||globalThis.ensureEnglishUiLoaded;
const getSyncSidebarEnglish=env.getSyncSidebarEnglish||(()=>undefined);
const getInfraPillarMetaEn=env.getInfraPillarMetaEn||(()=>globalThis.__infraPillarMetaEn||{});
const fullSectionRewrites=env.fullSectionRewrites||globalThis.fullSectionRewrites;
const conceptGenealogyCards=env.conceptGenealogyCards||globalThis.conceptGenealogyCards;
const plainDiagramGuides=env.plainDiagramGuides||globalThis.plainDiagramGuides;
function readBookmarks(){
const raw=readStore('infraguide-bookmarks',{}),set=new Set();
if(raw&&typeof raw==='object'&&!Array.isArray(raw))for(const[k,v]of Object.entries(raw))if(v)set.add(k);
return set;
}
function toggleBookmark(chId){
const raw=readStore('infraguide-bookmarks',{});
const store=(raw&&typeof raw==='object'&&!Array.isArray(raw))?raw:{};
const next=!store[chId];
if(next)store[chId]=Date.now();else delete store[chId];
writeStore('infraguide-bookmarks',store);
return next;
}
function readStudyNotes(){
const raw=readStore('infraguide-notes',{});
return(raw&&typeof raw==='object'&&!Array.isArray(raw))?raw:{};
}
function saveStudyNote(chId,text){
const store=readStudyNotes();
if(String(text||'').trim())store[chId]={text:String(text),at:Date.now()};
else delete store[chId];
writeStore('infraguide-notes',store);
}
function appendSnapshotToStudyNote(chId,md,btnEl,zhIdle,enIdle){
if(!chId||!md)return;
const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
const prev=readStudyNotes()[chId]?.text||'';
const nextTxt=prev.trim()?(prev.trim()+'\n'+md):md;
saveStudyNote(chId,nextTxt);
const noteInp=document.querySelector('[data-note-input]'),noteDrawer=document.querySelector('[data-note-drawer]'),noteBtn=document.querySelector('[data-chl-note]'),noteStat=document.querySelector('[data-note-status]');
if(noteInp)noteInp.value=nextTxt;
if(noteDrawer)noteDrawer.hidden=false;
if(noteBtn){
noteBtn.classList.add('has-note');
noteBtn.setAttribute('aria-expanded','true');
noteBtn.textContent=en?'📝 Notes Saved':'📝 已有笔记';
}
if(noteStat)noteStat.textContent=en?'✓ Auto-saved locally in this browser':'✓ 已自动保存到本浏览器';
if(btnEl){
btnEl.textContent=en?'✓ Saved':'✓ 已记入';
setTimeout(()=>{if(btnEl.isConnected)btnEl.textContent=(typeof getInfraLang==='function'&&getInfraLang()==='en')?enIdle:zhIdle;},1400);
}
toast?.(en?'Appended live engineering snapshot to chapter study notes':'已将当前实测快照记入本章随手笔记');
}
const exportStudyMarkdown=env.exportStudyMarkdown||globalThis.exportStudyMarkdown||(()=>{});
const openStudyNotebookDialog=env.openStudyNotebookDialog||globalThis.openStudyNotebookDialog||(()=>{});
function revealAndScrollToTarget(targetEl,href){
if(!targetEl)return false;
for(let p=targetEl;p&&p!==document.body;p=p.parentElement){if(p.tagName==='DETAILS')p.open=true;}
if(targetEl.tagName==='DETAILS')targetEl.open=true;
const innerDet=targetEl.querySelector?.(':scope > details');
if(innerDet)innerDet.open=true;
if(href)history.pushState(null,'',href.startsWith('#')?(location.pathname+location.search+href):href);
requestAnimationFrame(()=>{
const top=window.scrollY+targetEl.getBoundingClientRect().top-78;
window.scrollTo({top:Math.max(0,top),behavior:'smooth'});
});
return true;
}
function ensureToolbarLeftGroup(toolbar){
let left=toolbar.querySelector('.reading-tools-left');
if(!left){
left=document.createElement('div');
left.className='reading-tools-left';
const contents=toolbar.querySelector('[data-reader-contents]');
toolbar.prepend(left);
if(contents)left.appendChild(contents);
}
return left;
}
const getLearningProfiles=env.getLearningProfiles||(()=>globalThis.learningProfiles||{});
const readerInternalHref=env.readerInternalHref||globalThis.readerInternalHref||(p=>p);
const learningGoalEvidenceReturn=env.learningGoalEvidenceReturn||globalThis.learningGoalEvidenceReturn||(()=>null);
const openReaderShortcutsDialog=env.openReaderShortcutsDialog||globalThis.openReaderShortcutsDialog||(()=>{});
const applyInfraLanguage=env.applyInfraLanguage||globalThis.applyInfraLanguage||(()=>{});
const codeHighlightRegex=/(\/\*[\s\S]*?\*\/)|(^|[ \t])((?:#|\/\/|-- )[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t-]*)([A-Za-z_][\w.-]*)(?=[ \t]*:(?:[ \t\n]|$))|(^|[ \t])(--[a-zA-Z0-9][\w-]*)|\b(def|class|return|import|from|as|for|while|if|elif|else|with|try|except|finally|raise|async|await|yield|pass|break|continue|lambda|in|not|and|or|is|True|False|None|const|let|var|function|export|default|new|typeof|SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|BEGIN|COMMIT|ROLLBACK|CREATE|TABLE|INDEX|ON|JOIN|LEFT|INNER|ORDER|GROUP|BY|LIMIT|AND|OR|NOT|NULL|EXPLAIN|apiVersion|kind|metadata|spec|status)\b|\b(\d+(?:\.\d+)?(?:e[+-]?\d+)?(?:Gi|Mi|Ki|GB|MB|KB|TB|ms|us|ns)?)\b/gm;
function highlightCodeHTML(raw){
codeHighlightRegex.lastIndex=0;
let out='',last=0,m;
while((m=codeHighlightRegex.exec(raw))!==null){
if(m.index>last)out+=escapeHTML(raw.slice(last,m.index));
if(m[1]!==undefined)out+='<span class="tok-cmt">'+escapeHTML(m[1])+'</span>';
else if(m[3]!==undefined)out+=escapeHTML(m[2])+'<span class="tok-cmt">'+escapeHTML(m[3])+'</span>';
else if(m[4]!==undefined)out+='<span class="tok-str">'+escapeHTML(m[4])+'</span>';
else if(m[6]!==undefined)out+=escapeHTML(m[5])+'<span class="tok-key">'+escapeHTML(m[6])+'</span>';
else if(m[8]!==undefined)out+=escapeHTML(m[7])+'<span class="tok-key">'+escapeHTML(m[8])+'</span>';
else if(m[9]!==undefined)out+='<span class="tok-kw">'+escapeHTML(m[9])+'</span>';
else if(m[10]!==undefined)out+='<span class="tok-num">'+escapeHTML(m[10])+'</span>';
else out+=escapeHTML(m[0]);
last=m.index+m[0].length;
}
if(last<raw.length)out+=escapeHTML(raw.slice(last));
return out;
}
function initCodeBlockPolish(scope){
if(!scope||typeof scope.querySelectorAll!=='function')return;
const isEnNow=typeof getInfraLang==='function'&&getInfraLang()==='en';
const chForCode=typeof canonicalChapterFromPath==='function'&&typeof documentPathname==='function'?canonicalChapterFromPath(documentPathname()):'';
for(const pre of scope.querySelectorAll('.code-block pre')){
const cb=pre.closest('.code-block');
const head=cb?.querySelector(':scope > .code-head, :scope > .code-toolbar');
if(cb&&head&&typeof document.createElement==='function'){
if(!cb.querySelector('[data-copy-code]')){
const cpBtn=document.createElement('button');
cpBtn.type='button';
cpBtn.dataset.copyCode='';
cpBtn.dataset.zhText='复制代码';
cpBtn.textContent=isEnNow?'Copy':'复制代码';
head.appendChild(cpBtn);
}
if(chForCode&&!cb.querySelector('[data-note-code]')){
const nBtn=document.createElement('button');
nBtn.type='button';
nBtn.dataset.noteCode='';
nBtn.dataset.zhText='📝 记入笔记';
nBtn.textContent=isEnNow?'📝 Save Snippet':'📝 记入笔记';
const cp=head.querySelector('[data-copy-code]');
if(cp?.before)cp.before(nBtn);else head.appendChild(nBtn);
}
}
if(pre.dataset.codePolished==='1')continue;
const codeEl=pre.querySelector('code');
if(!codeEl||typeof codeEl.before!=='function')continue;
const raw=codeEl.textContent||'';
pre.dataset.codePolished='1';
codeEl.innerHTML=highlightCodeHTML(raw);
const lines=raw.replace(/\n$/,'').split('\n').length;
if(lines>=2){
const gutter=document.createElement('span');
gutter.className='code-ln';
gutter.setAttribute('aria-hidden','true');
let nums='';
for(let i=1;i<=lines;i++)nums+=(i>1?'\n':'')+i;
gutter.textContent=nums;
pre.classList.add('has-line-numbers');
codeEl.before(gutter);
}
}
if(chForCode&&!scope.dataset?.noteCodeBound&&typeof scope.addEventListener==='function'){
if(scope.dataset)scope.dataset.noteCodeBound='1';
scope.addEventListener('click',e=>{
const nBtn=e.target.closest?.('[data-note-code]');
if(!nBtn)return;
const curCh=typeof canonicalChapterFromPath==='function'&&typeof documentPathname==='function'?canonicalChapterFromPath(documentPathname()):'';
if(!curCh)return;
const cbEl=nBtn.closest('.code-block');
const rawCode=(cbEl?.querySelector('pre code')?.textContent||cbEl?.querySelector('pre')?.textContent||'').trim();
if(!rawCode)return;
const headLbl=(cbEl?.querySelector(':scope > .code-head > span, :scope > .code-toolbar > span')?.textContent||'Code Snippet').trim().replace(/\s+/g,' ');
const linesArr=rawCode.split('\n');
const excerpt=linesArr.length>14?(linesArr.slice(0,14).join('\n')+'\n// ...'):rawCode;
appendSnapshotToStudyNote(curCh,'> [Code Snippet · '+headLbl+']\n```\n'+excerpt+'\n```',nBtn,'📝 记入笔记','📝 Save Snippet');
});
}
}
const cleanPillarChapterTitles={
'kairo-practice':'生产级智能体端到端综合验收','agent-runtime':'智能体执行主循环与完工门禁','mcp-protocol':'MCP 协议与双网关工具路由','agent-security':'零信任身份边界与权限门禁','agent-sandbox':'代码与工具安全执行沙箱','agent-memory':'上下文缓存、压缩与长期记忆','agent-retrieval':'混合检索、前置 ACL 与出处校验','agent-recovery':'副作用回执、幂等与断线续传','durable-workflows':'持久工作流、代际锁与子代理编排','agent-observability':'因果追踪、Steering 与成本归因','agent-evaluation':'四元组消融评测与稳健度门禁','gpu-execution':'GPU 微架构、线程束与存储金字塔','roofline-model':'Roofline 算术强度与硬件瓶颈定律','data-pipeline':'分布式数据分片、预取流水与组批'
};
const crossPillarBridges={
'gpu-execution':['ai','flash-attention-io','05 FlashAttention 片上分块'],'roofline-model':['ai','model-serving','05 Prefill 算力墙与 Decode 带宽墙'],'virtual-memory-oom':['ai','gpu-memory','05 大模型 16Ψ 显存账本'],'tcp-event-loop':['ai','training-communication','05 NCCL 跨机集合通信'],'distributed-systems':['agent','agent-recovery','06 智能体副作用幂等恢复'],'database-index-locks':['agent','agent-retrieval','06 混合检索与新鲜度锁'],'control-plane-consensus':['cloud','kubernetes-basics','04 K8s 控制面调谐闭环'],'message-delivery':['agent','durable-workflows','06 持久工作流事件重放'],'data-pipeline':['ai','distributed-training','05 分布式预训练主循环'],'container-runtime':['agent','agent-sandbox','06 智能体安全沙箱底座'],'scheduling-resources':['ai','gpu-scheduling','05 GPU 拓扑感知队列调度'],'k8s-networking':['systems','vpc-network','02 VPC 路由与网络返回路径'],'flash-attention-io':['hardware','gpu-execution','01 GPU SRAM/HBM 物理层次'],'operator-profiling':['hardware','roofline-model','01 Roofline 物理屋顶模型'],'gpu-cluster':['data','data-pipeline','03 AI Data 数据分片与预取'],'training-communication':['systems','tcp-event-loop','02 内核网络与连接传输栈'],'kubernetes-training':['cloud','k8s-workloads','04 K8s 工作负载编排底座'],'model-serving':['agent','mcp-protocol','06 双网关保前缀 KV 缓存'],'rl-verifier-sandbox':['agent','agent-sandbox','06 隔离沙箱与迟到句柄回收'],'mcp-protocol':['ai','model-serving','05 Prefix KV 缓存物理底座'],'agent-sandbox':['cloud','container-runtime','04 Cgroup 与容器隔离底座'],'agent-retrieval':['data','database-index-locks','03 索引结构与并发一致性'],'agent-recovery':['systems','distributed-systems','02 超时未知态与幂等原语'],'durable-workflows':['data','message-delivery','03 事务发件箱与可见性续租'],'production-readiness':['cloud','resilience','04 多活容灾与 RPO/RTO']
};
function initSixPillarSidebar(sidebar,signal){
if(!sidebar||!infraSixPillars.length)return;
const byId=new Map();
const arts=getArticles?.();
if(Array.isArray(arts)){
for(const a of arts)byId.set(a.id,{id:a.id,number:a.number,title:a.title});
}else{
for(const aEl of document.querySelectorAll('.sidebar a[href*="/article/"]')){
const cid=new URL(aEl.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
if(cid&&!byId.has(cid)){
const txt=(aEl.textContent||'').trim();
const num=txt.match(/^([A-Z]\d*(?:\.\d+)?)\s+/)?.[1]||'';
byId.set(cid,{id:cid,number:num,title:aEl.getAttribute('title')||txt});
}
}
if(typeof plainChapterGuides==='object'&&plainChapterGuides){
for(const[cid,g]of Object.entries(plainChapterGuides)){
if(!byId.has(cid))byId.set(cid,{id:cid,number:'',title:g.subtitle||cid});
}
}
}
if(!byId.size)return;
const curChapter=canonicalChapterFromPath(documentPathname())||
sidebar.querySelector('[aria-current="page"]')?.getAttribute('href')?.match(/\/article\/([a-z0-9-]+)\/?/)?.[1]||null;
let selectedPillar=resolveActivePillarId(curChapter);
let searchQuery='',kbdHitIdx=-1;
const collapsedStoreKey='infraguide-sidebar-collapsed-v2';
let collapsedSet=new Set(readStore(collapsedStoreKey,[]));
const addLangEn=(h,en)=>{
if(!en||!h||h.includes('lang=en'))return h;
const[b,f]=h.split('#');
return b+(b.includes('?')?'&':'?')+'lang=en'+(f?'#'+f:'');
};
function pillarResolvedGroups(pillar){
return pillar.groups.map(g=>({code:g.code,name:g.name,chapters:g.ids.map(id=>byId.get(id)).filter(Boolean)})).filter(g=>g.chapters.length>0);
}
function renderChapterItem(a,isEn=false){
const isCurrent=a.id===curChapter;
const eb=isEn?getChapterEnBrief(a.id):null;
const zhTitle=cleanPillarChapterTitles[a.id]||(typeof chapterDirectoryTitle==='function'&&Array.isArray(arts)?chapterDirectoryTitle(a):(a.title||'').split(/[：:]/)[0]);
const dispTitle=isEn?(eb?.dirTitleEn||eb?.titleEn||zhTitle):zhTitle;
const tipTitle=isEn?(eb?.titleEn||dispTitle):a.title;
const hasDeep=hasPublishedChapter(a.id);
const bridge=crossPillarBridges[a.id];
const bridgeTarget=bridge&&byId.has(bridge[1])?bridge:null;
const rawHref=typeof readingArticleURL==='function'?readingArticleURL(a.id):hostedPath('/article/'+a.id+'/');
const href=addLangEn(rawHref,isEn);
const rawBHref=bridgeTarget?(typeof readingArticleURL==='function'?readingArticleURL(bridgeTarget[1]):hostedPath('/article/'+bridgeTarget[1]+'/')):'';
const bHref=addLangEn(rawBHref,isEn);
let bLabel=bridgeTarget?bridgeTarget[2]:'';
if(isEn&&bridgeTarget){
const bCode=(bridgeTarget[2].match(/^\d{2}/)||[''])[0];
const tBrief=getChapterEnBrief(bridgeTarget[1]);
bLabel=(bCode?bCode+' ':'')+(tBrief?.dirTitleEn||bridgeTarget[1]);
}
return'<div class="fp-side-item'+(isCurrent?' is-current':'')+'">'+
'<a href="'+escapeHTML(href)+'" title="'+escapeHTML(tipTitle)+'"'+(isCurrent?' class="current" aria-current="page"':'')+'>'+
(a.number?'<span class="fp-ch-num">'+escapeHTML(a.number)+'</span>':'')+
'<span class="fp-ch-lbl">'+escapeHTML(dispTitle)+(hasDeep?'<em class="fp-deep-dot" title="'+(isEn?'Dual-Layer Interactive Sandbox':'含双层深水区交互沙盘')+'">⚡</em>':'')+'</span>'+
'</a>'+
(bridgeTarget?'<a class="fp-bridge-chip" href="'+escapeHTML(bHref)+'" title="'+(isEn?'Cross-layer mechanism jump':'跨层系统底座联动跳读')+'">↔ '+escapeHTML(bLabel)+'</a>':'')+
'</div>';
}
function syncKbdHit(){
const links=[...sidebar.querySelectorAll('[data-fp-body] .fp-side-item > a:first-child')];
links.forEach((a,i)=>{
const on=i===kbdHitIdx;
a.classList.toggle('is-kbd-hit',on);
a.style.outline=on?'2px solid var(--accent, #2563eb)':'';
if(on)a.scrollIntoView({block:'nearest'});
});
}
function renderBody(){
const q=searchQuery.trim().toLowerCase();
const isEn=typeof getInfraLang==='function'&&getInfraLang()==='en';
const{done}=collectChapterStatus();
const bodyEl=sidebar.querySelector('[data-fp-body]');
const headMeta=sidebar.querySelector('[data-fp-meta]');
const progEl=sidebar.querySelector('.side-progress');
sidebar.querySelectorAll('[data-fp-tab]').forEach(btn=>{
const on=!q&&btn.dataset.fpTab===selectedPillar;
btn.classList.toggle('is-active',on);
btn.setAttribute('aria-selected',String(on));
btn.tabIndex=(btn.dataset.fpTab===selectedPillar)?0:-1;
});
if(q){
let totalHits=0;
const pMetaEn=getInfraPillarMetaEn?.()||{};
const blocks=infraSixPillars.map(p=>{
const hits=pillarResolvedGroups(p).flatMap(g=>g.chapters).filter(a=>{
const eb=getChapterEnBrief(a.id);
const sub=plainChapterGuides?.[a.id]?.subtitle||globalThis.__infraChapterSubtitles?.[a.id]?.subtitle||'';
const t=(cleanPillarChapterTitles[a.id]||a.title||'')+' '+(a.number||'')+' '+sub+' '+(eb?(eb.titleEn||'')+' '+(eb.dirTitleEn||'')+' '+(eb.subtitleEn||''):'');
return t.toLowerCase().includes(q);
});
if(!hits.length)return'';
totalHits+=hits.length;
const pTitle=isEn?(pMetaEn[p.id]?.title||p.en||p.label):p.label;
return'<details class="fp-group" open data-directory-module="'+p.id+'"><summary><span class="fp-gcode">'+escapeHTML(p.code)+'</span><span class="fp-gname">'+escapeHTML(pTitle)+'</span><b class="fp-gcount">'+hits.length+'</b></summary><div class="side-links">'+hits.map(a=>renderChapterItem(a,isEn)).join('')+'</div></details>';
}).join('');
if(headMeta)headMeta.innerHTML=isEn
?('<div><strong>🔍 Cross-Layer Search Results</strong><small>Matched '+totalHits+' chapter'+(totalHits===1?'':'s')+' — click or press Enter</small></div>')
:('<div><strong>🔍 跨六大系统层检索结果</strong><small>共匹配 '+totalHits+' 章，点击直接跳转</small></div>');
if(bodyEl)bodyEl.innerHTML=blocks||(isEn
?'<p class="fp-empty">No matching chapters — try "GPU", "KV Cache", "AI Data", "Raft", "GRPO", or "Sandbox".</p>'
:'<p class="fp-empty">未找到匹配章节，试试搜“GPU”、“AI Data”、“KV”、“Raft”或“沙箱”</p>');
syncSidebarProgress(sidebar);
if(kbdHitIdx>=0)syncKbdHit();
return;
}
const pillar=infraSixPillars.find(p=>p.id===selectedPillar)||infraSixPillars[0];
const groups=pillarResolvedGroups(pillar);
const allChapters=groups.flatMap(g=>g.chapters);
const readCount=allChapters.filter(a=>done.has(a.id)).length;
if(headMeta){
headMeta.innerHTML='<div><strong>'+escapeHTML(pillar.code+' · '+pillar.label)+'</strong><small>'+escapeHTML(pillar.tagline)+'</small></div><button type="button" class="fp-fold-btn" data-fp-toggle-all>'+(groups.length>1&&groups.every(g=>collapsedSet.has(pillar.id+':'+g.code)&&!g.chapters.some(a=>a.id===curChapter))?'展开':'收起')+'</button>';
}
if(bodyEl){
bodyEl.innerHTML=groups.map(g=>{
const gKey=pillar.id+':'+g.code;
const hasActive=g.chapters.some(a=>a.id===curChapter);
const isOpen=hasActive||!collapsedSet.has(gKey);
const gDone=g.chapters.filter(a=>done.has(a.id)).length;
return'<details class="fp-group" data-fp-gkey="'+escapeHTML(gKey)+'" data-directory-module="'+escapeHTML(g.code.toLowerCase())+'"'+(isOpen?' open':'')+'>'+
'<summary><span class="fp-gcode">'+escapeHTML(g.code)+'</span><span class="fp-gname">'+escapeHTML(g.name)+'</span><b class="fp-gcount">'+(gDone>0?gDone+'/':'')+g.chapters.length+'</b></summary>'+
'<div class="side-links">'+g.chapters.map(a=>renderChapterItem(a,false)).join('')+'</div></details>';
}).join('');
}
if(progEl){
const b=progEl.querySelector('b'),bar=progEl.querySelector('.progress-bar span'),lbl=progEl.querySelector('[data-fp-prog-label]');
if(lbl)lbl.textContent='本领域阅读进度（'+pillar.short+'）';
if(b)b.textContent=readCount+' / '+allChapters.length;
if(bar)bar.style.width=(allChapters.length?Math.round(readCount/allChapters.length*100):0)+'%';
}
syncSidebarProgress(sidebar);
const syncEn=getSyncSidebarEnglish?.();
if(typeof syncEn==='function'&&isEn)syncEn(sidebar,true);
}
const pillarCounts=Object.fromEntries(infraSixPillars.map(p=>[p.id,pillarResolvedGroups(p).reduce((s,g)=>s+g.chapters.length,0)]));
sidebar.classList.add('fp-sidebar-upgraded');
sidebar._rerenderSidebar=renderBody;
sidebar.innerHTML=
'<div class="fp-top-links"><a class="side-home" href="'+escapeHTML(hostedPath('/outline/'))+'">← 六层全栈系统大纲</a><a class="side-home" href="'+escapeHTML(hostedPath('/roadmap/'))+'">岗位路线 →</a></div>'+
'<div class="fp-pillar-tabs" role="tablist" aria-label="切换六大计算机与智能系统领域">'+
infraSixPillars.map(p=>'<button type="button" role="tab" tabindex="'+(p.id===selectedPillar?'0':'-1')+'" class="fp-ptab" data-fp-tab="'+p.id+'" aria-selected="'+(p.id===selectedPillar)+'"><span>'+escapeHTML(p.code)+'</span><strong>'+escapeHTML(p.short)+'</strong><em>'+pillarCounts[p.id]+'</em></button>').join('')+
'</div>'+
'<div class="fp-search-wrap"><input type="search" class="fp-search-input" placeholder="🔍 搜本层或全栈章节（如 GPU / AI Data / 沙箱）…" aria-label="检索左侧章节目录"></div>'+
'<div class="fp-pillar-meta" data-fp-meta></div>'+
'<div class="fp-groups-body" data-fp-body></div>'+
'<div class="side-progress"><div><span data-fp-prog-label>本领域阅读进度</span><b>0 / 0</b></div><div class="progress-bar"><span style="width:0%"></span></div><span>六层体系秒切 · 上下游底座联动</span></div>';
renderBody();
sidebar.querySelector('.fp-pillar-tabs')?.addEventListener('keydown',e=>{
const tabs=[...sidebar.querySelectorAll('[data-fp-tab]')];
if(!tabs.length)return;
const curIdx=Math.max(0,tabs.findIndex(b=>b.dataset.fpTab===selectedPillar));
let next=-1;
if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(curIdx+1)%tabs.length;
else if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(curIdx-1+tabs.length)%tabs.length;
else if(e.key==='Home')next=0;
else if(e.key==='End')next=tabs.length-1;
if(next>=0){
e.preventDefault();
selectedPillar=tabs[next].dataset.fpTab;
searchQuery='';kbdHitIdx=-1;
const inp=sidebar.querySelector('.fp-search-input');
if(inp)inp.value='';
renderBody();
sidebar.querySelector('[data-fp-tab="'+selectedPillar+'"]')?.focus({preventScroll:true});
}
},{signal});
sidebar.addEventListener('click',e=>{
const tab=e.target.closest('[data-fp-tab]');
if(tab){
selectedPillar=tab.dataset.fpTab;
searchQuery='';kbdHitIdx=-1;
const inp=sidebar.querySelector('.fp-search-input');
if(inp)inp.value='';
renderBody();
return;
}
const foldBtn=e.target.closest('[data-fp-toggle-all]');
if(foldBtn){
const pillar=infraSixPillars.find(p=>p.id===selectedPillar)||infraSixPillars[0];
const groups=pillarResolvedGroups(pillar);
const allCollapsed=groups.every(g=>collapsedSet.has(pillar.id+':'+g.code)&&!g.chapters.some(a=>a.id===curChapter));
for(const g of groups){
const k=pillar.id+':'+g.code;
if(allCollapsed)collapsedSet.delete(k);
else if(!g.chapters.some(a=>a.id===curChapter))collapsedSet.add(k);
}
writeStore(collapsedStoreKey,[...collapsedSet]);
renderBody();
}
},{signal});
sidebar.addEventListener('toggle',e=>{
const det=e.target;
if(det?.tagName==='DETAILS'&&det.dataset.fpGkey&&!searchQuery){
if(det.open)collapsedSet.delete(det.dataset.fpGkey);
else collapsedSet.add(det.dataset.fpGkey);
writeStore(collapsedStoreKey,[...collapsedSet]);
}
},true);
const searchInp=sidebar.querySelector('.fp-search-input');
let _subsHydrated=false;
const ensureSidebarSearchCatalog=()=>{
if(!_subsHydrated&&!globalThis.__infraChapterSubtitles){
_subsHydrated=true;
ensureCollectionWorkbenchLoaded?.(()=>{if(searchQuery.trim())renderBody();});
}
if(typeof getInfraLang==='function'&&getInfraLang()==='en'&&!globalThis.__infraEnChapterBriefs){
ensureEnglishUiLoaded?.(()=>{if(searchQuery.trim())renderBody();});
}
};
searchInp?.addEventListener('focus',ensureSidebarSearchCatalog,{signal});
searchInp?.addEventListener('input',()=>{
ensureSidebarSearchCatalog();
searchQuery=searchInp.value||'';
kbdHitIdx=-1;
renderBody();
},{signal});
searchInp?.addEventListener('keydown',e=>{
if(!searchQuery.trim())return;
const links=[...sidebar.querySelectorAll('[data-fp-body] .fp-side-item > a:first-child')];
if(e.key==='Escape'){
e.preventDefault();
searchInp.value='';searchQuery='';kbdHitIdx=-1;renderBody();
return;
}
if(!links.length)return;
if(e.key==='ArrowDown'||e.key==='ArrowUp'){
e.preventDefault();
kbdHitIdx=kbdHitIdx<0?(e.key==='ArrowDown'?0:links.length-1):(kbdHitIdx+(e.key==='ArrowDown'?1:-1)+links.length)%links.length;
syncKbdHit();
}else if(e.key==='Enter'){
e.preventDefault();
links[Math.max(0,kbdHitIdx)]?.click();
}
},{signal});
document.addEventListener('click',e=>{
if(e.target.closest('[data-read]')){
requestAnimationFrame(()=>{
const fresh=document.querySelector('.sidebar');
if(fresh&&!fresh.classList.contains('fp-sidebar-upgraded'))initSixPillarSidebar(fresh,signal);
});
}
},{signal});
}
const inlineGlossaryTerms=["Context Parallelism","Shuffle Sharding","Chunked Prefill","FlashAttention","PagedAttention","RadixAttention","Ring Attention","NetworkPolicy","ReduceScatter","torch.compile","Computer Use","Service Mesh","Set-of-Mark","StatefulSet","Transformer","allocatable","CUDA Graph","Deployment","Hypervisor","InfiniBand","Kubernetes","Pageserver","ReplicaSet","Safekeeper","AllGather","AllReduce","Attention","ConfigMap","DaemonSet","Embedding","LayerNorm","ReadIndex","namespace","sched_ext","tokenizer","DualPipe","KV Cache","LSM-Tree","Roofline","Subagent","io_uring","多阶段上下文压缩","子智能体权限衰减","HugeTLB","MinHash","Overlay","Prefill","RMSNorm","Rollout","Service","Softmax","fencing","工作区信任门禁","工具可见性投影","延迟工具双网关","Cilium","Decode","GitOps","Maglev","NVLink","RoCEv2","Secret","SwiGLU","Triton","binlog","cgroup","outbox","scaler","schema","virtio","会话状态迁移","前缀亲和路由","原话证据提取","唯一锚点补丁","审批哈希绑定","宿主旁路事实","快照游标重连","成对调用裁剪","无损偏置均衡","溢出落盘检视","滚动滑窗脱敏","统一无头内核","读写调用栅栏","跨域授权隔离","迟到句柄回收","陈旧证据失效","Agent","ELSFP","HBM3e","IOMMU","Kafka","POSIX","QLoRA","VXLAN","epoll","inbox","logit","trace","分块预填充","布隆过滤器","流水线并行","BF16","BM25","CIDR","CUDA","FP16","FP32","FSDP","FaaS","GRPO","Gloo","HNSW","INT4","INT8","IOPS","IaaS","LoRA","MVCC","NCCL","NUMA","OIDC","PCIe","PD分离","PaaS","RBAC","RLHF","RLVR","RoCE","RoPE","TPOT","TTFT","ZeRO","eBPF","etcd","nDCG","rank","redo","span","undo","vCPU","warp","主从复制","乘积量化","位置编码","列式存储","前缀亲和","双元网关","反向传播","奖励模型","完成门禁","序列装箱","张量并行","强化学习","微虚拟机","成对压缩","投机解码","拒绝采样","数据并行","数据飞轮","有效算力","梯度累积","约束解码","脉动阵列","负载均衡","ACL","CNI","CPO","CPU","CRI","CSI","CXL","DCP","DDP","DNS","DPO","ECN","EPT","FFN","GAE","GPU","GQA","HBM","HPA","IaC","JWT","KVM","MCP","MLA","MTU","MoE","NAT","OCS","OOM","PFC","PPO","PVC","Pod","RAG","RPO","RRF","RTO","SLA","SLI","SLO","SMT","SRE","SSE","TCP","TLB","TLS","TTL","UDP","VPC","ViT","WAL","p99","亲和性","伪共享","全归约","写放大","吞吐量","尾延迟","工作流","控制面","数据面","智能体","检查点","注意力","状态锁","缓存行","虚拟机","预填充","PP","PV","SM","TP","事务","容器","带宽","幂等","显存","梯度","止血","死锁","污点","沙箱","熔断","租约","索引","线程","缓存","背压","胖树","词元","词表","调谐","进程","限流"];
const inlineGlossaryRegex=new RegExp(inlineGlossaryTerms.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
let activeGlossaryPopover=null,activeGlossaryAnchor=null;
function closeGlossaryPopover(restoreFocus=false){
if(activeGlossaryPopover){
const prev=activeGlossaryAnchor;
activeGlossaryPopover.remove();activeGlossaryPopover=null;activeGlossaryAnchor=null;
if(prev?.isConnected){
prev.setAttribute('aria-expanded','false');
if(restoreFocus)prev.focus({preventScroll:true});
}
}
}
globalThis.__infraCloseGlossaryPopover=closeGlossaryPopover;
function positionGlossaryPopover(){
if(!activeGlossaryPopover||!activeGlossaryAnchor||!activeGlossaryAnchor.isConnected)return closeGlossaryPopover();
const rect=activeGlossaryAnchor.getBoundingClientRect();
if(rect.bottom<-20||rect.top>window.innerHeight+20)return closeGlossaryPopover();
const pRect=activeGlossaryPopover.getBoundingClientRect();
const left=Math.min(window.innerWidth-pRect.width-12,Math.max(12,rect.left+(rect.width-pRect.width)/2));
const below=rect.bottom+8+pRect.height<=window.innerHeight-8;
const top=below?rect.bottom+8:Math.max(12,rect.top-pRect.height-8);
activeGlossaryPopover.style.left=Math.round(left)+'px';
activeGlossaryPopover.style.top=Math.round(top)+'px';
}
function showGlossaryPopover(anchorEl,entry){
closeGlossaryPopover();
const enPop=Boolean(entry.isEn)||(typeof getInfraLang==='function'&&getInfraLang()==='en');
let modalSeed=entry.term,noteTerm=entry.term,noteDef=entry.def||'';
const pop=document.createElement('div');
pop.className='glossary-popover';
pop.setAttribute('role','dialog');
if(enPop){
const brief=getChapterEnBrief(entry.ch);
const meta=typeof articleById==='function'?articleById(entry.ch):null;
const chLblEn=(meta?.number?meta.number+' ':'')+(brief?.dirTitleEn||brief?.titleEn||entry.ch);
const enCats=['Systems & Compute','Cloud Network & Storage','Containers & K8s','Delivery & SRE','Models & Attention','GPU & Distributed Training','LLM Serving','Agents & Workflows'];
let dispTerm=entry.term,dispDef=entry.def||'',dispCat=(typeof entry.cat==='number'?enCats[entry.cat]:entry.category)||'Systems';
if(/[\u4e00-\u9fff]/.test(dispCat))dispCat='Systems';
if(/[\u4e00-\u9fff]/.test(dispDef)){
const needle=String(entry.term||'').trim().toLowerCase();
let hit=null;
const eds=getInfraEnglishEditions?.();
if(eds&&typeof eds==='object'){
const order=[entry.ch,...Object.keys(eds).filter(k=>k!==entry.ch)];
for(const cid of order){
const terms=eds[cid]?.termsEn;
if(!Array.isArray(terms))continue;
const found=terms.find(([zhT,enT])=>{
const zl=String(zhT||'').trim().toLowerCase(),el=String(enT||'').trim().toLowerCase();
return zl===needle||el===needle||el.includes('('+needle+')')||el.split(/\s*\(/)[0].trim()===needle;
});
if(found){hit=found;break;}
}
}
if(!hit&&Array.isArray(globalThis.__infraFrontierExtraEn)){
const fx=globalThis.__infraFrontierExtraEn.find(([enT,zhT])=>{
const el=String(enT||'').trim().toLowerCase(),zl=String(zhT||'').trim().toLowerCase();
return zl===needle||el===needle||el.includes('('+needle+')')||el.split(/\s*\(/)[0].trim()===needle;
});
if(fx)hit=[fx[1],fx[0],fx[2]];
}
if(hit){dispTerm=hit[1]||entry.term;dispDef=hit[2];}
else{dispDef=brief?.subtitleEn||('Core systems & infrastructure mechanism examined in '+chLblEn+'.');}
}
if(/[\u4e00-\u9fff]/.test(dispTerm))dispTerm=brief?.dirTitleEn||'Architecture Concept';
modalSeed=dispTerm;noteTerm=dispTerm;noteDef=dispDef;
pop.setAttribute('aria-label',dispTerm+' definition');
pop.innerHTML='<div class="glossary-pop-head"><div><strong>'+escapeHTML(dispTerm)+'</strong><span class="glossary-cat-pill">'+escapeHTML(dispCat)+'</span></div><button type="button" class="glossary-pop-close" aria-label="Close definition">×</button></div>'+
'<p>'+escapeHTML(dispDef)+'</p>'+
'<div class="glossary-pop-foot"><span><a href="'+escapeHTML(hostedPath('/article/'+entry.ch+'/?lang=en'))+'">Deep-Dive: '+escapeHTML(chLblEn)+' →</a> · <a data-pop-probe href="'+escapeHTML(hostedPath('/article/'+entry.ch+'/?lang=en#chapter-tactile-probe'))+'">⚡ Probe →</a> · <a data-pop-drill href="'+escapeHTML(hostedPath('/interview/?chapter='+encodeURIComponent(entry.ch)+'&lang=en'))+'">🃏 Drill Q&amp;As →</a></span><span style="display:inline-flex;gap:6px"><button type="button" data-pop-note>📝 Note</button><button type="button" data-pop-all>All 705 Terms ↗</button></span></div>';
}else{
pop.setAttribute('aria-label',entry.term+' 术语解释');
const meta=typeof articleById==='function'?articleById(entry.ch):null;
const chLabel=meta?meta.number+' '+(typeof chapterDirectoryTitle==='function'?chapterDirectoryTitle(meta):meta.title):entry.ch;
pop.innerHTML='<div class="glossary-pop-head"><div><strong>'+escapeHTML(entry.term)+'</strong><span class="glossary-cat-pill">'+escapeHTML(entry.category)+'</span></div><button type="button" class="glossary-pop-close" aria-label="关闭解释">×</button></div>'+
'<p>'+escapeHTML(entry.def)+'</p>'+
'<div class="glossary-pop-foot"><span><a href="'+escapeHTML(hostedPath('/article/'+entry.ch+'/'))+'">对应章节：'+escapeHTML(chLabel)+' →</a> · <a data-pop-probe href="'+escapeHTML(hostedPath('/article/'+entry.ch+'/#chapter-tactile-probe'))+'">⚡ 微件 →</a> · <a data-pop-drill href="'+escapeHTML(hostedPath('/interview/?chapter='+encodeURIComponent(entry.ch)))+'">🃏 面试抽测 →</a></span><span style="display:inline-flex;gap:6px"><button type="button" data-pop-note>📝 记笔记</button><button type="button" data-pop-all>全部 530 词 ↗</button></span></div>';
}
document.body.appendChild(pop);
activeGlossaryPopover=pop;
activeGlossaryAnchor=anchorEl;
anchorEl?.setAttribute?.('aria-expanded','true');
positionGlossaryPopover();
pop.querySelector('.glossary-pop-close').addEventListener('click',()=>closeGlossaryPopover(true));
if(entry._viaKeyboard)pop.querySelector('.glossary-pop-close')?.focus({preventScroll:true});
pop.querySelector('[data-pop-note]')?.addEventListener('click',e=>{
const curCh=(typeof canonicalChapterFromPath==='function'&&typeof documentPathname==='function'?canonicalChapterFromPath(documentPathname()):'')||entry.ch||'cloud-overview';
appendSnapshotToStudyNote(curCh,'> [InfraAtlas Term · '+noteTerm+'] '+noteDef,e.currentTarget,'📝 记笔记','📝 Note');
});
pop.querySelector('[data-pop-all]').addEventListener('click',()=>{closeGlossaryPopover(false);openGlossaryDialog?.(modalSeed);});
}
function initInlineGlossary(article,signal){
if(!article||article.dataset.inlineGlossaryReady==='1')return;
article.dataset.inlineGlossaryReady='1';
const skipSelector='pre,code,a,button,summary,figure,table,h1,h2,h3,h4,h5,h6,.glossary-term,.first-concept-term,.interactive,.position-lab,.callout>strong,.sec-human-callout>strong,.lecture-primer,.infra-insight-note,.chapter-mastery-card,.micro-sim-card';
const seen=new Set();
const blocks=article.querySelectorAll('.sec-human-prose > p, .module-human-lead > p, .article-section > p, .article-section > ul > li, .article-section > ol > li, .knowledge-point > p, .knowledge-point > ul > li');
for(const block of blocks){
if(seen.size>=24)break;
const walker=document.createTreeWalker(block,NodeFilter.SHOW_TEXT);
const textNodes=[];
let node;
while((node=walker.nextNode())){
if(node.nodeValue&&node.nodeValue.length>=2&&!node.parentElement?.closest(skipSelector))textNodes.push(node);
}
for(const textNode of textNodes){
if(seen.size>=24)break;
const raw=textNode.nodeValue;
inlineGlossaryRegex.lastIndex=0;
let match,cursor=0,frag=null;
while((match=inlineGlossaryRegex.exec(raw))!==null){
const term=match[0],at=match.index;
if(seen.has(term)||seen.size>=24)continue;
const before=raw.slice(0,at),after=raw.slice(at+term.length);
if(/[A-Za-z0-9_]/.test(term[0])&&/[A-Za-z0-9_.-]$/.test(before))continue;
if(/[A-Za-z0-9_]/.test(term[term.length-1])&&/^[A-Za-z0-9_.-]/.test(after))continue;
seen.add(term);
if(!frag)frag=document.createDocumentFragment();
if(at>cursor)frag.appendChild(document.createTextNode(raw.slice(cursor,at)));
const span=document.createElement('span');
span.className='glossary-term';
span.tabIndex=0;
span.setAttribute('role','button');
span.setAttribute('aria-haspopup','dialog');
span.setAttribute('aria-expanded','false');
span.dataset.glossaryTerm=term;
span.textContent=term;
frag.appendChild(span);
cursor=at+term.length;
}
if(frag){
if(cursor<raw.length)frag.appendChild(document.createTextNode(raw.slice(cursor)));
textNode.replaceWith(frag);
}
}
}
function triggerTermPopover(el,viaKeyboard=false){
if(el.dataset.enTermDef){
showGlossaryPopover(el,{term:el.dataset.enTerm||el.textContent,def:el.dataset.enTermDef,ch:el.dataset.enTermCh||'cloud-overview',category:el.dataset.enTermCat||'Systems',isEn:true,_viaKeyboard:viaKeyboard});
return;
}
ensureGlossaryDataLoaded?.(()=>{
const entry=getBeginnerGlossaryMap?.()?.get?.(el.dataset.glossaryTerm);
if(entry)showGlossaryPopover(el,Object.assign({},entry,{_viaKeyboard:viaKeyboard}));
});
}
article.addEventListener('click',e=>{
const el=e.target.closest('.glossary-term');
if(!el)return;
e.stopPropagation();
triggerTermPopover(el);
},{signal});
article.addEventListener('keydown',e=>{
if(e.key!=='Enter'&&e.key!==' ')return;
const el=e.target.closest?.('.glossary-term');
if(!el)return;
e.preventDefault();
triggerTermPopover(el,true);
},{signal});
document.addEventListener('click',e=>{
if(activeGlossaryPopover&&!activeGlossaryPopover.contains(e.target)&&!e.target.closest?.('.glossary-term'))closeGlossaryPopover();
},{signal});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&activeGlossaryPopover){e.preventDefault();closeGlossaryPopover(true);}},{signal});
window.addEventListener('scroll',()=>{if(activeGlossaryPopover)positionGlossaryPopover();},{passive:true,signal});
window.addEventListener('resize',()=>{if(activeGlossaryPopover)positionGlossaryPopover();},{passive:true,signal});
signal?.addEventListener('abort',()=>{closeGlossaryPopover();delete article.dataset.inlineGlossaryReady;},{once:true});
}
function mountLiveChapterCalculator(slot,profile,signal){
if(!slot)return;
const specs={
'cpo-liquid-rack':{
title:'⚡ 亲手拨动参数算账：1.6T CPO 硅光整柜节电、MEMS OCS 绕障与百千瓦冷板液冷流量账本',
groups:[
['ports','跨柜 1.6T 光端口规模',[['288','288 口 (36 卡半柜)'],['576','576 口 (72 卡标准超节点柜)'],['1152','1,152 口 (双联高密脊叶柜)']],'576'],
['optics','光电转换与核心交换架构',[['plug','❌ 传统 DSP 可插拔光模块 (24W/口 + 电核心 O-E-O)'],['cpo','✅ CPO 共封装硅光 (6.5W/口 + ELSFP 盲插 + OCS 全光交换)']],'cpo'],
['rack','机柜稳态热负荷与供回液温差',[['122.4,11.5','122.4 kW · ΔT=11.5°C (88% 冷板捕获)'],['122.4,7','⚠️ 122.4 kW · ΔT=7°C (低效小温差高流速)'],['180,12.5','180 kW · ΔT=12.5°C (下一代超高密柜)']],'122.4,11.5']
],
compute(st){
const ports=Number(st.ports);
const[kw,dT]=st.rack.split(',').map(Number);
const plugKw=+(ports*24/1000).toFixed(2),cpoKw=+(ports*6.5/1000).toFixed(2);
const curOptKw=st.optics==='cpo'?cpoKw:plugKw;
const savedKw=+(plugKw-cpoKw).toFixed(2);
const flowLpm=+(((kw*0.88)/(4.184*dT))*60).toFixed(1);
const ocsDesc=st.optics==='cpo'?'12 ms MEMS 零比特功耗全光重配 ✓':'需多层电核心 O-E-O 查表转发';
const verdict=st.optics==='cpo'&&dT>=11
?'🟢 百千瓦硅光黄金底座：'+ports+' 口 CPO 仅耗 '+cpoKw+' kW（立省 '+savedKw+' kW / 3.69×），配合 '+flowLpm+' L/min 单相冷板液冷（供液高于露点 +3°C）与超级电容平滑 68.4 kW 脉冲。'
:st.optics==='plug'
?'🔴 面板光模块功耗与散热触顶：'+ports+' 只 DSP 可插拔模块白烧 '+plugKw+' kW 电力且前面板易超 70°C 引发链路闪断；建议演进至 CPO + 外置 ELSFP 盲插激光源。'
:'🟠 二次侧水泵扬程偏高：温差仅 '+dT+'°C 迫使单柜流量飙至 '+flowLpm+' L/min，拉高管网压降；建议将温差拓宽至 11.5°C 支持全年干冷塔自然冷却。';
return{
metrics:[
['当前整柜光互连总功耗',curOptKw+' kW ('+(st.optics==='cpo'?'6.5W/口':'24.0W/口')+')'],
['对比可插拔 DSP 节电收益',st.optics==='cpo'?'立省 '+savedKw+' kW (3.69×)':'0 kW (传统基线)'],
['CDU 二次侧额定冷却液流量',flowLpm+' L/min (带走 '+(kw*0.88).toFixed(1)+' kW)'],
['上联拓扑容错与功耗机制',ocsDesc]
],
pct:st.optics==='cpo'?28:88,
tone:st.optics==='cpo'&&dT>=11?'good':st.optics==='plug'?'bad':'warn',
verdict
};
}
},
'sched-hugepages-wal':{
title:'⚡ 亲手拨动参数算账：128 GiB 页表 STLB 覆盖半径、sched_ext 亲和度与存算分离 WAL 写放大',
groups:[
['page','大内存服务页表粒度（128 GiB 常驻）',[['4k','❌ 标准 4 KiB 页 + THP 动态规整 (STLB 仅覆 6 MiB)'],['2m','✅ HugeTLB 2 MiB 预留大页 (STLB 覆 3 GiB)'],['1g','🚀 HugeTLB 1 GiB 巨页 (单表项直映大块主存)']],'2m'],
['sched','多 Chiplet CPU 线程调度策略',[['cfs','默认跨 CCD 随机唤醒迁移 (L3 频频穿透)'],['scx','✅ sched_ext BPF 共享末级缓存 (LLC) 域亲和队列']],'scx'],
['wal','数据库持久层刷盘路径（单行 128B 更新）',[['mono','❌ 单体刷 8 KiB 整脏页入云盘 (64× 写放大)'],['pageserver','✅ Safekeeper 128B WAL 仲裁 + Pageserver 按 LSN 物化']],'pageserver']
],
compute(st){
const reach=st.page==='4k'?'6 MiB (页表遍历开销 18.4% CPU ❌)':st.page==='2m'?'3.0 GiB (页表停顿压降 94.7% ✓)':'128 GiB 全覆盖 (页表停顿 ~0.2% ✓)';
const p99=st.page==='4k'?'42.8 ms (THP 同步内存规整毛刺)':st.sched==='scx'?'1.35 ms (零规整 + LLC 命中 94% ✓)':'2.40 ms (跨 CCD 缓存失效税)';
const netAmp=st.wal==='mono'?'8,192 B/tx (网络写放大 16.4× ❌)':'128 B WAL 帧 (省 16.4× 带宽 + O(1) 秒级分支 ✓)';
const verdict=st.page!=='4k'&&st.sched==='scx'&&st.wal==='pageserver'
?'🟢 内核与存储全链路最优：预留大页消灭 94.7% 页表遍历与 THP 抖动，sched_ext BPF 锁住同 CCD L3 局部性，配合 WAL 即数据库将跨网持久化压至 128 B！'
:st.page==='4k'
?'🔴 STLB 击穿与 THP 规整双杀：128 GiB 工作集用 4 KiB 页每次随机访存触发 4 级页表遍历，后台 THP 合并连续物理页更会冻结业务线程数十毫秒！'
:'🟠 跨层仍有优化余量：建议同时开启 sched_ext 同 LLC 队列调度与 Safekeeper 纯 WAL 仲裁流，彻底剥离 8 KiB 脏页刷网开销。';
return{
metrics:[
['1536 项 STLB 硬件直达半径',reach],
['在线请求 P999 尾延迟表现',p99],
['单笔 128B 更新跨网持久字节',netAmp],
['数据库克隆 / 测试分支耗时',st.wal==='pageserver'?'< 80 ms (O(1) LSN 时间轴指针)':'数十分钟全量物理拷贝']
],
pct:st.page==='4k'?90:st.wal==='mono'?62:22,
tone:st.page!=='4k'&&st.sched==='scx'&&st.wal==='pageserver'?'good':st.page==='4k'?'bad':'warn',
verdict
};
}
},
'cilium-cells-maglev':{
title:'⚡ 亲手拨动参数算账：万级服务 eBPF Maglev 负载均衡与 C(N, K) 混洗分片爆炸半径隔离',
groups:[
['svc','集群 Kubernetes Service 规模',[['1000','1,000 服务 (中型集群)'],['10000','10,000 服务 (大型多租户生产网)'],['30000','30,000 服务 (超大规模控制面)']],'10000'],
['dataplane','服务网格与 ClusterIP 转发面',[['iptables','❌ kube-proxy 线性 iptables 链 + 每 Pod Sidecar'],['ebpf','✅ Cilium 套接字 connect() eBPF + Maglev 素数环 + 无 Sidecar']],'ebpf'],
['sharding','64 节点集群租户故障隔离拓扑',[['shared','❌ 全集群共享池 (1 个毒丸请求拖垮 100% 租户)'],['cell8','常规 8 单元硬切分 (爆炸半径 12.5%)'],['shuffle','✅ 混洗分片 C(64, 4) = 635,376 虚拟桶 (重叠率 0.00016%)']],'shuffle']
],
compute(st){
const nSvc=Number(st.svc);
const lookupUs=st.dataplane==='iptables'?+(nSvc*0.018+24).toFixed(1):0.4;
const sidecarMem=st.dataplane==='iptables'?'~75 MB/Pod × 万实例 + 2 次协议栈拷贝':'0 Pod Sidecar (节点共享 eBPF + 按需 L7 网关)';
const blast=st.sharding==='shared'?'100% 全站陪葬 ❌':st.sharding==='cell8'?'12.5% (1/8 单元受影响)':'0.00016% (1 / 635,376 组合桶 ✓)';
const verdict=st.dataplane==='ebpf'&&st.sharding==='shuffle'
?'🟢 电信级零信任弹性网格：套接字级 connect() 原地翻译将 '+nSvc.toLocaleString()+' 服务查找压至 0.4 µs O(1)，配合 C(64,4) 混洗分片把毒丸故障锁死在百万分之 1.6 以内！'
:st.sharding==='shared'
?'🔴 全局共享池单点覆灭风险：只要 1 名恶意或异常租户打出一颗触发 Bug 的毒丸请求，重试流量就会轮流击穿全部 64 台节点拖垮全站！'
:'🟠 线性规则链与代理税沉重：'+nSvc.toLocaleString()+' 条 iptables 规则包均耗时 ~'+lookupUs+' µs 且全量刷新卡死控制面，强烈建议切换 Cilium eBPF + Maglev。';
return{
metrics:[
['首包负载均衡查找 + 转发额外延迟','~'+lookupUs+' µs ('+(st.dataplane==='ebpf'?'O(1) Maglev 65537 环':'O(N) 线性遍历')+')'],
['网格代理内存与内核态切换税',sidecarMem],
['单租户毒丸风暴最大波及面',blast],
['节点扩容时老连接平滑保持率',st.dataplane==='ebpf'?'99.2% (Maglev 一致性排列最小扰动)':'易引发连接重置抖动']
],
pct:st.sharding==='shared'?95:st.dataplane==='iptables'?70:18,
tone:st.dataplane==='ebpf'&&st.sharding==='shuffle'?'good':st.sharding==='shared'?'bad':'warn',
verdict
};
}
},
'mla-cascade-frontier':{
title:'⚡ 亲手拨动参数算账：60 层 MLA 低秩 KV 压缩、跨机 RDMA 记忆池与多模态级联省钱账本',
groups:[
['attn','注意力 KV 缓存架构（128K 上下文 · 60 层）',[['mha','❌ 标准 MHA (128 头全量 K/V 驻显存)'],['gqa8','常规 GQA-8 (8 组共享键值头)'],['mla','✅ MLA 低秩潜向量 (d_c=512 + d_R=64 矩阵吸收 · 56.9× 压缩)']],'mla'],
['kvpool','多轮长前缀跨实例缓存层',[['recompute','❌ 换节点即从头重算 Prefill (~4,200 ms TTFT)'],['rdma','✅ 跨机 RDMA 全局 DRAM/NVMe KV 记忆池 (~378 ms TTFT)']],'rdma'],
['cascade','多模态计算机操控模型路由',[['frontier','全量直调旗舰大模型 (100% 成本基准)'],['naive','无校验盲用小模型 (省钱但 GUI 误点率飙升 ❌)'],['verified','✅ Set-of-Mark + 180ms 静默栅栏 + 在线验证器级联 (74% 首轮过)']],'verified']
],
compute(st){
const seq=131072;
const mhaGiB=+((seq*60*2*128*128*2)/(1024**3)).toFixed(2);
const gqaGiB=+(mhaGiB/16).toFixed(2);
const mlaGiB=+((seq*60*(512+64)*2)/(1024**3)).toFixed(2);
const kvGiB=st.attn==='mha'?mhaGiB:st.attn==='gqa8'?gqaGiB:mlaGiB;
const ttft=st.kvpool==='rdma'?'378 ms (RDMA 零重算直拉 · 提速 11.1× ✓)':'4,200 ms (满载矩阵重算阻塞显卡)';
const costAcc=st.cascade==='frontier'?'100% 成本 · 86.0% 成功率':st.cascade==='naive'?'8% 成本 · 61.5% 成功率 (频繁误点失控 ❌)':'34.0% 成本 (立省 66%~71%) · 87.2% 成功率 ✓';
const verdict=st.attn==='mla'&&st.kvpool==='rdma'&&st.cascade==='verified'
?'🟢 下一代推理与智能体黄金栈：128K 上下文 KV 显存从 '+mhaGiB+' GiB 骤降至 '+mlaGiB+' GiB（56.9×），跨机 RDMA 记忆池把首字压至 378 ms，配合确定性门禁级联再省约 70% 账单！'
:st.cascade==='naive'
?'🔴 无验证器裸跑小模型事故高发：未加 180 ms DOM 静默屏障与状态后验门禁，小模型在动态网页极易点偏坐标并谎报成功，必须接入在线确定性评分器兜底升级！'
:'🟠 长上下文显存与首字算力承压：当前单请求 KV 占 '+kvGiB+' GiB，强烈建议升级 MLA 潜空间矩阵吸收 + 跨机 RDMA KV 池。';
return{
metrics:[
['单并发 128K 上下文 KV 显存',kvGiB+' GiB ('+(st.attn==='mla'?'省 56.9×':st.attn==='gqa8'?'省 16×':'1.0× 基线')+')'],
['跨实例命中 128K 历史前缀 TTFT',ttft],
['多模态级联成本与端到端准确率',costAcc],
['MoE 跨机 All-to-All 通信掩盖','DualPipe 双向对称微批重叠 (流水气泡减半)']
],
pct:st.attn==='mha'?94:st.cascade==='naive'?82:20,
tone:st.attn==='mla'&&st.kvpool==='rdma'&&st.cascade==='verified'?'good':(st.attn==='mha'||st.cascade==='naive')?'bad':'warn',
verdict
};
}
},
'vector-lsm-ledger':{
title:'⚡ 亲手拨动参数算账：十亿向量索引显存/主存账本（HNSW vs DiskANN）与 LSM 布隆过滤器开销',
groups:[
['vecs','向量库规模（1536 维）',[['10','1,000 万条 (中型知识库)'],['100','1 亿条 (大型企业多租户)'],['1000','10 亿条 (超大规模全网库)']],'100'],
['idx','向量索引存储架构',[['hnsw','❌ 纯内存 HNSW (FP16 向量 + 32 邻居边全驻 RAM)'],['diskann','✅ DiskANN (64B PQ 压缩驻 RAM + 4KB 扇区落 NVMe)']],'diskann'],
['acl','多租户权限过滤时机',[['post','❌ 后置过滤 Top-10 (1% 小租户极易 0 召回)'],['pre','✅ 图内前置 Roaring 位图掩码 (稳守 96% 召回)']],'pre']
],
compute(st){
const nMillion=Number(st.vecs);
const hnswRamGB=Math.round(nMillion*1e6*(1536*2+32*2*4)/1e9*10)/10;
const diskannRamGB=Math.round(nMillion*1e6*68/1e9*10)/10;
const ramGB=st.idx==='hnsw'?hnswRamGB:diskannRamGB;
const bloomMB=Math.round(nMillion*1e6*10/8/1e6);
const recall=st.acl==='post'?'~9%（严重召回饥饿 ❌）':'96.4%（借道跳板零越权 ✓）';
const saveRatio=Math.round((hnswRamGB/Math.max(0.1,diskannRamGB))*10)/10;
const verdict=st.idx==='diskann'&&st.acl==='pre'
?'🟢 生产黄金组合：'+nMillion+'M 向量仅占 '+ramGB+' GB 主存（较纯内存 HNSW 省 '+saveRatio+'×），配 '+bloomMB+' MB 布隆位图与图内前置 ACL 掩码，5ms 内稳拿 '+recall+'。'
:st.acl==='post'
?'🔴 后置过滤事故高危：先取全局 Top-10 再按 1% 租户权限剔除，期望仅剩 0.1 条结果（'+recall+'），普通员工频繁搜出空白！必须改为图内前置位图过滤。'
:'🟠 天价主存账单：纯内存 HNSW 存放 '+nMillion+'M 条 1536 维向量需高达 '+ramGB+' GB 昂贵主存；超 5,000 万规模强烈建议切换 DiskANN PQ+NVMe 分层索引。';
return{
metrics:[
['当前架构主存常驻占用',ramGB+' GB RAM'],
['对比纯内存 HNSW 省内存',st.idx==='diskann'?'省 '+saveRatio+'× ('+hnswRamGB+'→'+ramGB+' GB)':'1.0× (全量驻留主存)'],
['配套 10-bit 布隆位图体积',bloomMB+' MB (FPR ~0.82%)'],
['1% 占比小租户有效召回率',recall]
],
pct:Math.min(100,Math.max(8,Math.round(Math.log10(ramGB+1)*30))),
tone:st.idx==='diskann'&&st.acl==='pre'?'good':st.acl==='post'?'bad':'warn',
verdict
};
}
},
'kernel-iouring-ebpf':{
title:'⚡ 亲手拨动参数算账：微秒级 I/O 系统调用税（pread vs io_uring）与微虚机快照冷启动账本',
groups:[
['iops','目标单核随机 4KB 负载',[['100','10 万 IOPS (常规库表)'],['500','50 万 IOPS (高频缓存/日志)'],['1200','120 万 IOPS (NVMe 极限压测)']],'500'],
['ioapi','内核 I/O 提交与数据面路径',[['sync','❌ 传统每次系统调用 (pread + KPTI 切栈 ~950ns/次)'],['uring','✅ io_uring 双环批处理 64 笔 + 固定缓冲 (~65ns/笔)']],'uring'],
['sandbox','多租户沙箱启动与隔离方式',[['cold','🐢 常规虚机冷引导加载依赖 (~1850 ms)'],['snap','⚡ Firecracker 内存快照 CoW 恢复 (~4.8 ms)']],'snap']
],
compute(st){
const kIops=Number(st.iops);
const nsPerIo=st.ioapi==='sync'?950:65;
const cpuCorePct=Math.min(199,Math.round((kIops*1000*nsPerIo)/1e9*100*10)/10);
const syscallsPerSec=st.ioapi==='sync'?(kIops+'0,000 次/秒'):(Math.round(kIops*1000/64).toLocaleString()+' 次/秒 (攒 64 批)');
const bootMs=st.sandbox==='snap'?4.8:1850;
const verdict=st.ioapi==='uring'&&st.sandbox==='snap'&&cpuCorePct<=85
?'🟢 内核零损耗快车道：双环批处理把每秒系统调用压至 '+syscallsPerSec+'，单核仅花 '+cpuCorePct+'% CPU 即跑通 '+kIops+'K IOPS，且独立内核微虚机 '+bootMs+' ms 闪电就绪！'
:cpuCorePct>=100
?'🔴 单核系统调用彻底被打爆：传统单笔切换开销吃掉 '+cpuCorePct+'% 单核预算（上限卡死在 ~105 万次切换以内），NVMe 闪存通道闲置一半而 CPU 100% 满载！'
:'🟠 隔离冷启动拖后腿：I/O 切换占 '+cpuCorePct+'% 单核，但每次冷引导耗时 '+bootMs+' ms 会直接吃穿交互式工具调用超时预算，需启用预热内存快照 + 熵池重播。';
return{
metrics:[
['每秒特权级系统调用次数',syscallsPerSec],
['单核仅用于切换的 CPU 占比',cpuCorePct+'% 单核周期'],
['沙箱硬件级隔离冷启动延迟',bootMs+' ms (含独立 Guest 内核)'],
['本机网格 eBPF Sockmap 旁路','省去 2 趟 TCP/IP 协议栈封解包']
],
pct:Math.min(100,Math.max(8,Math.round(cpuCorePct/1.3))),
tone:st.ioapi==='uring'&&st.sandbox==='snap'&&cpuCorePct<=85?'good':cpuCorePct>=100?'bad':'warn',
verdict
};
}
},
'hw-fabric':{
title:'⚡ 亲手拨动参数算账：硬件互连带宽阶梯（HBM3e / NVLink5 / PCIe5 / DDR5 / RoCE）与闪存写放大',
groups:[
['link','传输通道 / 内存层级',[['hbm','HBM3e 堆叠显存 (3350 GB/s)'],['nvlink','NVLink5 超节点 (1800 GB/s)'],['ddr5','8通道 DDR5 主存 (307.2 GB/s)'],['pcie5','PCIe 5.0 x16 总线 (63.02 GB/s)'],['roce','400G RoCEv2 跨机网卡 (50 GB/s)']],'hbm'],
['payload','单次搬运张量 / 检查点体积',[['14','7B 权重 (14 GB)'],['140','70B 权重 (140 GB)'],['640','70B 完整训练状态 (640 GB)']],'140'],
['flash','NVMe 落盘写入模式',[['seq','✅ LSM/WAL 顺序追加 (WAF 1.05)'],['rand','❌ 随机小块覆写触发 GC (WAF 3.20)']],'seq']
],
compute(st){
const bwMap={hbm:3350,nvlink:1800,ddr5:307.2,pcie5:63.02,roce:50};
const bw=bwMap[st.link]||307.2,gb=Number(st.payload),waf=st.flash==='seq'?1.05:3.2;
const ms=Math.round((gb/bw)*1000*10)/10;
const nandWriteGB=Math.round(gb*waf*10)/10;
const vsHbm=Math.round((3350/bw)*10)/10;
const verdict=bw>=1800
?'🟢 超高带宽热区：搬运 '+gb+' GB 仅需 '+ms+' ms，适合承载高频张量并行（TP）与自回归解码权重读取；落盘实际闪存写入 '+nandWriteGB+' GB。'
:bw>=300
?'🟠 主机内存温区：带宽为 HBM3e 的 1/'+vsHbm+'，搬运 '+gb+' GB 耗时 '+ms+' ms，适合做异步检查点锁页缓冲与温 KV 卸载。'
:'🔴 跨总线 / 跨机窄瓶颈：带宽仅为 HBM3e 的 1/'+vsHbm+'，搬运 '+gb+' GB 需 '+ms+' ms！严禁在此通道跑逐层 TP 同步'+(waf>2?'，且随机覆写使物理闪存磨损暴涨 3.2 倍！':'。');
return{
metrics:[
['当前物理通道净带宽',bw+' GB/s'],
['搬运 '+gb+' GB 理论纯耗时',ms+' ms'],
['相对 HBM3e 带宽折损倍数',vsHbm+'× 差距'],
['NVMe 物理闪存实际写入量',nandWriteGB+' GB (WAF '+waf+')']
],
pct:Math.min(100,Math.max(6,Math.round(Math.log10(ms+1)*36))),
tone:bw>=1800&&waf<1.5?'good':bw>=300&&waf<1.5?'warn':'bad',
verdict
};
}
},
'ai-data-goodput':{
title:'⚡ 亲手拨动参数算账：万卡集群有效算力（Goodput）与预训练序列装箱（BFD Packing）收益账本',
groups:[
['gpus','训练集群规模',[['1000','1,000 卡中型集群'],['4000','4,000 卡大型集群'],['10000','10,000 卡超大规模集群']],'10000'],
['ckpt','检查点与自愈架构',[['sync','❌ 同步写对象存储 + 冷重启'],['async','✅ 两阶段异步锁页内存 + 热备秒级重配']],'async'],
['pack','数据管线序列组织',[['pad','❌ 朴素定长补齐 (浪费 ~52.8%)'],['bfd','✅ BFD 装箱 + cu_seqlens (浪费 ~5.6%)']],'bfd']
],
compute(st){
const gpus=Number(st.gpus),nodes=gpus/8,mtbfH=Math.round((3600/nodes)*100)/100;
const rawMfu=0.54;
const avail=st.ckpt==='async'
?Math.max(0.5,1-(3.2/303.2)-(192/(mtbfH*3600)))
:Math.max(0.2,1-(300/2100)-(1620/(mtbfH*3600)));
const padEff=st.pack==='bfd'?0.944:0.472;
const effGoodput=Math.round(rawMfu*avail*padEff*1000)/10;
const usefulGpuEq=Math.round(gpus*(avail*padEff));
const verdict=(st.ckpt==='async'&&st.pack==='bfd')
?'🟢 工业级满血闭环：集群每 '+mtbfH+'h 发生一次节点故障仍保持 '+Math.round(avail*100)+'% 可用率，叠加 BFD 无损装箱后端到端有效算力达 '+effGoodput+'%（等效 '+usefulGpuEq.toLocaleString()+' 张卡全力产出真词元）！'
:'🔴 算力巨额漏损：全集群每 '+mtbfH+'h 故障一次，'+(st.ckpt==='sync'?'同步慢恢复吞噬大量挂钟时间；':'')+(st.pack==='pad'?'超半数矩阵乘空转在 <PAD> 零词元上；':'')+'端到端真实词元有效算力仅剩 '+effGoodput+'%！';
return{
metrics:[
['全集群平均故障间隔 (MTBF)',mtbfH+' 小时'],
['集群时间可用率 × 非填充率',Math.round(avail*100)+'% × '+Math.round(padEff*100)+'%'],
['端到端真实词元 Goodput',effGoodput+'% (基准 MFU 54%)'],
['等效满血产出 GPU 卡数',usefulGpuEq.toLocaleString()+' / '+gpus.toLocaleString()+' 卡']
],
pct:Math.min(100,Math.max(10,Math.round(effGoodput*1.7))),
tone:(st.ckpt==='async'&&st.pack==='bfd')?'good':(st.ckpt==='async'||st.pack==='bfd')?'warn':'bad',
verdict
};
}
},
'agent-gateway':{
title:'⚡ 亲手拨动参数算账：工具暴露策略 vs 前缀 KV 缓存（Prefix Cache）真实成本',
groups:[
['tools','接入工具总数',[['30','30 个工具'],['150','150 个工具'],['400','400 个企业 MCP 工具']],'400'],
['turns','任务对话轮数',[['8','8 轮短排障'],['20','20 轮常规任务'],['40','40 轮长程编码']],'20'],
['mode','工具投影架构',[['all','❌ 全量塞进顶层 tools'],['dynamic','⚠️ 搜后动态改写顶层 tools'],['gateway','✅ 核心常驻 + search/execute 双网关']],'gateway']
],
compute(st){
const nTools=Number(st.tools),turns=Number(st.turns),mode=st.mode;
const histAvg=14000;
const fullSchema=nTools*240;
let topSchema=fullSchema,cacheHit=0.88,extraLookup=0;
if(mode==='all'){topSchema=fullSchema;cacheHit=0.85;}
else if(mode==='dynamic'){topSchema=Math.min(fullSchema,3200+Math.round(nTools*28));cacheHit=0.26;extraLookup=1800;}
else{topSchema=2400;cacheHit=0.92;extraLookup=2200;}
const perTurnRaw=topSchema+histAvg;
const effPerTurn=Math.round(perTurnRaw*(1-cacheHit*0.9))+Math.round(extraLookup/Math.max(1,turns/3));
const totalEffK=Math.round((effPerTurn*turns)/1000);
const baselineAllK=Math.round(((fullSchema+histAvg)*(1-0.85*0.9)*turns+fullSchema*1.2)/1000);
const dynamicBreakK=Math.round(((Math.min(fullSchema,6000)+histAvg)*(1-0.26*0.9)*turns)/1000);
const verdict=mode==='gateway'
?'🟢 架构最优：顶层声明恒定仅 '+topSchema.toLocaleString()+' 词元，跨 '+turns+' 轮稳守 '+Math.round(cacheHit*100)+'% 前缀 KV 缓存命中，且经统一网关重验权限！'
:mode==='dynamic'
?'🟠 隐形踩坑：每搜到新工具就动态改写顶层 tools，直接击穿前缀缓存（命中跌至 '+Math.round(cacheHit*100)+'%），'+turns+' 轮被迫反复重算历史上下文！'
:'🔴 严重超支：每轮携带 '+fullSchema.toLocaleString()+' 声明词元挤占窗口、稀释注意力，首轮预填充极慢且误调工具率飙升！';
return{
metrics:[
['每轮顶层声明体积',topSchema.toLocaleString()+' 词元'],
['前缀 KV 缓存命中率',Math.round(cacheHit*100)+'%'],
[turns+' 轮折算有效预填充账单',totalEffK.toLocaleString()+' K 词元'],
['对照：动态改写击穿缓存账单',dynamicBreakK.toLocaleString()+' K 词元']
],
pct:Math.min(100,Math.max(8,Math.round((totalEffK/Math.max(baselineAllK,dynamicBreakK,1))*100))),
tone:mode==='gateway'?'good':mode==='dynamic'?'warn':'bad',
verdict
};
}
},
'vram-train':{
title:'⚡ 亲手拨动参数算账：大模型训练 / 分片 / 强化学习（PPO vs GRPO）单卡显存账本',
groups:[
['b','模型参数规模',[['7','7B 模型'],['14','14B 模型'],['32','32B 模型'],['70','70B 模型']],'7'],
['mode','并行与训练范式',[['infer','推理 FP16 (2Ψ)'],['adam','全参预训练 (16Ψ)'],['zero3','8卡 ZeRO-3 / FSDP'],['ppo','经典 PPO 四模型 (36Ψ)'],['grpo','GRPO 去价值网 (18Ψ)']],'ppo']
],
compute(st){
const psi=Number(st.b),m=st.mode;
let steady=2*psi,act=Math.round(psi*0.35*10)/10,note='';
if(m==='infer'){steady=2*psi;act=Math.max(2,Math.round(psi*0.25));note='仅权重 + 基础键值缓存';}
else if(m==='adam'){steady=16*psi;act=Math.max(4,Math.round(psi*0.6));note='权重2Ψ + 梯度2Ψ + FP32主权重与动量12Ψ';}
else if(m==='zero3'){steady=Math.round((16*psi/8)*10)/10;act=Math.max(4,Math.round(psi*0.55));note='8 卡均摊 16Ψ 稳态，保留单卡前向激活缓冲';}
else if(m==='ppo'){steady=36*psi;act=Math.max(8,Math.round(psi*0.8));note='Actor(16Ψ) + Critic(16Ψ) + Ref(2Ψ) + Reward(2Ψ)';}
else{steady=18*psi;act=Math.max(8,Math.round(psi*0.85));note='砍掉 16Ψ Critic 与 2Ψ Reward，同题组采样自构优势';}
const total=Math.round((steady+act)*10)/10;
const min80=Math.max(1,Math.ceil(total/72));
const verdict=total<=22
?'🟢 单张消费级 24GB 显卡即可装下（'+note+'）。'
:total<=74
?'🟢 单张数据中心 80GB 显卡可稳跑（'+note+'）。'
:'🔴 单卡峰值达 '+total+' GB 超出 80GB 上限！至少需 '+min80+' 张 80GB 显卡开启分片/卸载（'+note+'）。';
return{
metrics:[
['稳态模型与优化器占用',steady+' GB'],
['激活与运行缓冲预留',act+' GB'],
['单卡若不切分总峰值',total+' GB'],
['建议 80GB 显卡最少张数',min80+' 张']
],
pct:Math.min(100,Math.round((total/80)*100)),
tone:total<=74?'good':total<=160?'warn':'bad',
verdict
};
}
},
'kv-serving':{
title:'⚡ 亲手拨动参数算账：注意力架构（MHA / GQA / MLA）与在线并发容量对比',
groups:[
['arch','模型与注意力架构',[['mha','70B 传统 MHA'],['gqa','70B GQA (8×压缩)'],['mla','70B 级 MLA (潜在压缩)']],'gqa'],
['ctx','单请求上下文长度',[['4','4K 词元'],['32','32K 长文档'],['128','128K 超长窗口']],'32'],
['prec','KV 缓存精度',[['2','FP16 / BF16 (2B)'],['1','FP8 量化 (1B)']],'2']
],
compute(st){
const ctxK=Number(st.ctx),bytes=Number(st.prec),arch=st.arch;
const perTokMB2B=arch==='mha'?2.5:arch==='gqa'?0.3125:0.09;
const singleGB=Math.round((ctxK*1024*perTokMB2B*(bytes/2)/1024)*100)/100;
const poolGB=96;
const pagedConc=Math.max(1,Math.floor((poolGB*0.95)/Math.max(0.05,singleGB)));
const naiveConc=Math.max(1,Math.floor((poolGB*0.38)/Math.max(0.05,singleGB)));
const verdict=singleGB>32
?'🔴 单条请求 KV 就吞掉 '+singleGB+' GB！必须升级 GQA / MLA 压缩或开启 FP8 KV 量化。'
:'🟢 单条请求仅占 '+singleGB+' GB：配合 PagedAttention 零碎片分页，96GB 缓存池可同时服务约 '+pagedConc+' 路长请求（传统连续预留仅 '+naiveConc+' 路）！';
return{
metrics:[
['单请求 KV 缓存体积',singleGB+' GB'],
['PagedAttention 并发上限',pagedConc+' 路并发'],
['传统连续预留并发上限',naiveConc+' 路并发'],
['分页 + 架构吞吐增益',Math.max(1,Math.round((pagedConc/naiveConc)*10)/10)+'×']
],
pct:Math.min(100,Math.max(6,Math.round((singleGB/48)*100))),
tone:singleGB<=8?'good':singleGB<=24?'warn':'bad',
verdict
};
}
},
'cloud-capacity':{
title:'⚡ 亲手拨动参数算账：突发洪峰排队积压、扩容冷启动与跨可用区安全水位',
groups:[
['qps','突发到达流量 (旧容量 120/s)',[['180','180 QPS'],['300','300 QPS'],['480','480 QPS']],'180'],
['boot','新副本冷启动就绪耗时',[['20','20s 极速轻量镜像'],['60','60s 常规预热'],['120','120s 重型加载']],'120'],
['az','同城可用区数量',[['2','双可用区 (2 AZ)'],['3','三可用区 (3 AZ)'],['4','四可用区 (4 AZ)']],'3']
],
compute(st){
const qIn=Number(st.qps),tBoot=Number(st.boot),nAz=Number(st.az);
const backlog=(qIn-120)*tBoot;
const newCap=Math.round(qIn*1.25);
const drainSec=Math.ceil(backlog/Math.max(1,newCap-qIn));
const safeWater=Math.round(((nAz-1)/nAz)*0.85*100);
const verdict=backlog>10000
?'🔴 冷启动 '+tBoot+'s 期间攒下 '+backlog.toLocaleString()+' 笔巨量积压！必须缩短镜像启动耗时、提前预热并配队列上限防超时雪崩。'
:'🟢 峰值积压控制在 '+backlog.toLocaleString()+' 笔，扩容至 '+newCap+' QPS 后约 '+drainSec+'s 清空积压；'+nAz+' 可用区日常 CPU 水位请严控 ≤ '+safeWater+'% 以防单区断电过载。';
return{
metrics:[
['冷启动空窗期峰值积压',backlog.toLocaleString()+' 笔请求'],
['扩至 '+newCap+'/s 后排空耗时',drainSec+' 秒'],
[nAz+' 区容灾日常安全水位','≤ '+safeWater+'%'],
['99.95% 月度故障预算','21.6 分钟']
],
pct:Math.min(100,Math.max(10,Math.round((backlog/20000)*100))),
tone:backlog<=4000?'good':backlog<=12000?'warn':'bad',
verdict
};
}
},
'storage-db':{
title:'⚡ 亲手拨动参数算账：数据库索引路径、WAL 刷盘与存储分片吞吐对比',
groups:[
['path','查询与读取路径',[['scan','❌ 无索引全表硬扫 (100万行)'],['idx','⚠️ 二级索引回表 (200行)'],['cover','✅ 覆盖索引 + 顺序 WAL / 百兆分片']],'cover'],
['pool','并发工作连接数',[['12','12 精简匹配池'],['48','48 常规连接池'],['200','200 膨胀争抢池']],'12'],
['sync','持久化安全等级',[['sync1','双一强刷盘 (RPO=0)'],['group','组提交批量刷盘'],['async','异步刷盘 (有丢账风险)']],'group']
],
compute(st){
const p=st.path,pool=Number(st.pool),sync=st.sync;
const baseMs=p==='scan'?420:p==='idx'?4.5:0.8;
const poolPenalty=pool===200?3.4:pool===48?1.25:1.0;
const syncMs=sync==='sync1'?1.8:sync==='group'?0.5:0.1;
const p99=Math.round((baseMs*poolPenalty+syncMs)*10)/10;
const qps=Math.round((1000/Math.max(0.5,p99))*Math.min(pool,24));
const verdict=p==='scan'
?'🔴 全表扫描每次硬翻百万行（P99 约 '+p99+' ms），哪怕几个慢查询并发也会瞬间占满连接池拖垮全站！'
:pool===200
?'🟠 索引虽快，但 200 个连接争抢底层磁盘与锁导致上下文切换放大，P99 劣化至 '+p99+' ms！收紧连接池反而更快。'
:'🟢 架构健康：覆盖索引免回表 + '+(sync==='async'?'注意异步刷盘断电可能丢最近 1 秒流水':'零丢账组提交顺序落盘')+'，P99 稳在 '+p99+' ms（约 '+qps.toLocaleString()+' QPS）。';
return{
metrics:[
['单次请求 P99 尾延迟',p99+' ms'],
['估算稳态吞吐上限',qps.toLocaleString()+' QPS'],
['锁与连接争用系数',poolPenalty+'×'],
['断电恢复点 (RPO)',sync==='async'?'可能丢 ~1s':'0 丢账 ✓']
],
pct:Math.min(100,Math.max(8,Math.round((p99/120)*100))),
tone:p99<=5&&sync!=='async'?'good':p99<=30?'warn':'bad',
verdict
};
}
},
'net-latency':{
title:'⚡ 亲手拨动参数算账：网络六段握手税、长连接复用与容器 CFS 配额节流',
groups:[
['rtt','物理网络往返 RTT',[['1','同可用区 (1 ms)'],['20','跨城专线 (20 ms)'],['120','跨洋公网 (120 ms)']],'20'],
['conn','连接与内核转发',[['short','❌ 每次新建 TLS 短连接 (3×RTT)'],['pool','✅ 长连接池复用 (0 握手税)'],['ebpf','🚀 长连接 + eBPF 套接字直通']],'pool'],
['cfs','容器 CPU 配额与线程',[['throt','0.5核配额 / 16线程争抢'],['fit','2核配额 / 事件循环非阻塞']],'fit']
],
compute(st){
const rtt=Number(st.rtt),conn=st.conn,cfs=st.cfs;
const handshake=conn==='short'?rtt*3:0;
const kernelSave=conn==='ebpf'?0.2:1.2;
const cfsWait=cfs==='throt'?88:0;
const bizMs=8;
const totalMs=Math.round((handshake+rtt+bizMs+kernelSave+cfsWait)*10)/10;
const verdict=conn==='short'&&rtt>=20
?'🔴 每次短连接白交 '+handshake+' ms 建连加密过路费，还没进业务代码时间就耗掉大半！务必开启长连接池且上游保活小于下游。'
:cfs==='throt'
?'🟠 网络虽快，但 16 个线程瞬间刷爆 0.5 核 CFS 时间券被内核强按暂停 88 ms！调高配额或收敛工作线程数。'
:'🟢 链路丝滑：免除握手税与 CFS 节流罚站，10 连发单次耗时压至 '+totalMs+' ms！';
return{
metrics:[
['建连与 TLS 握手税',handshake+' ms'],
['CFS 配额节流罚站',cfsWait+' ms'],
['单次请求总墙钟耗时',totalMs+' ms'],
['10 次连续调用总耗时',Math.round(totalMs*10/100)/10+' 秒']
],
pct:Math.min(100,Math.max(8,Math.round((totalMs/350)*100))),
tone:totalMs<=35?'good':totalMs<=120?'warn':'bad',
verdict
};
}
},
'control-governance':{
title:'⚡ 亲手拨动参数算账：共识多数派票数、SLO 错误预算燃烧率与发布防线',
groups:[
['nodes','etcd / 共识集群规模',[['3','3 节点 (推荐奇数)'],['4','4 节点 (偶数陷阱)'],['5','5 节点 (高容灾奇数)']],'3'],
['err','当前线上错误率 (目标 99.9%)',[['0.04','0.04% 健康日常'],['0.72','0.72% (7.2× 预警)'],['1.44','1.44% (14.4× 紧急传呼)']],'0.04'],
['sec','凭据与发布策略',[['raw','❌ 静态长密钥 + 全量硬发'],['safe','✅ 1h 短令牌 + 金丝雀自动回滚']],'safe']
],
compute(st){
const n=Number(st.nodes),err=Number(st.err),sec=st.sec;
const quorum=Math.floor(n/2)+1;
const faultTol=n-quorum;
const burnRate=Math.round((err/0.1)*10)/10;
const exhaustHrs=Math.round((720/Math.max(0.1,burnRate))*10)/10;
const verdict=n===4
?'🟠 4 节点需要 3 票法定多数，最多也只能挂 1 台——比 3 节点多花机器和写延迟，容错却毫无增加！请选 3 或 5 节点。'
:burnRate>=14.4
?'🔴 燃烧率高达 '+burnRate+'×，整月 43.2 分钟错误预算将在 '+exhaustHrs+' 小时内彻底烧穿！黄金 5 分钟内立即回滚止血！'
:sec==='raw'
?'🟠 预算尚稳，但静态长密钥 + 全量硬切一旦泄漏或踩坑即引发全站事故；建议切换 1h OIDC 短票与 5% 灰度门禁。'
:'🟢 控制面稳健：'+n+' 节点凑 '+quorum+' 票即提交（容忍挂 '+faultTol+' 台），当前燃烧率仅 '+burnRate+'×，安全与灰度护栏全绿。';
return{
metrics:[
['法定多数派 (Quorum)',quorum+' / '+n+' 票'],
['最大容忍宕机节点数',faultTol+' 台'],
['99.9% 错误预算燃烧率',burnRate+'×'],
['照此速度预算耗尽时间',exhaustHrs>720?'充裕 (>30天)':exhaustHrs+' 小时']
],
pct:Math.min(100,Math.max(8,Math.round((burnRate/16)*100))),
tone:burnRate<=2&&n!==4&&sec==='safe'?'good':burnRate<14.4?'warn':'bad',
verdict
};
}
},
'nccl-comm':{
title:'⚡ 亲手拨动参数算账：多机 Ring AllReduce 通信耗时与反向分桶重叠率',
groups:[
['param','梯度同步总参数量',[['7','7B (14 GB 梯度)'],['32','32B (64 GB 梯度)'],['70','70B (140 GB 梯度)']],'7'],
['net','跨机互联总线带宽',[['1.25','10GbE 慢网误绑 (1.25 GB/s)'],['25','200Gb RDMA (25 GB/s)'],['50','400Gb RDMA (50 GB/s)']],'50'],
['ov','梯度分桶重叠策略',[['serial','❌ 全算完再串行通信'],['bucket','✅ 25MB 梯度桶边算边传 (85%重叠)']],'bucket']
],
compute(st){
const gBytes=Number(st.param)*2,bw=Number(st.net),ov=st.ov;
const commVol=Math.round(gBytes*1.875*10)/10;
const rawSec=Math.round((commVol/bw)*100)/100;
const exposedSec=ov==='bucket'?Math.round(rawSec*0.18*100)/100:rawSec;
const verdict=bw<5
?'🔴 警告：误绑千兆/万兆普通网桥导致单步通信暴涨至 '+rawSec+' 秒！必须显式指定 NCCL_SOCKET_IFNAME 走 RDMA 高速口！'
:ov==='serial'
?'🟠 串行等待白白暴露 '+rawSec+' 秒纯通信空转；开启反向 25MB 梯度分桶异步重叠可压至 '+exposedSec+' 秒。'
:'🟢 高速闭环：单卡收发约 '+commVol+' GB 经 RDMA + 反向分桶掩盖后，暴露在关键路径上的通信尾巴仅 '+exposedSec+' 秒！';
return{
metrics:[
['单卡环形收发总量 ~2M',commVol+' GB'],
['裸通信物理传输耗时',rawSec+' 秒'],
['关键路径实际暴露耗时',exposedSec+' 秒'],
['计算掩盖通信节省比例',ov==='bucket'?'82% 隐藏':'0%']
],
pct:Math.min(100,Math.max(8,Math.round((exposedSec/5)*100))),
tone:exposedSec<=0.6?'good':exposedSec<=2.5?'warn':'bad',
verdict
};
}
}
};
const cfg=specs[profile];
if(!cfg)return;
const state={};
const resetState=()=>{for(const[gk,,opts,def]of cfg.groups)state[gk]=def||opts[0][0];};
resetState();
const box=document.createElement('div');
box.className='live-calc-box';
box.innerHTML='<div class="lcb-top-row"><div class="lcb-title">'+escapeHTML(cfg.title)+'</div><div class="itw-head-actions">'+
'<button type="button" class="itw-reset-btn" data-lcb-note>📝 记入笔记</button>'+
'<button type="button" class="itw-reset-btn" data-lcb-copy>📋 复制算账</button>'+
'<button type="button" class="itw-reset-btn" data-lcb-reset>↺ 重置</button></div></div>'+
'<div class="lcb-controls">'+cfg.groups.map(([gk,gLabel,opts])=>
'<div class="lcb-group"><span>'+escapeHTML(gLabel)+'</span><div class="lcb-pills">'+
opts.map(([val,lbl])=>'<button type="button" data-lcb-k="'+escapeHTML(gk)+'" data-lcb-v="'+escapeHTML(val)+'">'+escapeHTML(lbl)+'</button>').join('')+
'</div></div>'
).join('')+'</div>'+
'<div class="lcb-meter"><i data-lcb-bar></i></div>'+
'<div class="lcb-metrics" data-lcb-metrics></div>'+
'<p class="lcb-verdict" data-lcb-verdict role="status" aria-live="polite"></p>';
function buildCalcMarkdown(){
const tTxt=(box.querySelector('.lcb-title')?.textContent||'').trim();
const picks=[...box.querySelectorAll('.lcb-group')].map(g=>{
const k=(g.querySelector(':scope > span')?.textContent||'').trim();
const v=(g.querySelector('.lcb-pills button.is-on')?.textContent||'').trim();
return k&&v?(k+': '+v):v;
}).filter(Boolean).join(' | ');
const stats=[...box.querySelectorAll('.lcb-stat')].map(s=>(s.querySelector('small')?.textContent?.trim()||'')+': '+(s.querySelector('strong')?.textContent?.trim()||'')).join(' · ');
const verd=(box.querySelector('[data-lcb-verdict]')?.textContent||'').trim();
return'> [InfraAtlas Mental-Math · '+tTxt+'] '+picks+' => '+stats+(verd?' — '+verd:'');
}
function renderCalc(){
const isEnCalc=(typeof getInfraLang==='function'&&getInfraLang()==='en');
const specsMap=typeof getLiveCalcEnSpecs==='function'?getLiveCalcEnSpecs():null;
const enSpec=(isEnCalc&&specsMap)?specsMap[profile]:null;
const titleEl=box.querySelector('.lcb-title');
if(titleEl)titleEl.textContent=enSpec?enSpec.title:(isEnCalc?cfg.title.replace('⚡ 亲手拨动参数算账：','⚡ Interactive Back-of-Envelope Calculator: '):cfg.title);
const nBtn=box.querySelector('[data-lcb-note]'),cBtn=box.querySelector('[data-lcb-copy]'),rBtn=box.querySelector('[data-lcb-reset]');
if(nBtn)nBtn.textContent=isEnCalc?'📝 Add to Notes':'📝 记入笔记';
if(cBtn)cBtn.textContent=isEnCalc?'📋 Copy Calc':'📋 复制算账';
if(rBtn)rBtn.textContent=isEnCalc?'↺ Reset':'↺ 重置';
const grpEls=box.querySelectorAll('.lcb-group');
cfg.groups.forEach(([gk,gLabel,opts],gi)=>{
const eg=enSpec?.groups?.[gi];
const gSpan=grpEls[gi]?.querySelector(':scope > span');
if(gSpan)gSpan.textContent=eg?eg[1]:gLabel;
opts.forEach(([val,lbl],oi)=>{
const btn=grpEls[gi]?.querySelector('[data-lcb-v="'+val+'"]');
if(btn)btn.textContent=(eg&&eg[2]?.[oi]?.[1])?eg[2][oi][1]:lbl;
});
});
box.querySelectorAll('[data-lcb-k]').forEach(btn=>{
const on=state[btn.dataset.lcbK]===btn.dataset.lcbV;
btn.classList.toggle('is-on',on);
btn.setAttribute('aria-pressed',String(on));
});
const res=cfg.compute(state);
const enOut=enSpec?.verdict?enSpec.verdict(state,res):null;
const bar=box.querySelector('[data-lcb-bar]');
if(bar){bar.style.width=res.pct+'%';bar.dataset.tone=res.tone;}
const met=box.querySelector('[data-lcb-metrics]');
const finalMetrics=enOut?enSpec.metrics.map((mk,mi)=>[mk,enOut.vals[mi]]):res.metrics;
if(met)met.innerHTML=finalMetrics.map(([k,v])=>'<div class="lcb-stat"><small>'+escapeHTML(k)+'</small><strong>'+escapeHTML(v)+'</strong></div>').join('');
const vd=box.querySelector('[data-lcb-verdict]');
if(vd){vd.textContent=enOut?enOut.verdict:res.verdict;vd.dataset.tone=res.tone;}
}
box._syncCalcLang=renderCalc;
box.addEventListener('click',e=>{
if(e.target.closest('[data-lcb-reset]')){resetState();renderCalc();return;}
if(e.target.closest('[data-lcb-copy]')){
const enNow=(typeof getInfraLang==='function'&&getInfraLang()==='en');
const md=buildCalcMarkdown();
globalThis.__lastCopiedLiveCalc=md;
try{navigator.clipboard?.writeText?.(md)?.catch?.(()=>{});}catch{}
const cBtn=box.querySelector('[data-lcb-copy]');
if(cBtn){cBtn.textContent=enNow?'✓ Copied':'✓ 已复制';setTimeout(()=>{if(cBtn.isConnected)cBtn.textContent=(typeof getInfraLang==='function'&&getInfraLang()==='en')?'📋 Copy Calc':'📋 复制算账';},1400);}
toast?.(enNow?'Copied live Mental-Math calculation snapshot':'已复制当前实时算账快照');
return;
}
if(e.target.closest('[data-lcb-note]')){
const chId=typeof canonicalChapterFromPath==='function'&&typeof documentPathname==='function'?canonicalChapterFromPath(documentPathname()):'';
appendSnapshotToStudyNote(chId,buildCalcMarkdown(),box.querySelector('[data-lcb-note]'),'📝 记入笔记','📝 Add to Notes');
return;
}
const btn=e.target.closest('[data-lcb-k]');
if(!btn)return;
state[btn.dataset.lcbK]=btn.dataset.lcbV;
renderCalc();
},{signal});
renderCalc();
slot.replaceChildren(box);
}
function initChapterVideoTheater(article,chapterId,injected,signal){
const sceneId=chapterId&&chapterAnimatedScenes[chapterId];
const sec1=article?.querySelector('#section-1');
if(!sceneId||!sec1||typeof sec1.appendChild!=='function')return;
article.querySelectorAll('.chapter-video-card').forEach(el=>el.remove());
const isOv=/^S\d{2}$/.test(sceneId),isS3=/^[ACG](?:1[1-9]|[2-6]\d)$/.test(sceneId),isS2=/^[ACG](?:0[7-9]|10)$/.test(sceneId);
const seasonLabel=isOv?'全景串讲动画课':isS3?'第三季生产精讲课':isS2?'第二季系统进阶课':'第一季入门核心课';
const fullUrl=hostedPath('/courses/#'+sceneId+'/0');
const h1Text=(article.querySelector('h1')?.textContent||'本章核心机制').trim();
const plainSub=(typeof plainChapterGuides==='object'&&plainChapterGuides?.[chapterId]?.subtitle||'').replace(/`/g,'').trim();
const card=document.createElement('section');
card.className='chapter-video-card';
card.id='chapter-video-lesson';
card.setAttribute('aria-label','本章配套 16:9 配音动画视频剧场');
card.innerHTML='<div class="cvc-bar">'+
'<div class="cvc-meta"><span class="cvc-badge">🎬 16:9 配音视频课 · '+escapeHTML(sceneId)+'</span><strong>'+escapeHTML(seasonLabel)+'：边听边看 3 分钟吃透本章动态流转</strong></div>'+
'<a class="cvc-ext" href="'+escapeHTML(fullUrl)+'">全屏剧场 ↗</a></div>'+
'<div class="cvc-stage" data-cvc-stage>'+
'<button type="button" class="cvc-poster" data-cvc-play aria-label="在本页直接播放 '+escapeHTML(sceneId)+' 配音动画视频课">'+
'<span class="cvc-play-ring" aria-hidden="true">▶</span>'+
'<span class="cvc-poster-title">'+escapeHTML(h1Text)+'</span>'+
(plainSub?'<span class="cvc-poster-hook">💡 一眼看懂：'+escapeHTML(plainSub)+'</span>':'')+
'<span class="cvc-poster-sub">点击在当前页免跳转直接播放 · 真人感中文配音 + 16:9 流光动态图解 + 逐句大字幕</span>'+
'</button></div>';
card.querySelector('[data-cvc-play]')?.addEventListener('click',()=>{
const stage=card.querySelector('[data-cvc-stage]');
if(!stage)return;
stage.classList.add('is-playing');
const _langParam=(typeof getInfraLang==='function'&&getInfraLang()==='en')?'&lang=en':'';
const _dynUrl=hostedPath('/courses/?embed=1&autostart=1'+_langParam+'#'+sceneId+'/0');
stage.innerHTML='<iframe class="cvc-iframe" src="'+escapeHTML(_dynUrl)+'" title="'+escapeHTML(sceneId+' '+h1Text)+'" allow="autoplay; fullscreen"></iframe>';
},{signal});
const videoAnchor=article.querySelector(':scope > .chapter-calc-card')||article.querySelector(':scope > .chapter-qna-recap')||article.querySelector(':scope > details.article-case')||[...article.querySelectorAll(':scope > .article-section')].pop()||sec1;
videoAnchor.after(card);
injected.push(card);
}
function initChapterDeepWalkthrough(article,chapterId,injected){
const spec=chapterId&&chapterDeepWalkthroughs[chapterId];
const lastSec=article.querySelector(':scope > .chapter-qna-recap')||article.querySelector(':scope > details.article-case')||[...article.querySelectorAll(':scope > .article-section')].pop();
if(!spec||!lastSec||typeof lastSec.after!=='function')return;
article.querySelectorAll('.deep-walkthrough-section').forEach(el=>el.remove());
const sec=document.createElement('section');
sec.className='deep-walkthrough-section';
sec.setAttribute('aria-label',spec.title);
const pillarsHTML=spec.pillars.map(([k,v])=>'<div class="dw-pillar"><strong>'+escapeHTML(k)+'</strong><p>'+escapeHTML(v)+'</p></div>').join('');
const isEnNow=typeof getInfraLang==='function'&&getInfraLang()==='en';
sec.innerHTML='<div class="dw-head"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span class="dw-eyebrow">INDUSTRIAL END-TO-END DEEP DIVE · 工业级全链路深度精讲</span><div class="itw-head-actions"><button type="button" class="itw-reset-btn" data-dw-note>'+(isEnNow?'📝 Save Deep-Dive':'📝 记入本章笔记')+'</button><button type="button" class="itw-reset-btn" data-dw-copy>'+(isEnNow?'📋 Copy Deep-Dive':'📋 复制架构要点')+'</button></div></div><h3>'+escapeHTML(spec.title)+'</h3><p>'+escapeHTML(spec.lead)+'</p></div>'+
'<figure class="dw-figure">'+spec.svg+'<figcaption>图：工业界生产规格端到端数据流、模块边界与性能瓶颈全景对照</figcaption></figure>'+
'<div class="code-block"><div class="code-head"><span>'+escapeHTML(spec.codeTitle)+'</span><button type="button" data-copy-code data-zh-text="复制代码" aria-label="Copy '+escapeHTML(spec.codeTitle)+'">'+(isEnNow?'Copy':'复制代码')+'</button></div><pre><code>'+escapeHTML(spec.code)+'</code></pre></div>'+
'<div class="dw-pillars">'+pillarsHTML+'</div>';
sec.addEventListener('click',e=>{
const dn=e.target.closest('[data-dw-note]'),dc=e.target.closest('[data-dw-copy]');
if(!dn&&!dc)return;
const enNow=typeof getInfraLang==='function'&&getInfraLang()==='en';
const hTxt=(sec.querySelector('.dw-head h3')?.textContent||spec.title).trim();
const pTxt=(sec.querySelector('.dw-head p')?.textContent||spec.lead).trim();
const md='> [Industrial Deep-Dive · '+hTxt+'] '+pTxt;
if(dn){appendSnapshotToStudyNote(chapterId,md,dn,'📝 记入本章笔记','📝 Save Deep-Dive');return;}
globalThis.__lastCopiedDeepWalkthrough=md;
try{navigator.clipboard?.writeText?.(md)?.catch?.(()=>{});}catch{}
dc.textContent=enNow?'✓ Copied':'✓ 已复制';
setTimeout(()=>{if(dc.isConnected)dc.textContent=(typeof getInfraLang==='function'&&getInfraLang()==='en')?'📋 Copy Deep-Dive':'📋 复制架构要点';},1400);
toast?.(enNow?'Copied Industrial Deep-Dive summary':'已复制工业级全链路深度精讲要点');
});
const anchor=article.querySelector(':scope > .chapter-video-card')||lastSec;
anchor.after(sec);
initCodeBlockPolish?.(sec);
injected.push(sec);
}
function initChapterQuizCard(article,chapterId,injected,signal){
const anchor=article.querySelector(':scope > .chapter-connection');
const qList=chapterId&&typeof chapterQuizzes==='object'&&chapterQuizzes?chapterQuizzes[chapterId]:null;
if(!anchor||!Array.isArray(qList)||!qList.length||!qList[0]?.q||typeof anchor.before!=='function')return;
article.querySelectorAll('.chapter-quiz-card').forEach(el=>el.remove());
const readState=()=>{
const all=readStore('infraguide-quiz-state',{});
return(all&&typeof all==='object'&&!Array.isArray(all)&&all[chapterId]&&typeof all[chapterId]==='object')?all[chapterId]:{};
};
const saveChoice=(qIdx,optIdx)=>{
const all=readStore('infraguide-quiz-state',{});
const store=(all&&typeof all==='object'&&!Array.isArray(all))?all:{};
const ch=(store[chapterId]&&typeof store[chapterId]==='object')?store[chapterId]:{};
if(optIdx===null){delete store[chapterId];}
else{ch[qIdx]=optIdx;store[chapterId]=ch;}
writeStore('infraguide-quiz-state',store);
};
const card=document.createElement('section');
card.className='chapter-quiz-card';
card.id='chapter-scenario-quiz';
card.setAttribute('aria-label','本章实战情境诊断小测');
function render(){
const enQuiz=(typeof getInfraLang==='function'&&getInfraLang()==='en');
card.setAttribute('aria-label',enQuiz?'Chapter Production Scenario Diagnostic Quiz':'本章实战情境诊断小测');
const buildEnglishScenarioQuiz=getBuildEnglishScenarioQuiz();
const activeList=(enQuiz&&typeof buildEnglishScenarioQuiz==='function'&&buildEnglishScenarioQuiz(chapterId))||qList.map(item=>({
q:item.q,
opts:item.opts||item.options||[],
ans:typeof item.ans==='number'?item.ans:item.answer,
why:item.why||item.explain||''
}));
const cur=readState();
let answered=0,correct=0;
activeList.forEach((q,qi)=>{
if(typeof cur[qi]==='number'){answered++;if(cur[qi]===q.ans)correct++;}
});
const allRight=answered===activeList.length&&correct===activeList.length;
card.classList.toggle('is-cleared',allRight);
const badgeText=enQuiz
?(answered===0?activeList.length+' Scenarios · Click to Diagnose':(allRight?'🎉 Cleared '+correct+'/'+activeList.length:'Score '+correct+' / '+activeList.length))
:(answered===0?'共 '+activeList.length+' 题 · 点击选项即判分':(allRight?'🎉 全对通关 '+correct+'/'+activeList.length:'已答对 '+correct+' / '+activeList.length));
card.innerHTML='<div class="cqc-head"><div><span class="cqc-eyebrow">'+(enQuiz?'PRODUCTION INCIDENT & ARCHITECTURE DIAGNOSTIC':'SCENARIO DIAGNOSTIC · 现场情境二选一/三选一')+'</span><h2>'+(enQuiz?'🧪 Scenario Quiz: How Would You Diagnose These On-Call Trade-Offs?':'🧪 实战小测：如果线上今天就遇到这两个问题，你会怎么判？')+'</h2></div>'+
'<div class="cqc-head-right"><span class="cqc-score-pill" data-quiz-score>'+escapeHTML(badgeText)+'</span>'+(answered>0?'<button type="button" class="cqc-reset-btn" data-quiz-reset>'+(enQuiz?'↺ Reset':'↺ 重测')+'</button>':'')+'</div></div>'+
'<div class="cqc-list">'+activeList.map((q,qi)=>{
const chosen=typeof cur[qi]==='number'?cur[qi]:null;
const isAnswered=chosen!==null;
const isRight=chosen===q.ans;
return'<div class="quiz-q-block'+(isAnswered?' is-answered':'')+'" data-quiz-block="'+qi+'">'+
'<strong class="quiz-q-title"><span class="quiz-q-num">Q'+(qi+1)+'</span>'+formatLectureInline(q.q)+'</strong>'+
'<div class="quiz-opts" role="group" aria-label="Question '+(qi+1)+'">'+q.opts.map((opt,oi)=>{
let cls='quiz-opt-btn';
if(isAnswered){
if(oi===q.ans)cls+=' is-answer';
if(oi===chosen)cls+=(isRight?' is-correct':' is-wrong');
}
return'<button type="button" class="'+cls+'" data-quiz-q="'+qi+'" data-quiz-opt="'+oi+'" aria-pressed="'+(oi===chosen)+'"><span class="quiz-opt-letter">'+'ABCD'[oi]+'</span><span>'+formatLectureInline(opt)+'</span></button>';
}).join('')+'</div>'+
(isAnswered?'<div class="quiz-explain '+(isRight?'is-right':'is-hint')+'"><strong>'+(enQuiz?(isRight?'✅ Spot-On Engineering Diagnosis: ':'💡 Close — Correct Answer is '+'ABCD'[q.ans]+': '):(isRight?'✅ 判断一针见血！':'💡 差一点，正确选项是 '+'ABCD'[q.ans]+'：'))+'</strong><span>'+formatLectureInline(q.why)+'</span><div style="margin-top:8px"><button type="button" class="itw-reset-btn" data-quiz-note="'+qi+'">'+(enQuiz?'📝 Save Takeaway to Notes':'📝 记入本章笔记')+'</button></div></div>':'')+
'</div>';
}).join('')+'</div>';
}
card._syncQuizLang=render;
render();
anchor.before(card);
injected.push(card);
card.addEventListener('click',e=>{
if(e.target.closest('[data-quiz-reset]')){saveChoice(0,null);render();return;}
const qnBtn=e.target.closest('[data-quiz-note]');
if(qnBtn){
const qi=Number(qnBtn.dataset.quizNote);
const enQuiz=(typeof getInfraLang==='function'&&getInfraLang()==='en');
const buildEnglishScenarioQuiz=getBuildEnglishScenarioQuiz();
const activeList=(enQuiz&&typeof buildEnglishScenarioQuiz==='function'&&buildEnglishScenarioQuiz(chapterId))||qList.map(item=>({q:item.q,opts:item.opts||item.options||[],ans:typeof item.ans==='number'?item.ans:item.answer,why:item.why||item.explain||''}));
const qObj=activeList[qi];
if(qObj){
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\*\*([^*]+)\*\*/g,'$1').trim();
const md='> [InfraAtlas Scenario Quiz · Q'+(qi+1)+'] '+strip(qObj.q)+' => '+'ABCD'[qObj.ans]+'. '+strip(qObj.opts[qObj.ans])+' — '+strip(qObj.why);
appendSnapshotToStudyNote(chapterId,md,qnBtn,'📝 记入本章笔记','📝 Save Takeaway to Notes');
}
return;
}
const optBtn=e.target.closest('[data-quiz-opt]');
if(!optBtn)return;
const qi=Number(optBtn.dataset.quizQ),oi=Number(optBtn.dataset.quizOpt);
if(Number.isInteger(qi)&&Number.isInteger(oi)){saveChoice(qi,oi);render();card.querySelector('[data-quiz-q="'+qi+'"][data-quiz-opt="'+oi+'"]')?.focus({preventScroll:true});}
},{signal});
card.addEventListener('keydown',e=>{
if(e.altKey||e.ctrlKey||e.metaKey)return;
const blk=e.target?.closest?.('[data-quiz-block]');
if(!blk)return;
const opts=[...blk.querySelectorAll('[data-quiz-opt]')];
if(!opts.length)return;
const curIdx=opts.indexOf(e.target?.closest?.('[data-quiz-opt]'));
if((e.key==='ArrowDown'||e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowLeft')&&curIdx>=0){
e.preventDefault();
const next=(curIdx+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)+opts.length)%opts.length;
opts[next]?.focus({preventScroll:true});
return;
}
const k=String(e.key||'').toLowerCase();
const mapIdx={'1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3}[k];
if(typeof mapIdx==='number'&&mapIdx<opts.length){
e.preventDefault();
opts[mapIdx].click();
}
},{signal});
}
function initChapterMasteryCard(article,chapterId,injected,signal){
const anchor=article.querySelector(':scope > .chapter-connection');
const checkLabels=[...article.querySelectorAll('#self-check .checklist label')];
if(!anchor||!checkLabels.length||typeof anchor.before!=='function')return;
article.querySelectorAll('.chapter-mastery-card').forEach(el=>el.remove());
const items=checkLabels.map(lbl=>{
const inp=lbl.querySelector('input[data-check]');
return inp?{inp,text:lbl.textContent.trim()}:null;
}).filter(Boolean);
if(!items.length)return;
const hasExercise=Boolean(article.querySelector('#transfer-practice'));
const hasReview=Boolean(article.querySelector('.guided-review, #concept-path'));
const card=document.createElement('section');
card.className='chapter-mastery-card';
card.setAttribute('aria-label','本章核心通关自检与实战练习');
function syncCard(){
const isEnCard=(typeof getInfraLang==='function'&&getInfraLang()==='en');
card.setAttribute('aria-label',isEnCard?'Chapter Active-Recall Checkpoint & Practice':'本章核心通关自检与实战练习');
const doneCount=items.filter(x=>x.inp.checked).length;
const allCleared=doneCount===items.length;
card.classList.toggle('is-cleared',allCleared);
const badge=card.querySelector('[data-mastery-status]');
if(badge)badge.textContent=isEnCard
?(allCleared?'🎉 Chapter Cleared ('+doneCount+'/'+items.length+')':'Mastered '+doneCount+' / '+items.length)
:(allCleared?'🎉 已通关本章 ('+doneCount+'/'+items.length+')':'已掌握 '+doneCount+' / '+items.length);
card.querySelectorAll('[data-mastery-idx]').forEach((btn,idx)=>{
const on=Boolean(items[idx]?.inp.checked);
btn.classList.toggle('is-checked',on);
btn.setAttribute('aria-pressed',String(on));
});
}
card._syncMasteryLang=syncCard;
card.innerHTML='<div class="mastery-head"><div><span class="mastery-eyebrow">CHAPTER CHECKPOINT</span><h2>读完自测：不看正文，你能讲清这 '+items.length+' 件事吗？</h2></div><span class="mastery-status-pill" data-mastery-status></span></div>'+
'<div class="mastery-list">'+items.map((item,i)=>
'<button type="button" class="mastery-item" data-mastery-idx="'+i+'" aria-pressed="'+Boolean(item.inp.checked)+'"><span class="mastery-box" aria-hidden="true">✓</span><span class="mastery-text">'+escapeHTML(item.text)+'</span></button>'
).join('')+'</div>'+
'<div class="mastery-foot"><span>点击条目即可打卡保存 · 趁热打铁巩固吸收：</span><div class="mastery-actions">'+
(hasExercise?'<button type="button" data-mastery-open="exercise">✍️ 做一道迁移演算题 ↓</button>':'')+
(hasReview?'<button type="button" data-mastery-open="review">🎯 面试追问与概念复盘 ↓</button>':'')+
'<button type="button" data-mastery-open="probe">⚡ 物理微件 ↑</button>'+
'<button type="button" data-mastery-open="interview">🃏 本章抽卡盲测 ↗</button>'+
'<button type="button" data-mastery-open="toolkit">🧮 显存·容量速算尺</button>'+
'<button type="button" data-mastery-note>📝 记入本章笔记</button></div></div>';
anchor.before(card);
injected.push(card);
syncCard();
card.addEventListener('click',e=>{
const itemBtn=e.target.closest('[data-mastery-idx]');
if(itemBtn){
const target=items[Number(itemBtn.dataset.masteryIdx)]?.inp;
if(target){
target.checked=!target.checked;
target.dispatchEvent(new Event('change',{bubbles:true}));
syncCard();
}
return;
}
const mNote=e.target.closest('[data-mastery-note]');
if(mNote){
const doneNow=items.filter(x=>x.inp.checked).length;
const lines=[...card.querySelectorAll('[data-mastery-idx]')].map((b,i)=>(items[i]?.inp.checked?'[x] ':'[ ] ')+(b.querySelector('.mastery-text')?.textContent?.trim()||'')).join(' | ');
appendSnapshotToStudyNote(chapterId,'> [Active-Recall Checkpoints · '+doneNow+'/'+items.length+'] '+lines,mNote,'📝 记入本章笔记','📝 Save Checkpoints to Notes');
return;
}
const act=e.target.closest('[data-mastery-open]')?.dataset.masteryOpen;
if(!act)return;
if(act==='probe'){
const probeEl=article.querySelector('#chapter-tactile-probe, .inline-tactile-widget');
if(probeEl){
probeEl.scrollIntoView({behavior:'smooth',block:'center'});
probeEl.querySelector('input,button,[tabindex]')?.focus({preventScroll:true});
}
return;
}
if(act==='interview'){
const enIv=typeof getInfraLang==='function'&&getInfraLang()==='en';
location.assign(hostedPath('/interview/?chapter='+encodeURIComponent(chapterId||'')+'&deck=1'+(enIv?'&lang=en':'')));
return;
}
if(act==='toolkit'){
const isFrontier=/^(cpo-ocs-liquid-power|sched-ext-hugepages|serverless-wal-pageserver|cilium-ebpf-cell-architecture|mla-dualpipe-kv-pool|multimodal-computer-use-cascades)$/.test(chapterId||'');
const isCloud=/^(cloud|linux|virtual|concurrency|distributed-systems|vpc|network|tcp|training-storage|database|cache|storage|mysql|container|k8s|kubernetes-basics|scheduling|config|control-plane|serverless|message|delivery|terraform|gitops|iam|elasticity|slo|observability|incident|resilience)/.test(chapterId||'');
openInfraToolkitDialog?.(isFrontier?'frontier':isCloud?'cloud':'ai');
return;
}
const practice=article.querySelector('#chapter-practice');
if(practice)practice.open=true;
if(act==='exercise'){
article.querySelector('#transfer-practice')?.scrollIntoView({behavior:'smooth',block:'center'});
}else if(act==='review'){
const cr=article.querySelector('.concept-review');
if(cr)cr.open=true;
(article.querySelector('.guided-review')||cr||practice)?.scrollIntoView({behavior:'smooth',block:'center'});
}
},{signal});
card.addEventListener('keydown',e=>{
if(e.altKey||e.ctrlKey||e.metaKey)return;
const btns=[...card.querySelectorAll('[data-mastery-idx]')];
if(!btns.length)return;
const cur=btns.indexOf(e.target?.closest?.('[data-mastery-idx]'));
if((e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='Home'||e.key==='End')&&cur>=0){
e.preventDefault();
const next=e.key==='Home'?0:e.key==='End'?btns.length-1:(cur+(e.key==='ArrowDown'?1:-1)+btns.length)%btns.length;
btns[next]?.focus({preventScroll:true});
return;
}
if(/^[1-9]$/.test(e.key)&&cur>=0){
const pick=Number(e.key)-1;
if(pick<btns.length){e.preventDefault();btns[pick].click();btns[pick].focus({preventScroll:true});}
}
},{signal});
document.addEventListener('change',e=>{
if(e.target?.matches?.('#self-check input[data-check]'))syncCard();
},{signal});
}
function initChapterMicroSim(article,chapterId,injected,signal){
const simKey=chapterId&&chapterMicroSimMap[chapterId];
const sim=simKey&&microSimDefinitions[simKey]?.steps?microSimDefinitions[simKey]:null;
const lastSec=article.querySelector(':scope > .chapter-qna-recap')||article.querySelector(':scope > details.article-case')||[...article.querySelectorAll(':scope > .article-section')].pop();
if(!sim||!lastSec||typeof lastSec.after!=='function')return;
article.querySelectorAll('.micro-sim-card').forEach(el=>el.remove());
const deepSim=simKey&&deepMicroSimDefinitions[simKey]?.steps?deepMicroSimDefinitions[simKey]:null;
const box=document.createElement('section');
box.className='micro-sim-card';
box.id='chapter-sandbox';
box.setAttribute('aria-label',sim.title);
let idx=0,useDeep=false;
const activeSim=()=>useDeep&&deepSim?deepSim:sim;
const modeToggleHTML=deepSim
?'<div class="msim-mode-switch" role="group" aria-label="Simulation Tier"><button type="button" class="is-on" data-msim-mode="base" aria-pressed="true">🌱 基础推演</button><button type="button" data-msim-mode="deep" aria-pressed="false">⚡ 深水区推演</button></div>'
:'';
box.innerHTML='<div class="msim-head"><div><span class="msim-eyebrow">INTERACTIVE MECHANISM SANDBOX</span><strong data-msim-title>🎛️ '+escapeHTML(sim.title)+'</strong></div><div class="msim-head-right">'+modeToggleHTML+'<button type="button" class="msim-play-btn" data-msim-play aria-pressed="false">▶ 自动连播</button><button type="button" class="itw-reset-btn" data-msim-note>📝 记入笔记</button><button type="button" class="itw-reset-btn" data-msim-copy>📋 复制推演</button><span class="msim-pill" data-msim-badge></span></div></div>'+
'<div class="msim-tabs" role="tablist" data-msim-tabs></div>'+
'<div class="msim-body" id="msim-panel-'+escapeHTML(chapterId)+'" role="tabpanel" data-msim-body></div>';
const titleEl=box.querySelector('[data-msim-title]'),tabsEl=box.querySelector('[data-msim-tabs]'),badgeEl=box.querySelector('[data-msim-badge]'),bodyEl=box.querySelector('[data-msim-body]'),playBtn=box.querySelector('[data-msim-play]');
let playTimer=null;
const isEnSim=()=>typeof getInfraLang==='function'&&getInfraLang()==='en';
const currentSimObj=()=>{
if(isEnSim()){
const buildFn=getBuildEnglishMicroSim();
const enBuilt=typeof buildFn==='function'?buildFn(chapterId,useDeep&&Boolean(deepSim)):null;
if(enBuilt)return enBuilt;
}
return activeSim();
};
function stopPlay(){
if(playTimer){clearInterval(playTimer);playTimer=null;}
if(playBtn){playBtn.textContent=isEnSim()?'▶ Auto-Play':'▶ 自动连播';playBtn.setAttribute('aria-pressed','false');playBtn.classList.remove('is-playing');}
}
signal?.addEventListener?.('abort',stopPlay,{once:true});
function render(){
const enMode=isEnSim();
const cur=currentSimObj();
if(idx>=cur.steps.length)idx=0;
const st=cur.steps[idx];
if(titleEl)titleEl.textContent='🎛️ '+cur.title;
box.querySelectorAll('[data-msim-mode]').forEach(mb=>{
const isDp=mb.dataset.msimMode==='deep';
const active=isDp===useDeep;
mb.classList.toggle('is-on',active);
mb.setAttribute('aria-pressed',String(active));
mb.textContent=enMode?(isDp?'⚡ Deep-Dive Stress Test':'🌱 First-Principles Sim'):(isDp?'⚡ 深水区推演':'🌱 基础推演');
});
const mNoteBtn=box.querySelector('[data-msim-note]'),mCopyBtn=box.querySelector('[data-msim-copy]');
if(mNoteBtn)mNoteBtn.textContent=enMode?'📝 Add to Notes':'📝 记入笔记';
if(mCopyBtn)mCopyBtn.textContent=enMode?'📋 Copy Sim':'📋 复制推演';
if(playBtn&&!playTimer)playBtn.textContent=enMode?'▶ Auto-Play':'▶ 自动连播';
else if(playBtn&&playTimer)playBtn.textContent=enMode?'⏸ Pause':'⏸ 暂停连播';
if(tabsEl)tabsEl.innerHTML=cur.steps.map((s,i)=>'<button type="button" role="tab" id="msim-tab-'+escapeHTML(chapterId)+'-'+i+'" aria-controls="msim-panel-'+escapeHTML(chapterId)+'" tabindex="'+(i===idx?'0':'-1')+'" class="'+(i===idx?'active':'')+'" aria-selected="'+String(i===idx)+'" data-msim-step="'+i+'">'+escapeHTML(s.tab)+'</button>').join('');
if(bodyEl)bodyEl.setAttribute('aria-labelledby','msim-tab-'+chapterId+'-'+idx);
badgeEl.className='msim-pill tone-'+(st.badgeTone||'blue');
badgeEl.textContent=st.badge;
const pct=cur.steps.length>1?Math.round((idx/(cur.steps.length-1))*100):100;
const railHTML='<div class="msim-rail" aria-hidden="true"><div class="msim-rail-bar"><i style="width:'+pct+'%"></i></div><div class="msim-rail-nodes">'+
cur.steps.map((s,i)=>'<span class="msim-rail-node'+(i===idx?' is-cur':i<idx?' is-done':'')+'"><b>0'+(i+1)+'</b><small>'+escapeHTML(String(s.tab||'').replace(/^\d+[\s·.]*/,''))+'</small></span>').join('')+
'</div></div>';
bodyEl.innerHTML=railHTML+
'<p class="msim-summary">'+formatLectureInline(st.summary)+'</p>'+
'<div class="msim-slots">'+st.slots.map(([label,tone],si)=>(si?'<em class="msim-slot-arr" aria-hidden="true">→</em>':'')+'<span class="msim-slot slot-'+escapeHTML(tone)+'">'+escapeHTML(label)+'</span>').join('')+'</div>'+
'<div class="msim-metrics">'+st.metrics.map(([k,v])=>'<div class="msim-metric"><span>'+escapeHTML(k)+'</span><b>'+formatLectureInline(v)+'</b></div>').join('')+'</div>'+
'<div class="msim-foot">'+
(enMode
?'<div class="msim-legend" aria-label="Legend"><span><i class="dot-new"></i>Active / Write</span><span><i class="dot-read"></i>Read / Flow</span><span><i class="dot-shared"></i>Verified / Cached</span><span><i class="dot-err"></i>Bottleneck / Fault</span></div>'+
'<div class="msim-stepper"><button type="button" data-msim-nav="-1"'+(idx===0?' disabled':'')+'>← Prev Step</button><em>'+(idx+1)+' / '+cur.steps.length+'</em><button type="button" class="primary" data-msim-nav="1">'+(idx===cur.steps.length-1?'↺ Replay Sim':'Next Step →')+'</button></div>'
:'<div class="msim-legend" aria-label="图例说明"><span><i class="dot-new"></i>新建/激活</span><span><i class="dot-read"></i>读取/流转</span><span><i class="dot-shared"></i>达标/复用</span><span><i class="dot-err"></i>瓶颈/异常</span></div>'+
'<div class="msim-stepper"><button type="button" data-msim-nav="-1"'+(idx===0?' disabled':'')+'>← 上一步</button><em>'+(idx+1)+' / '+cur.steps.length+'</em><button type="button" class="primary" data-msim-nav="1">'+(idx===cur.steps.length-1?'↺ 重头再看':'下一步推演 →')+'</button></div>')+
'</div>';
}
function buildMsimMarkdown(){
const cur=currentSimObj();
const st=cur.steps[idx]||cur.steps[0];
const tier=useDeep?(isEnSim()?'Deep-Dive':'深水区'):(isEnSim()?'First-Principles':'基础');
const met=(st.metrics||[]).map(([k,v])=>k+': '+String(v).replace(/<[^>]+>/g,'')).join(' · ');
return'> [InfraAtlas Sandbox ('+tier+') · '+cur.title+' · '+(st.tab||('Step '+(idx+1)))+'] '+String(st.summary||'').replace(/`+/g,'`')+(met?' => '+met:'');
}
box._syncSimLang=render;
box.addEventListener('click',e=>{
if(e.target.closest('[data-msim-copy]')){
const enNow=isEnSim();
const md=buildMsimMarkdown();
globalThis.__lastCopiedMicroSim=md;
try{navigator.clipboard?.writeText?.(md)?.catch?.(()=>{});}catch{}
const cBtn=box.querySelector('[data-msim-copy]');
if(cBtn){cBtn.textContent=enNow?'✓ Copied':'✓ 已复制';setTimeout(()=>{if(cBtn.isConnected)cBtn.textContent=isEnSim()?'📋 Copy Sim':'📋 复制推演';},1400);}
toast?.(enNow?'Copied current sandbox step snapshot':'已复制当前交互沙盘推演快照');
return;
}
if(e.target.closest('[data-msim-note]')){
appendSnapshotToStudyNote(chapterId,buildMsimMarkdown(),box.querySelector('[data-msim-note]'),'📝 记入笔记','📝 Add to Notes');
return;
}
const mBtn=e.target.closest('[data-msim-mode]');
if(mBtn){stopPlay();useDeep=mBtn.dataset.msimMode==='deep';idx=0;render();return;}
if(e.target.closest('[data-msim-play]')){
if(playTimer){stopPlay();return;}
playBtn.textContent=isEnSim()?'⏸ Pause':'⏸ 暂停连播';
playBtn.setAttribute('aria-pressed','true');
playBtn.classList.add('is-playing');
playTimer=setInterval(()=>{idx=(idx+1)%currentSimObj().steps.length;render();},2500);
return;
}
const navBtn=e.target.closest('[data-msim-nav]');
if(navBtn){
stopPlay();
const d=Number(navBtn.dataset.msimNav),len=currentSimObj().steps.length;
idx=d>0?(idx+1)%len:Math.max(0,idx-1);
render();
return;
}
const btn=e.target.closest('[data-msim-step]');
if(btn){stopPlay();idx=Number(btn.dataset.msimStep);render();}
},{signal});
tabsEl?.addEventListener('keydown',e=>{
const len=currentSimObj().steps.length;
if(!len)return;
let nextIdx=-1;
if(e.key==='ArrowRight'||e.key==='ArrowDown')nextIdx=(idx+1)%len;
else if(e.key==='ArrowLeft'||e.key==='ArrowUp')nextIdx=(idx-1+len)%len;
else if(e.key==='Home')nextIdx=0;
else if(e.key==='End')nextIdx=len-1;
if(nextIdx>=0){
e.preventDefault();
stopPlay();
idx=nextIdx;
render();
tabsEl.querySelector('[data-msim-step="'+idx+'"]')?.focus({preventScroll:true});
}
},{signal});
render();
const mainSecs=[...article.querySelectorAll('.article-section[id^="section-"]')];
const midAnchor=(article.dataset.unifiedBook==='1'&&mainSecs.length>=4)?mainSecs[mainSecs.length>=6?2:1]:null;
const anchor=midAnchor||article.querySelector(':scope > .deep-walkthrough-section')||article.querySelector(':scope > .chapter-video-card')||lastSec;
anchor.after(box);
injected.push(box);
}
function initChapterInterviewPitchCard(article,signal){
if(!article||typeof document.createElement!=='function')return;
const chId=typeof canonicalChapterFromPath==='function'&&typeof documentPathname==='function'?canonicalChapterFromPath(documentPathname()):null;
const eds=getInfraEnglishEditions?.();
const ed=chId?((eds&&typeof eds==='object'&&eds[chId])||globalThis.__infraChapterEnPitches?.[chId]||null):null;
if(!ed||!ed.interviewPitchEn?.pitchEn||article.querySelector('.en-interview-card'))return;
const card=document.createElement('details');
card.className='en-interview-card';
const isEnPitch=typeof getInfraLang==='function'&&getInfraLang()==='en';
if(isEnPitch)card.open=true;
const termsHTML=(ed.termsEn||[]).map(([zhT,enT,defT])=>
'<div class="eic-term-item"><div class="eic-term-pair"><span class="eic-term-en">'+escapeHTML(enT)+'</span><span class="eic-term-zh">'+escapeHTML(zhT)+'</span></div><p class="eic-term-def">'+escapeHTML(defT)+'</p></div>'
).join('');
const drillHref=hostedPath('/interview/?chapter='+encodeURIComponent(chId)+(isEnPitch?'&lang=en':''));
const chIvCnt=Number(globalThis.__infraChapterIvCounts?.[chId]||0);
card.innerHTML=
'<summary><span class="eic-sum-left"><span class="eic-pill">BILINGUAL · INTERVIEW PITCH</span><span>🎤 中英核心术语对照 &amp; System Design 英文面试表达卡</span></span><span class="eic-toggle-hint">展开 60 秒英文面试回答 ▾</span></summary>'+
'<div class="eic-body"><div class="eic-pitch-box">'+
'<p class="eic-q">Q: '+escapeHTML(ed.interviewPitchEn.questionEn||('How would you architect and reason about '+ed.titleEn+'?'))+'</p>'+
'<p class="eic-pitch">"'+escapeHTML(ed.interviewPitchEn.pitchEn)+'"</p>'+
(ed.interviewPitchEn.pitfallsEn?'<p class="eic-pitfall"><strong>⚠️ Follow-Up Trap &amp; Defense:</strong> '+escapeHTML(ed.interviewPitchEn.pitfallsEn)+'</p>':'')+
'<div class="eic-actions">'+
'<button type="button" class="eic-act-btn" data-eic-copy>📋 Copy English Pitch</button>'+
'<button type="button" class="eic-act-btn" data-eic-note>'+(isEnPitch?'📝 Save Pitch to Notes':'📝 记入本章笔记')+'</button>'+
'<button type="button" class="eic-act-btn" data-eic-speak>🔊 Listen (en-US)</button>'+
'<a class="eic-act-btn" data-eic-drill data-eic-chapter="'+escapeHTML(chId)+'" data-eic-cnt="'+chIvCnt+'" href="'+escapeHTML(drillHref)+'" title="'+(isEnPitch?'Shortcut: I':'快捷键：I')+'" style="text-decoration:none;display:inline-flex;align-items:center">'+(isEnPitch?(chIvCnt?'🃏 Drill All '+chIvCnt+' Chapter Q&amp;As →':'🃏 Drill Chapter Q&amp;As →'):(chIvCnt?'🃏 抽测本章全部 '+chIvCnt+' 道面试真题 →':'🃏 本章面试真题抽测 →'))+'</a>'+
'<button type="button" class="eic-act-btn" data-eic-full-en>'+(isEnPitch?'🌐 Switch Back to Chinese View':'🌐 Switch Page to Full EN View')+'</button>'+
'</div></div>'+(termsHTML?'<div class="eic-terms-grid">'+termsHTML+'</div>':'')+'</div>';
card.querySelector('[data-eic-copy]')?.addEventListener('click',e=>{
const btn=e.currentTarget;
try{navigator.clipboard?.writeText?.(ed.interviewPitchEn.pitchEn)?.catch?.(()=>{});}catch{}
btn.textContent='✅ Copied!';
setTimeout(()=>{btn.textContent='📋 Copy English Pitch';},1600);
},{signal});
card.querySelector('[data-eic-note]')?.addEventListener('click',e=>{
const btn=e.currentTarget;
const qTxt=ed.interviewPitchEn.questionEn||('How would you architect and reason about '+ed.titleEn+'?');
const trap=ed.interviewPitchEn.pitfallsEn?(' · Follow-Up Trap: '+ed.interviewPitchEn.pitfallsEn):'';
const md='> [InfraAtlas 60s Pitch · '+chId+'] Q: '+qTxt+' — "'+ed.interviewPitchEn.pitchEn+'"'+trap;
appendSnapshotToStudyNote(chId,md,btn,'📝 记入本章笔记','📝 Save Pitch to Notes');
},{signal});
card.querySelector('[data-eic-speak]')?.addEventListener('click',e=>{
const btn=e.currentTarget;
if(typeof SpeechSynthesisUtterance!=='function'||!window.speechSynthesis)return;
try{
window.speechSynthesis.cancel();
const u=new SpeechSynthesisUtterance(ed.interviewPitchEn.pitchEn);
u.lang='en-US';u.rate=1.02;
u.onend=()=>{btn.textContent='🔊 Listen (en-US)';};
btn.textContent='⏹ Speaking...';
window.speechSynthesis.speak(u);
}catch{}
},{signal});
card.querySelector('[data-eic-full-en]')?.addEventListener('click',()=>{
if(typeof setInfraLang==='function')setInfraLang((typeof getInfraLang==='function'&&getInfraLang()==='en')?'zh':'en');
},{signal});
const lead=article.querySelector('.chapter-human-lead')||article.querySelector('h1');
if(lead?.after)lead.after(card);
signal?.addEventListener('abort',()=>card.remove(),{once:true});
}
function initUnifiedChapterTailSections(article,chapterId,injected,signal){
const guide=chapterId&&plainChapterGuides?plainChapterGuides[chapterId]:null;
if(!guide)return;
const endAnchor=article.querySelector(':scope > details.article-case')||[...article.querySelectorAll(':scope > .article-section')].pop();
const calcProfile=(()=>{
const agentSet=new Set(['mcp-protocol','agent-runtime','agent-memory','agent-retrieval','agent-observability','agent-evaluation','durable-workflows','agent-security','agent-sandbox','agent-recovery','kairo-practice','tool-gateway-discovery','context-cache-compaction','subagent-browser-harness','multimodal-computer-use-cascades']);
const hwSet=new Set(['cpu-cache-numa-cxl','tpu-npu-accelerators','pcie-nvme-media','nvlink-rdma-fabric','firecracker-microvm','cpo-ocs-liquid-power']);
const aidataSet=new Set(['ai-data-curation-dedup','ai-data-mixing-packing','ai-synthetic-data','ai-multimodal-flywheel','megascale-goodput']);
const vramSet=new Set(['gpu-memory','distributed-training','ddp-code','tensor-parallel-math','checkpoint-recovery','rl-post-training','ppo-dpo-grpo','rl-rollout-engine','rl-verifier-sandbox','training-lab','training-performance','training-platform','kubernetes-training','gpu-scheduling','autograd-training']);
const kvSet=new Set(['llm-gateway-routing','mla-dualpipe-kv-pool','model-serving','inference-performance','quantization-serving','speculative-decoding','attention-mechanics','position-encoding','moe-routing','transformer-model','transformer-block','tokenization-embedding','ai-lifecycle','gpu-execution','roofline-model','flash-attention-io','operator-profiling','gpu-cluster']);
const cloudSet=new Set(['k8s-autoscaling','elasticity','scheduling-resources','k8s-workloads','resilience','slo','cloud-compute','serverless-execution','cloud-service-lab','production-readiness','virtual-memory-oom','concurrency-pools','distributed-systems','sched-ext-hugepages']);
const storageSet=new Set(['lsm-columnar-storage','vector-hybrid-search','serverless-wal-pageserver','database-index-locks','mysql-recovery','mysql-replication','cache-consistency','storage-recovery','training-storage','k8s-storage','message-delivery','data-pipeline']);
const netSet=new Set(['io-uring-ebpf','cilium-ebpf-cell-architecture','linux-resource','vpc-network','network-diagnosis','tcp-event-loop','k8s-networking','container-runtime','cloud-overview']);
const govSet=new Set(['control-plane-consensus','kubernetes-basics','config-secrets','delivery','terraform-state','gitops-reconciliation','iam-security','observability','incident']);
const ncclSet=new Set(['training-communication','multinode-lab']);
if(chapterId==='cpo-ocs-liquid-power')return'cpo-liquid-rack';
if(chapterId==='sched-ext-hugepages'||chapterId==='serverless-wal-pageserver')return'sched-hugepages-wal';
if(chapterId==='cilium-ebpf-cell-architecture')return'cilium-cells-maglev';
if(chapterId==='mla-dualpipe-kv-pool'||chapterId==='multimodal-computer-use-cascades')return'mla-cascade-frontier';
if(chapterId==='lsm-columnar-storage'||chapterId==='vector-hybrid-search')return'vector-lsm-ledger';
if(chapterId==='io-uring-ebpf'||chapterId==='firecracker-microvm')return'kernel-iouring-ebpf';
if(hwSet.has(chapterId))return'hw-fabric';
if(aidataSet.has(chapterId))return'ai-data-goodput';
if(agentSet.has(chapterId))return'agent-gateway';
if(vramSet.has(chapterId))return'vram-train';
if(kvSet.has(chapterId))return'kv-serving';
if(cloudSet.has(chapterId))return'cloud-capacity';
if(storageSet.has(chapterId))return'storage-db';
if(netSet.has(chapterId))return'net-latency';
if(govSet.has(chapterId))return'control-governance';
if(ncclSet.has(chapterId))return'nccl-comm';
return'cloud-capacity';
})();
article.querySelectorAll(':scope > .chapter-calc-card, :scope > .chapter-qna-recap').forEach(el=>el.remove());
if(guide.calcTitle&&Array.isArray(guide.calcHeaders)&&Array.isArray(guide.calcRows)&&endAnchor?.after){
const calcCard=document.createElement('section');
calcCard.className='chapter-calc-card';
calcCard.id='chapter-mental-math';
calcCard.setAttribute('aria-label','本章心算对比账本');
const thead='<thead><tr>'+guide.calcHeaders.map(h=>'<th>'+formatLectureInline(h)+'</th>').join('')+'</tr></thead>';
const tbody='<tbody>'+guide.calcRows.map(r=>'<tr>'+r.map(c=>'<td>'+formatLectureInline(c)+'</td>').join('')+'</tr>').join('')+'</tbody>';
calcCard.innerHTML='<div class="ccc-head"><span class="cfs-eyebrow">MENTAL MATH · 算笔明白账</span><h2>🧮 '+escapeHTML(guide.calcTitle)+'</h2>'+(guide.calcIntro?'<p>'+formatLectureInline(guide.calcIntro)+'</p>':'')+'</div>'+
'<div class="live-calc-slot" data-live-calc-slot></div>'+
'<div class="table-wrap">'+('<table>'+thead+tbody+'</table>')+'</div>'+
(guide.calcTakeaway?'<div class="pg-takeaway"><b>🎯 一句话抓住本质：</b>'+formatLectureInline(guide.calcTakeaway)+'</div>':'');
endAnchor.after(calcCard);
injected.push(calcCard);
if(calcProfile){
const slot=calcCard.querySelector('[data-live-calc-slot]');
mountLiveChapterCalculator(slot,calcProfile,signal);
}
}
if(Array.isArray(guide.qna)&&guide.qna.length){
const recap=document.createElement('section');
recap.className='chapter-qna-recap';
recap.setAttribute('aria-label','本章核心追问与避坑复盘');
recap.innerHTML='<div class="cqr-head-row"><div class="cqr-head"><span class="cqr-eyebrow">QUICK RECAP · 读完回味</span><h2>💬 合上书本前，这 3 个关键追问你能答上来吗？</h2></div><button type="button" class="cqr-mask-btn" data-qna-mask-toggle aria-pressed="false">🙈 遮住答案先自测</button></div>'+
'<div class="pg-qna-list">'+guide.qna.map(([q,a],qi)=>'<div class="pg-qna-card"><strong>💬 '+formatLectureInline(q)+'</strong><p class="pg-qna-ans">'+formatLectureInline(a)+'</p><div style="display:flex;gap:8px;align-items:center;margin-top:8px"><button type="button" class="pg-qna-peek" hidden>👁️ 点击揭晓答案</button><button type="button" class="itw-reset-btn" data-qna-note="'+qi+'">📝 记入本章笔记</button></div></div>').join('')+'</div>';
const qnaAnchor=article.querySelector(':scope > .chapter-calc-card')||endAnchor;
if(qnaAnchor?.after){qnaAnchor.after(recap);injected.push(recap);}
const maskBtn=recap.querySelector('[data-qna-mask-toggle]');
let masked=false;
const syncQnaMaskLang=()=>{
const enQ=(typeof getInfraLang==='function'&&getInfraLang()==='en');
if(maskBtn)maskBtn.textContent=masked?(enQ?'👁️ Reveal All Answers':'👁️ 展开全部答案'):(enQ?'🙈 Mask Answers for Self-Test':'🙈 遮住答案先自测');
recap.querySelectorAll('.pg-qna-peek').forEach(p=>{p.textContent=enQ?'👁️ Click to Reveal Answer':'👁️ 点击揭晓答案';});
recap.querySelectorAll('[data-qna-note]').forEach(b=>{b.textContent=enQ?'📝 Save Q&A to Notes':'📝 记入本章笔记';});
};
recap._syncQnaMaskLang=syncQnaMaskLang;
maskBtn?.addEventListener('click',()=>{
masked=!masked;
maskBtn.setAttribute('aria-pressed',String(masked));
syncQnaMaskLang();
recap.querySelectorAll('.pg-qna-card').forEach(c=>{
c.classList.toggle('is-masked',masked);
const peek=c.querySelector('.pg-qna-peek');
if(peek)peek.hidden=!masked;
});
},{signal});
syncQnaMaskLang();
recap.addEventListener('click',e=>{
const qNote=e.target.closest('[data-qna-note]');
if(qNote){
const card=qNote.closest('.pg-qna-card');
const qTxt=(card?.querySelector('strong')?.textContent||'').replace(/^💬\s*/,'').trim();
const aTxt=(card?.querySelector('.pg-qna-ans')?.textContent||'').trim();
if(qTxt&&aTxt)appendSnapshotToStudyNote(chapterId,'> [Quick Recap Q&A] '+qTxt+' => '+aTxt,qNote,'📝 记入本章笔记','📝 Save Q&A to Notes');
return;
}
const peek=e.target.closest('.pg-qna-peek');
if(!peek)return;
const card=peek.closest('.pg-qna-card');
card?.classList.remove('is-masked');
peek.hidden=true;
},{signal});
}
const lead=article.querySelector('.chapter-human-lead');
const hasSpeech=typeof window!=='undefined'&&'speechSynthesis'in window&&typeof SpeechSynthesisUtterance!=='undefined';
if(lead&&hasSpeech&&!lead.dataset.ttsBound){
lead.dataset.ttsBound='1';
const listenBtn=lead.querySelector('[data-chl-listen]'),ttsBar=lead.querySelector('[data-tts-bar]'),ttsStatus=lead.querySelector('[data-tts-status]');
const isTtsEn=()=>typeof getInfraLang==='function'&&getInfraLang()==='en';
const rates=[1,1.25,1.5];
let rateIdx=0,pIdx=0,paused=false,active=false,paras=[];
const clearHi=()=>article.querySelectorAll('.is-speaking-para').forEach(el=>el.classList.remove('is-speaking-para'));
const stopTTS=()=>{
active=false;paused=false;
try{window.speechSynthesis.cancel();}catch{}
clearHi();
if(ttsBar)ttsBar.hidden=true;
if(listenBtn)listenBtn.textContent=isTtsEn()?'🎧 Listen':'🎧 听本章朗读';
};
const speakCurrent=()=>{
if(!active||pIdx>=paras.length){stopTTS();return;}
const enNow=isTtsEn();
clearHi();
const el=paras[pIdx];
el.classList.add('is-speaking-para');
const rect=el.getBoundingClientRect();
if(rect.top<90||rect.bottom>window.innerHeight-60)el.scrollIntoView({behavior:'smooth',block:'center'});
if(ttsStatus)ttsStatus.textContent=enNow?('🎧 Speaking paragraph '+(pIdx+1)+' / '+paras.length):('🎧 正在朗读第 '+(pIdx+1)+' / '+paras.length+' 段');
const u=new SpeechSynthesisUtterance(el.textContent||'');
u.lang=enNow?'en-US':'zh-CN';
u.rate=rates[rateIdx];
u.onend=()=>{if(active&&!paused){pIdx++;speakCurrent();}};
u.onerror=()=>stopTTS();
try{window.speechSynthesis.cancel();window.speechSynthesis.speak(u);}catch{stopTTS();}
};
listenBtn?.addEventListener('click',()=>{
if(active){stopTTS();return;}
const enNow=isTtsEn();
paras=enNow?[...article.querySelectorAll('.sec-en-prose-block > .sec-en-gist, .sec-en-prose-block > .sec-en-para')]:[];
if(!paras.length)paras=[...article.querySelectorAll('.sec-human-prose > p')];
if(!paras.length)return;
active=true;paused=false;pIdx=0;
if(ttsBar)ttsBar.hidden=false;
listenBtn.textContent=enNow?'⏹ Stop Audio':'⏹ 退出朗读';
const tBtn=ttsBar?.querySelector('[data-tts-act="toggle"]'),nBtn=ttsBar?.querySelector('[data-tts-act="next"]'),sBtn=ttsBar?.querySelector('[data-tts-act="stop"]');
if(tBtn)tBtn.textContent=enNow?'⏸ Pause':'⏸ 暂停';
if(nBtn)nBtn.textContent=enNow?'⏭ Next':'⏭ 下一段';
if(sBtn)sBtn.textContent=enNow?'⏹ Stop':'⏹ 停止';
speakCurrent();
},{signal});
ttsBar?.addEventListener('click',e=>{
const act=e.target.closest('[data-tts-act]')?.dataset.ttsAct;
if(!act)return;
if(act==='stop'){stopTTS();return;}
if(act==='next'){paused=false;pIdx++;speakCurrent();return;}
if(act==='rate'){
rateIdx=(rateIdx+1)%rates.length;
e.target.textContent=rates[rateIdx].toFixed(rates[rateIdx]===1?1:2).replace(/0$/,'')+'x';
if(active&&!paused)speakCurrent();
return;
}
if(act==='toggle'){
if(!active)return;
const enNow=isTtsEn();
if(!paused){paused=true;try{window.speechSynthesis.pause();}catch{}e.target.textContent=enNow?'▶ Resume':'▶ 继续';if(ttsStatus)ttsStatus.textContent=enNow?('⏸ Paused ('+(pIdx+1)+' / '+paras.length+')'):('⏸ 已暂停（第 '+(pIdx+1)+' / '+paras.length+' 段）');}
else{paused=false;try{window.speechSynthesis.resume();}catch{}e.target.textContent=enNow?'⏸ Pause':'⏸ 暂停';if(ttsStatus)ttsStatus.textContent=enNow?('🎧 Speaking paragraph '+(pIdx+1)+' / '+paras.length):('🎧 正在朗读第 '+(pIdx+1)+' / '+paras.length+' 段');}
}
},{signal});
signal?.addEventListener('abort',()=>{stopTTS();delete lead.dataset.ttsBound;},{once:true});
}
}
function mountChapterTailWidgets(article,chapterId,injected,signal){
if(!article||!chapterId)return;
const isUnified=article.dataset.unifiedBook==='1';
if(isUnified)initUnifiedChapterTailSections(article,chapterId,injected,signal);
initChapterMicroSim(article,chapterId,injected,signal);
initChapterInterviewPitchCard(article,signal);
initChapterVideoTheater(article,chapterId,injected,signal);
initChapterDeepWalkthrough(article,chapterId,injected);
initChapterQuizCard(article,chapterId,injected,signal);
initChapterMasteryCard(article,chapterId,injected,signal);
const dw=article.querySelector(':scope > .deep-walkthrough-section');
if(dw&&isUnified&&typeof dw.before==='function'){
article.querySelectorAll(':scope > .chapter-advanced-drawer').forEach(el=>el.remove());
const adv=document.createElement('details');
adv.className='chapter-advanced-drawer';
adv.innerHTML='<summary>🏗️ 展开工业级架构规格对照与底层张量参数映射</summary>';
const appendixAnchor=article.querySelector(':scope > .guided-contract')||article.querySelector(':scope > #chapter-practice')||article.querySelector(':scope > .chapter-further');
if(appendixAnchor?.before)appendixAnchor.before(adv);
else dw.before(adv);
adv.appendChild(dw);
injected.push(adv);
}
}
const INLINE_TACTILE_CHAPTER_MAP={
'position-encoding':['rope-phase-dial',2],
'mla-dualpipe-kv-pool':['rope-phase-dial',2],
'transformer-block':['rope-phase-dial',2],
'tokenization-embedding':['rope-phase-dial',2],
'attention-mechanics':['packed-causal-mask',2],
'transformer-model':['packed-causal-mask',4],
'ai-data-mixing-packing':['packed-causal-mask',3],
'autograd-training':['packed-causal-mask',2],
'ai-data-curation-dedup':['packed-causal-mask',3],
'cpu-cache-numa-cxl':['cacheline-false-sharing',2],
'concurrency-pools':['cacheline-false-sharing',2],
'operator-profiling':['cacheline-false-sharing',2],
'pcie-nvme-media':['cacheline-false-sharing',2],
'io-uring-ebpf':['cacheline-false-sharing',2],
'tcp-event-loop':['cacheline-false-sharing',2],
'sched-ext-hugepages':['pagetable-hugepage-slicer',2],
'virtual-memory-oom':['pagetable-hugepage-slicer',2],
'linux-resource':['pagetable-hugepage-slicer',3],
'container-runtime':['pagetable-hugepage-slicer',2],
'firecracker-microvm':['pagetable-hugepage-slicer',3],
'serverless-wal-pageserver':['wal-pageserver-lsn',3],
'mysql-recovery':['wal-pageserver-lsn',2],
'lsm-columnar-storage':['wal-pageserver-lsn',2],
'database-index-locks':['wal-pageserver-lsn',2],
'mysql-replication':['wal-pageserver-lsn',2],
'vector-hybrid-search':['rag-rrf-token-budget',4],
'cilium-ebpf-cell-architecture':['maglev-shuffle-ring',6],
'k8s-networking':['maglev-shuffle-ring',2],
'resilience':['maglev-shuffle-ring',3],
'kubernetes-basics':['maglev-shuffle-ring',2],
'llm-gateway-routing':['maglev-shuffle-ring',2],
'elasticity':['maglev-shuffle-ring',2],
'slo':['slo-burn-critical-path',2],
'cpo-ocs-liquid-power':['cpo-power-step-cdu',4],
'nvlink-rdma-fabric':['cpo-power-step-cdu',5],
'gpu-cluster':['cpo-power-step-cdu',2],
'megascale-goodput':['cpo-power-step-cdu',2],
'multimodal-computer-use-cascades':['som-verifier-cascade',6],
'agent-runtime':['som-verifier-cascade',3],
'subagent-browser-harness':['som-verifier-cascade',4],
'mcp-protocol':['som-verifier-cascade',2],
'tool-gateway-discovery':['som-verifier-cascade',2],
'context-cache-compaction':['som-verifier-cascade',2],
'agent-security':['som-verifier-cascade',2],
'agent-sandbox':['som-verifier-cascade',2],
'agent-evaluation':['som-verifier-cascade',2],
'roofline-model':['roofline-ridge-probe',2],
'gpu-execution':['roofline-ridge-probe',3],
'tpu-npu-accelerators':['roofline-ridge-probe',2],
'inference-performance':['roofline-ridge-probe',2],
'quantization-serving':['roofline-ridge-probe',2],
'speculative-decoding':['roofline-ridge-probe',2],
'model-serving':['roofline-ridge-probe',2],
'moe-routing':['roofline-ridge-probe',2],
'flash-attention-io':['sram-flash-tiling',2],
'gpu-memory':['sram-flash-tiling',3],
'tensor-parallel-math':['sram-flash-tiling',2],
'distributed-training':['sram-flash-tiling',2],
'ddp-code':['sram-flash-tiling',2],
'training-communication':['sram-flash-tiling',2],
'training-performance':['sram-flash-tiling',2],
'control-plane-consensus':['raft-lease-fencing',3],
'distributed-systems':['raft-lease-fencing',3],
'durable-workflows':['raft-lease-fencing',2],
'agent-recovery':['raft-lease-fencing',2],
'terraform-state':['raft-lease-fencing',2],
'gitops-reconciliation':['raft-lease-fencing',2],
'storage-recovery':['raft-lease-fencing',2],
'message-delivery':['raft-lease-fencing',2],
'cache-consistency':['raft-lease-fencing',2],
'ppo-dpo-grpo':['grpo-advantage-group',3],
'rl-post-training':['grpo-advantage-group',2],
'rl-rollout-engine':['grpo-advantage-group',2],
'rl-verifier-sandbox':['grpo-advantage-group',2],
'ai-synthetic-data':['grpo-advantage-group',3],
'cloud-overview':['littles-law-autoscaler',2],
'cloud-compute':['littles-law-autoscaler',2],
'k8s-workloads':['littles-law-autoscaler',3],
'scheduling-resources':['littles-law-autoscaler',2],
'k8s-autoscaling':['littles-law-autoscaler',2],
'serverless-execution':['littles-law-autoscaler',3],
'gpu-scheduling':['littles-law-autoscaler',2],
'kubernetes-training':['littles-law-autoscaler',2],
'training-platform':['littles-law-autoscaler',2],
'cloud-service-lab':['littles-law-autoscaler',2],
'vpc-network':['slo-burn-critical-path',2],
'network-diagnosis':['slo-burn-critical-path',3],
'observability':['slo-burn-critical-path',2],
'incident':['slo-burn-critical-path',2],
'delivery':['slo-burn-critical-path',3],
'config-secrets':['slo-burn-critical-path',2],
'iam-security':['slo-burn-critical-path',2],
'ai-lifecycle':['slo-burn-critical-path',3],
'agent-observability':['slo-burn-critical-path',2],
'production-readiness':['slo-burn-critical-path',2],
'agent-retrieval':['rag-rrf-token-budget',3],
'agent-memory':['rag-rrf-token-budget',2],
'kairo-practice':['rag-rrf-token-budget',2],
'checkpoint-recovery':['async-checkpoint-pipeline',3],
'training-storage':['async-checkpoint-pipeline',2],
'k8s-storage':['async-checkpoint-pipeline',2],
'data-pipeline':['async-checkpoint-pipeline',2],
'ai-multimodal-flywheel':['async-checkpoint-pipeline',2],
'multinode-lab':['async-checkpoint-pipeline',2],
'training-lab':['async-checkpoint-pipeline',2]
};
const ITW_REGIME_PRESETS={
'rope-phase-dial':[
['🟢 解耦基准','🟢 Decoupled Base',[7,2,0],0],
['🟡 平移不变 (+12)','🟡 +12 Shift Invariant',[7,2,12],0],
['🔴 耦合膨胀 (65KB)','🔴 Coupled Unpack!',[11,3,6],1]
],
'packed-causal-mask':[
['🟢 块对角零串味','🟢 Block-Isolated ✓',[6,10],1],
['🟡 低温边界 (τ=0.5)','🟡 Sharp τ=0.5 Edge',[4,5],1],
['🔴 跨文串味污染','🔴 Cross-Doc Leak!',[6,8],0]
],
'cacheline-false-sharing':[
['🟢 64B 对齐隔离','🟢 alignas(64) ✓',[64],1],
['🟡 56B 临界碰撞','🟡 56B Line Edge',[56],0],
['🔴 16B 伪共享风暴','🔴 16B Ping-Pong!',[16],0]
],
'pagetable-hugepage-slicer':[
['🟢 2M 大页短路','🟢 2MiB PMD Short ✓',[64],1],
['🟡 1G 巨页直通','🟡 1GiB PUD Direct',[128],2],
['🔴 4K 快表抖动','🔴 4KiB TLB Thrash!',[128],0]
],
'wal-pageserver-lsn':[
['🟢 零拷贝秒级分支','🟢 O(1) Fork @1044',[1044],0],
['🟡 最新增量拼页','🟡 Head LSN=1076',[1076],0],
['🔴 底图时间点回溯','🔴 Base PITR @1004',[1004],1]
],
'maglev-shuffle-ring':[
['🟢 混洗 63.5万舱','🟢 Shuffle C(64,4) ✓',[64,4],1],
['🟡 中池隔离 C(32,3)','🟡 Mid Pool k=3',[32,3],1],
['🔴 硬分片连坐全灭','🔴 Hard Shard Down!',[16,4],0]
],
'cpo-power-step-cdu':[
['🟢 温水+超容稳态','🟢 32°C + Supercap ✓',[32],0],
['🟡 露点临界裕度','🟡 21°C Near Dew',[21],0],
['🔴 塌陷+凝露双杀','🔴 UVLO + Condense!',[14],1]
],
'som-verifier-cascade':[
['🟢 验证器省 71%','🟢 Verifier -71% ✓',[180],0,'[data-itw-mark="2"]'],
['🟡 高危写人工门禁','🟡 Pre-Write Fence',[180],0,'[data-itw-mark="3"]'],
['🔴 抢跑+盲信翻车','🔴 Race + Self-Trap!',[60],1,'[data-itw-mark="2"]']
],
'roofline-ridge-probe':[
['🟢 单并发访存墙','🟢 B=1 Mem-Bound',[2],{idx:0,fp8:false}],
['🟡 BF16 屋顶拐点','🟡 295 F/B Ridge Knee',[295],{idx:2,fp8:false}],
['🔴 FP8 满载峰值','🔴 FP8 1979 TF Peak',[512],{idx:2,fp8:true}]
],
'sram-flash-tiling':[
['🟢 32K 片上分块','🟢 32K SRAM Tiled ✓',[32,128],0],
['🟡 64K 窄块省SRAM','🟡 64K Tile 64×64',[64,64],0],
['🔴 64K 全量爆显存','🔴 64K Naive OOM!',[64,128],1]
],
'raft-lease-fencing':[
['🟢 租约内安全写','🟢 1.2s Safe Lease',[1200],0],
['🟡 僵尸写被栅栏拦','🟡 3.4s Fenced 409 ✓',[3400],0],
['🔴 无栅栏脑裂覆写','🔴 Split-Brain Write!',[3800],1]
],
'grpo-advantage-group':[
['🟢 14B 省 224G 显存','🟢 14B GRPO -224GB',[14],0],
['🟡 70B 省 1.1TB 显存','🟡 70B GRPO -1.1TB',[70],0],
['🔴 70B PPO 显存翻倍','🔴 70B PPO +Critic!',[70],1]
],
'littles-law-autoscaler':[
['🟢 快预热秒消峰','🟢 60s Warm + 6 Pods',[140,60],1],
['🟡 7200 积压慢排空','🟡 480s Debt Drain',[180,120],0],
['🔴 算力倒挂无限排','🔴 Unbounded Queue ∞!',[220,160],0]
],
'slo-burn-critical-path':[
['🟢 预算健康 (<1×)','🟢 Healthy <1× Burn',[1],0],
['🟡 6.0× P2 预警','🟡 6× Warn Burn',[6],0],
['🔴 180× P1 紧急呼','🔴 99.99% P1 Page!',[18],1]
],
'rag-rrf-token-budget':[
['🟢 精确码融合胜出','🟢 RRF Exact Win ✓',[1,8],0],
['🟡 双路均衡共识胜','🟡 Consensus Doc B',[14,15],0],
['🔴 拼装期撤权秒拦','🔴 Revoked ACL Halt!',[1,3],1]
],
'async-checkpoint-pipeline':[
['🟢 10m 异步 97% 有效','🟢 10m Async 97% ✓',[10],0],
['🟡 30m 回滚折中点','🟡 30m Rework Knee',[30],0],
['🔴 5m 同步刷盘停摆','🔴 5m Sync Stall 58%!',[5],1]
]
};
function mountInlineTactileWidget(chapterId,secNum,signal,skipUrlHydrate){
const spec=INLINE_TACTILE_CHAPTER_MAP[chapterId];
if(!spec||spec[1]!==secNum||typeof document.createElement!=='function')return null;
const kind=spec[0];
const box=document.createElement('div');
box.id='chapter-tactile-probe';
box.className='inline-tactile-widget';
box.dataset.tactileKind=kind;
box.setAttribute('role','region');
const isEn=()=>typeof getInfraLang==='function'&&getInfraLang()==='en';
let renderFn=null;
if(kind==='rope-phase-dial'){
const st={m:7,n:2,shift:0,decoupled:true};
const omega=0.34;
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive RoPE Phase Dial & MLA Decoupling Probe':'RoPE 旋转相位不变性与 MLA 解耦旁路交互拨盘');
const angM=(st.m+st.shift)*omega;
const angN=(st.n+st.shift)*omega;
const rel=(st.m-st.n)*omega;
const dotVal=Math.cos(rel);
const cx=110,cy=100,r=68;
const qx=(cx+r*Math.cos(-angM)).toFixed(1),qy=(cy+r*Math.sin(-angM)).toFixed(1);
const kx=(cx+r*Math.cos(-angN)).toFixed(1),ky=(cy+r*Math.sin(-angN)).toFixed(1);
const arcR=34;
const a1x=(cx+arcR*Math.cos(-angN)).toFixed(1),a1y=(cy+arcR*Math.sin(-angN)).toFixed(1);
const a2x=(cx+arcR*Math.cos(-angM)).toFixed(1),a2y=(cy+arcR*Math.sin(-angM)).toFixed(1);
const sweep=angM>=angN?0:1;
const large=Math.abs(angM-angN)%(Math.PI*2)>Math.PI?1:0;
const kvBytes=st.decoupled?1152:65536;
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Tactile Math':'可触摸物理微件')+'</span><span class="itw-title">'+
(en?'RoPE Relative Phase Dial & MLA Absorption Gate':'RoPE 双指针旋转不变性与 MLA 解耦吸收拨盘')+'</span></div><span class="itw-hint">'+
(en?'Drag +Δk or click the unit circle':'拖动 +Δk 平移或直接点击圆盘拨动指针')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 200" data-itw-circle>'+
'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>'+
'<line x1="28" y1="'+cy+'" x2="192" y2="'+cy+'" stroke="#94a3b8" stroke-opacity="0.35"/>'+
'<line x1="'+cx+'" y1="18" x2="'+cx+'" y2="182" stroke="#94a3b8" stroke-opacity="0.35"/>'+
'<path d="M '+cx+' '+cy+' L '+a1x+' '+a1y+' A '+arcR+' '+arcR+' 0 '+large+' '+sweep+' '+a2x+' '+a2y+' Z" fill="rgba(245,158,11,0.24)" stroke="#f59e0b" stroke-width="1.4"/>'+
'<line x1="'+cx+'" y1="'+cy+'" x2="'+kx+'" y2="'+ky+'" stroke="#10b981" stroke-width="3.2" stroke-linecap="round"/>'+
'<circle cx="'+kx+'" cy="'+ky+'" r="5.5" fill="#10b981"/><text x="'+kx+'" y="'+(Number(ky)-8)+'" font-size="10.5" font-weight="700" fill="#10b981" text-anchor="middle">k('+(st.n+st.shift)+')</text>'+
'<line x1="'+cx+'" y1="'+cy+'" x2="'+qx+'" y2="'+qy+'" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>'+
'<circle cx="'+qx+'" cy="'+qy+'" r="5.5" fill="#2563eb"/><text x="'+qx+'" y="'+(Number(qy)-8)+'" font-size="10.5" font-weight="700" fill="#2563eb" text-anchor="middle">q('+(st.m+st.shift)+')</text>'+
'<rect x="202" y="24" width="110" height="152" rx="9" fill="rgba(37,99,235,0.07)" stroke="#64748b" stroke-opacity="0.35"/>'+
'<text x="257" y="46" font-size="10" font-weight="700" fill="#64748b" text-anchor="middle">'+(en?'MLA KV PATH':'MLA 结合律通路')+'</text>'+
'<rect x="212" y="56" width="90" height="34" rx="6" fill="'+(st.decoupled?'rgba(16,185,129,0.18)':'rgba(239,68,68,0.18)')+'" stroke="'+(st.decoupled?'#10b981':'#ef4444')+'"/>'+
'<text x="257" y="77" font-size="10" font-weight="700" fill="'+(st.decoupled?'#10b981':'#ef4444')+'" text-anchor="middle">'+(st.decoupled?'c_KV(512) Free!':'R_{m-n} Blocks!')+'</text>'+
'<text x="257" y="114" font-size="9.5" fill="#64748b" text-anchor="middle">'+(en?'HBM Read / Token':'每词元 HBM 读取')+'</text>'+
'<text x="257" y="134" font-size="13" font-weight="800" fill="'+(st.decoupled?'#10b981':'#ef4444')+'" text-anchor="middle">'+kvBytes.toLocaleString()+' B</text>'+
'<text x="257" y="158" font-size="9.5" font-weight="700" fill="#f59e0b" text-anchor="middle">Δ = m - n = '+(st.m-st.n)+'</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-slider-row"><label><span>'+(en?'Query Token Pos m':'查询词位置 m')+'</span><code>m = '+st.m+'</code></label><input type="range" min="0" max="16" value="'+st.m+'" data-itw-m></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Key Token Pos n':'历史键位置 n')+'</span><code>n = '+st.n+'</code></label><input type="range" min="0" max="16" value="'+st.n+'" data-itw-n></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Global Prefix Shift +Δk':'同加前缀偏移 +Δk（验证旋转不变性）')+'</span><code>+'+st.shift+'</code></label><input type="range" min="0" max="16" value="'+st.shift+'" data-itw-shift></div>'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.decoupled?'is-active':'')+'" data-itw-mla="1">'+(en?'Decoupled 64d RoPE (Absorbed)':'解耦 64维 RoPE（矩阵直吸✓）')+'</button>'+
'<button type="button" class="itw-pill '+(!st.decoupled?'is-active':'')+'" data-itw-mla="0">'+(en?'Coupled RoPE (Unabsorbed!)':'耦合 RoPE（结合律失效!）')+'</button></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric tone-good"><span>'+(en?'Inner Product <R_q, R_k>':'旋转后内积 <R_q, R_k>')+'</span><strong>'+dotVal.toFixed(6)+' (Invariant)</strong></div>'+
'<div class="itw-metric '+(st.decoupled?'tone-good':'tone-bad')+'"><span>'+(en?'Decode KV Expansion':'Decode 历史缓存展开')+'</span><strong>'+(st.decoupled?(en?'0× (56.89× Saved)':'免展开 · 省 56.89×'):(en?'Full 32,768d Unpack!':'被迫解压 32,768 维!'))+'</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'Notice: Dragging <b>+Δk</b> spins both vectors around the circle, yet the amber relative sector <code>(m - n)ω</code> and dot product <b>'+dotVal.toFixed(6)+'</b> stay frozen! Splitting off a shared 64-d Decoupled RoPE keeps <code>R_{m-n}</code> out of the 512-d latent path so <code>W_UK</code> absorbs cleanly into <code>W_Q</code>.'
:'亲手验证：拖动 <b>+Δk</b> 让两个词同时往后平移，蓝绿指针虽在圆盘上同步飞旋，但夹在中间的琥珀色扇区 <code>(m - n)ω</code> 与内积 <b>'+dotVal.toFixed(6)+'</b> 纹丝不动！切出 64 维解耦 RoPE 旁路后，<code>R_{m-n}</code> 不再挡在 512 维潜向量中间，矩阵吸收畅通无阻。')+'</div>';
};
box.addEventListener('input',e=>{
if(e.target.matches('[data-itw-m]')){st.m=Number(e.target.value);syncRender();}
else if(e.target.matches('[data-itw-n]')){st.n=Number(e.target.value);syncRender();}
else if(e.target.matches('[data-itw-shift]')){st.shift=Number(e.target.value);syncRender();}
},{signal});
box.addEventListener('click',e=>{
const btn=e.target.closest('[data-itw-mla]');
if(btn){st.decoupled=btn.dataset.itwMla==='1';syncRender();return;}
const svg=e.target.closest('[data-itw-circle]');
if(svg){
const rect=svg.getBoundingClientRect();
const vx=((e.clientX-rect.left)/Math.max(1,rect.width))*320;
const vy=((e.clientY-rect.top)/Math.max(1,rect.height))*200;
if(vx<195){
let ang=-Math.atan2(vy-100,vx-110);
if(ang<0)ang+=Math.PI*2;
st.m=Math.max(0,Math.min(16,Math.round(ang/omega-st.shift)));
syncRender();
}
}
},{signal});
}else if(kind==='packed-causal-mask'){
const st={blockMask:false,qRow:6,temp:1.0};
const toks=['SELECT','uid','FROM','orders;','def','calc','(uid):','return'];
const rawScores=[
[1.4,0,0,0,0,0,0,0],
[0.9,1.5,0,0,0,0,0,0],
[0.8,0.7,1.4,0,0,0,0,0],
[1.1,1.2,0.9,1.5,0,0,0,0],
[1.2,0.6,0.5,0.8,1.6,0,0,0],
[0.9,1.3,0.4,0.7,1.2,1.5,0,0],
[1.1,1.6,0.6,0.9,1.0,1.2,1.4,0],
[0.7,0.8,0.5,0.6,1.3,1.4,1.1,1.5]
];
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive Causal vs Packed Document Block-Diagonal Attention Mask':'因果掩码与序列装箱块对角隔离交互矩阵');
const docOf=i=>i<4?0:1;
const allowed=(r,c)=>c<=r&&(!st.blockMask||docOf(r)===docOf(c));
const rowProbs=[];
for(let r=0;r<8;r++){
let maxS=-1e9;
for(let c=0;c<8;c++)if(allowed(r,c))maxS=Math.max(maxS,rawScores[r][c]/st.temp);
let sum=0;
const exps=[];
for(let c=0;c<8;c++){
const v=allowed(r,c)?Math.exp(rawScores[r][c]/st.temp-maxS):0;
exps.push(v);sum+=v;
}
rowProbs.push(exps.map(v=>sum?v/sum:0));
}
const activeP=rowProbs[st.qRow];
const leakPct=docOf(st.qRow)===1?(activeP.slice(0,4).reduce((a,b)=>a+b,0)*100):0;
let gridHTML='<div class="itw-mask-hdr">Q\\K</div>'+toks.map((t,c)=>'<div class="itw-mask-hdr" title="'+t+'">'+(c<4?'A':'B')+c+'</div>').join('');
for(let r=0;r<8;r++){
gridHTML+='<div class="itw-mask-hdr" style="font-weight:700;color:'+(r===st.qRow?'#2563eb':'')+'">'+(r<4?'A':'B')+r+'</div>';
for(let c=0;c<8;c++){
const ok=allowed(r,c);
const p=rowProbs[r][c];
const isLeak=ok&&docOf(r)!==docOf(c);
const bg=!ok?'rgba(148,163,184,0.12)':isLeak?('rgba(239,68,68,'+(0.2+p*0.75).toFixed(2)+')'):('rgba(37,99,235,'+(0.14+p*0.78).toFixed(2)+')');
const ring=r===st.qRow?'outline:1.5px solid #f59e0b;':'';
gridHTML+='<div class="itw-mask-cell" data-itw-qrow="'+r+'" style="background:'+bg+';'+ring+'" title="Q='+toks[r]+' → K='+toks[c]+'">'+(ok?Math.round(p*100):'×')+'</div>';
}
}
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Tactile Matrix':'可触摸注意力矩阵')+'</span><span class="itw-title">'+
(en?'Causal Mask vs Document-Packing Block-Diagonal Isolation':'朴素下三角掩码串味 vs 装箱块对角掩码隔离')+'</span></div><span class="itw-hint">'+
(en?'Click any row A0..B7 to inspect Softmax weights':'点击任意行 A0..B7 观察跨文档注意力串味')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><div class="itw-mask-grid">'+gridHTML+'</div></div>'+
'<div class="itw-controls">'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(!st.blockMask?'is-active':'')+'" data-itw-bmask="0">'+(en?'Naive Lower-Triangular (Leaks!)':'朴素下三角掩码（跨文串味!）')+'</button>'+
'<button type="button" class="itw-pill '+(st.blockMask?'is-active':'')+'" data-itw-bmask="1">'+(en?'cu_seqlens Block-Diagonal ✓':'cu_seqlens 块对角隔离 ✓')+'</button></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Inspect Query Token Row':'当前观察 Query 词元行')+'</span><code>'+(st.qRow<4?'DocA':'DocB')+'['+st.qRow+'] "'+toks[st.qRow]+'"</code></label><input type="range" min="0" max="7" value="'+st.qRow+'" data-itw-qslider></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Softmax Temperature τ':'Softmax 温度系数 τ')+'</span><code>τ = '+st.temp.toFixed(1)+'</code></label><input type="range" min="4" max="20" value="'+Math.round(st.temp*10)+'" data-itw-temp></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(leakPct>0.1?'tone-bad':'tone-good')+'"><span>'+(en?'Cross-Document Attention Leak':'跨文档虚假注意力串味占比')+'</span><strong>'+leakPct.toFixed(1)+'% '+(leakPct>0.1?(en?'(Corrupted!)':'(严重污染!)'):'(0% Pure ✓)')+'</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'Row Softmax Sum Σp':'当前行 Softmax 概率和')+'</span><strong>100.0% (PAD Waste 0%)</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'Packing <b>Doc A (SQL 0..3)</b> and <b>Doc B (Python 4..7)</b> into one 8-token row eliminates PAD waste—but under a naive causal mask, Python token <code>'+toks[st.qRow]+'</code> leaks <b>'+leakPct.toFixed(1)+'%</b> of its attention onto SQL tokens! Switching to <code>cu_seqlens</code> block-diagonal masking enforces 0.0% cross-document leakage.'
:'将 <b>文档 A（SQL 词 0..3）</b> 与 <b>文档 B（Python 词 4..7）</b> 无损装箱进同一序列省去了 Padding 空转；但在朴素下三角掩码下，Python 词元 <code>'+toks[st.qRow]+'</code> 竟有 <b>'+leakPct.toFixed(1)+'%</b> 的注意力死死盯在上一篇 SQL 语句上（红色格）！开启 <code>cu_seqlens</code> 块对角掩码瞬间实现 0.0% 物理隔离。')+'</div>';
};
box.addEventListener('click',e=>{
const cell=e.target.closest('[data-itw-qrow]');
if(cell){st.qRow=Number(cell.dataset.itwQrow);syncRender();return;}
const bm=e.target.closest('[data-itw-bmask]');
if(bm){st.blockMask=bm.dataset.itwBmask==='1';if(st.qRow<4)st.qRow=6;syncRender();}
},{signal});
box.addEventListener('input',e=>{
if(e.target.matches('[data-itw-qslider]')){st.qRow=Number(e.target.value);syncRender();}
else if(e.target.matches('[data-itw-temp]')){st.temp=Number(e.target.value)/10;syncRender();}
},{signal});
}else if(kind==='cacheline-false-sharing'){
const st={offsetB:16};
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive 64-Byte Cache Line False Sharing & MESI Bounce Probe':'64 字节缓存行伪共享与 MESI 核间乒乓碰撞探针');
const collide=st.offsetB<64;
const latNs=collide?68.4:1.8;
const mops=collide?14.6:555.6;
const bxB=20+Math.round((st.offsetB/128)*280);
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Silicon Probe':'硅片缓存微件')+'</span><span class="itw-title">'+
(en?'64-Byte Cache Line False Sharing & alignas(64) Isolation':'64B 缓存行伪共享碰撞与 alignas(64) 物理隔离')+'</span></div><span class="itw-hint">'+
(en?'Slide Core 1 field offset across the 64-byte boundary':'拖动 Core 1 字段字节偏移越过 64B 分界线')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 190">'+
'<rect x="20" y="24" width="140" height="48" rx="7" fill="'+(collide?'rgba(239,68,68,0.20)':'rgba(16,185,129,0.16)')+'" stroke="'+(collide?'#ef4444':'#10b981')+'" stroke-width="2"/>'+
'<rect x="160" y="24" width="140" height="48" rx="7" fill="'+(!collide?'rgba(16,185,129,0.16)':'rgba(148,163,184,0.10)')+'" stroke="'+(!collide?'#10b981':'#64748b')+'" stroke-width="1.6"/>'+
'<text x="90" y="17" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="middle">Cache Line 0 [0..63 B]</text>'+
'<text x="230" y="17" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="middle">Cache Line 1 [64..127 B]</text>'+
'<rect x="24" y="32" width="22" height="32" rx="4" fill="#2563eb"/><text x="35" y="52" font-size="9" font-weight="700" fill="#fff" text-anchor="middle">C0</text>'+
'<rect x="'+bxB+'" y="32" width="22" height="32" rx="4" fill="#d97706"/><text x="'+(bxB+11)+'" y="52" font-size="9" font-weight="700" fill="#fff" text-anchor="middle">C1</text>'+
'<rect x="28" y="116" width="106" height="52" rx="8" fill="rgba(37,99,235,0.12)" stroke="#2563eb"/>'+
'<text x="81" y="136" font-size="10.5" font-weight="700" fill="#2563eb" text-anchor="middle">Core 0 L1d</text>'+
'<text x="81" y="154" font-size="9.5" font-weight="700" fill="'+(collide?'#ef4444':'#10b981')+'" text-anchor="middle">'+(collide?'MESI: Invalidated!':'MESI: Exclusive (M)')+'</text>'+
'<rect x="186" y="116" width="106" height="52" rx="8" fill="rgba(217,119,6,0.12)" stroke="#d97706"/>'+
'<text x="239" y="136" font-size="10.5" font-weight="700" fill="#d97706" text-anchor="middle">Core 1 L1d</text>'+
'<text x="239" y="154" font-size="9.5" font-weight="700" fill="'+(collide?'#ef4444':'#10b981')+'" text-anchor="middle">'+(collide?'RFO Ping-Pong!':'MESI: Exclusive (M)')+'</text>'+
(collide
?'<path d="M 136 135 L 184 135 M 184 149 L 136 149" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="4 2"/><text x="160" y="104" font-size="10" font-weight="800" fill="#ef4444" text-anchor="middle">⚡ HITM Invalidate Storm</text>'
:'<text x="160" y="104" font-size="10" font-weight="800" fill="#10b981" text-anchor="middle">✓ Zero Inter-Core Traffic</text>')+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-slider-row"><label><span>'+(en?'Core 1 Counter Byte Offset':'Core 1 变量字节偏移 offsetof')+'</span><code>'+st.offsetB+' Bytes</code></label><input type="range" min="8" max="104" step="8" value="'+st.offsetB+'" data-itw-off></div>'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(collide?'is-active':'')+'" data-itw-align="16">'+(en?'Adjacent struct fields (16 B)':'紧邻结构体字段 (16 B)')+'</button>'+
'<button type="button" class="itw-pill '+(!collide?'is-active':'')+'" data-itw-align="64">'+(en?'alignas(64) Padded (64 B)':'alignas(64) 填充对齐 ✓')+'</button></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(collide?'tone-bad':'tone-good')+'"><span>'+(en?'Store Latency / Op':'单次原子写延迟')+'</span><strong>'+latNs+' ns ('+(collide?'Cross-Core':'L1d Hit')+')</strong></div>'+
'<div class="itw-metric '+(collide?'tone-bad':'tone-good')+'"><span>'+(en?'Counter Throughput':'双核并发写吞吐')+'</span><strong>'+mops+' Mops/s'+(!collide?' (38×)':'')+'</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'Even though Core 0 writes bytes <code>[0..7]</code> and Core 1 writes <code>['+st.offsetB+'..'+(st.offsetB+7)+']</code> with zero logical lock, hardware coherence operates on whole <b>64-byte Cache Lines</b>. Crossing <code>64 B</code> eliminates RFO invalidations and boosts throughput <b>38.0×</b>.'
:'尽管 Core 0 只改 <code>[0..7 B]</code>、Core 1 只改 <code>['+st.offsetB+'..'+(st.offsetB+7)+' B]</code> 在代码上毫无交集，但 CPU 缓存一致性最小单位是整条 <b>64B Cache Line</b>！将偏移推过 <code>64 B</code> 分界线后，核间作废风暴瞬间归零，吞吐暴涨 <b>38.0×</b>。')+'</div>';
};
box.addEventListener('input',e=>{if(e.target.matches('[data-itw-off]')){st.offsetB=Number(e.target.value);syncRender();}},{signal});
box.addEventListener('click',e=>{const b=e.target.closest('[data-itw-align]');if(b){st.offsetB=Number(b.dataset.itwAlign);syncRender();}},{signal});
}else if(kind==='pagetable-hugepage-slicer'){
const st={mode:'4k',wsGib:128};
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive 48-Bit Virtual Address Slicer & HugePage Walk Short-Circuit':'48位虚拟地址切片与大页页表短路交互器');
const hops=st.mode==='4k'?4:st.mode==='2m'?3:2;
const reachMib=st.mode==='4k'?8:st.mode==='2m'?4096:131072;
const wsMib=st.wsGib*1024;
const covPct=Math.min(100,(reachMib/wsMib)*100);
const ptMib=st.mode==='4k'?(st.wsGib*2).toFixed(1)+' MiB':st.mode==='2m'?(st.wsGib*4/1024).toFixed(2)+' MiB':'0.001 MiB';
const offBits=st.mode==='4k'?12:st.mode==='2m'?21:30;
const stages=[
['PGD','47:39',true],
['PUD','38:30',true],
['PMD','29:21',st.mode!=='1g'],
['PTE','20:12',st.mode==='4k']
];
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'MMU Slicer':'内核 MMU 微件')+'</span><span class="itw-title">'+
(en?'48-Bit Virtual Address Bit-Slicer & Page-Walk Short-Circuit':'48 位虚拟地址位切片与 2M/1G 大页硬件短路器')+'</span></div><span class="itw-hint">'+
(en?'Toggle PS=1 huge-page short-circuiting':'切换页粒度观察硬件 MMU 短路砍树')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 185">'+
stages.map((s,i)=>{
const x=14+i*75,active=s[2];
return'<rect x="'+x+'" y="26" width="64" height="52" rx="8" fill="'+(active?'rgba(37,99,235,0.15)':'rgba(148,163,184,0.10)')+'" stroke="'+(active?'#2563eb':'#94a3b8')+'" stroke-dasharray="'+(active?'':'4 3')+'"/>'+
'<text x="'+(x+32)+'" y="48" font-size="11" font-weight="800" fill="'+(active?'#2563eb':'#94a3b8')+'" text-anchor="middle">'+s[0]+'</text>'+
'<text x="'+(x+32)+'" y="65" font-size="9" fill="#64748b" text-anchor="middle">['+s[1]+']</text>';
}).join('')+
'<rect x="14" y="106" width="294" height="56" rx="9" fill="rgba(16,185,129,0.12)" stroke="#10b981"/>'+
'<text x="161" y="128" font-size="11" font-weight="800" fill="#10b981" text-anchor="middle">'+
(en?('Direct Page Offset ['+(offBits-1)+':0] → '+(st.mode==='4k'?'4 KiB':st.mode==='2m'?'2 MiB (PMD.PS=1)':'1 GiB (PUD.PS=1)')):('页内物理直达偏移 ['+(offBits-1)+':0] → '+(st.mode==='4k'?'4 KiB 标准页':st.mode==='2m'?'2 MiB 大页 (PMD.PS=1 短路)':'1 GiB 巨页 (PUD.PS=1 短路)')))+'</text>'+
'<text x="161" y="148" font-size="10" fill="#64748b" text-anchor="middle">'+
(en?('TLB Miss Penalty: '+hops+' sequential DRAM page-table walks'):('快表未命中代价：串行翻查 '+hops+' 级内存页表'))+'</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.mode==='4k'?'is-active':'')+'" data-itw-pg="4k">4 KiB (4-Level)</button>'+
'<button type="button" class="itw-pill '+(st.mode==='2m'?'is-active':'')+'" data-itw-pg="2m">2 MiB (PMD PS=1)</button>'+
'<button type="button" class="itw-pill '+(st.mode==='1g'?'is-active':'')+'" data-itw-pg="1g">1 GiB (PUD PS=1)</button></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Process Working Set':'进程随机访存工作集')+'</span><code>'+st.wsGib+' GiB</code></label><input type="range" min="8" max="128" step="8" value="'+st.wsGib+'" data-itw-ws></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(covPct<5?'tone-bad':'tone-good')+'"><span>'+(en?'2048-Entry STLB Coverage':'2048 项快表直接覆盖率')+'</span><strong>'+(covPct<1?covPct.toFixed(4):covPct.toFixed(1))+'% ('+(reachMib>=1024?(reachMib/1024)+' GiB':reachMib+' MiB')+')</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'Page-Table RAM Overhead':'页表自身消耗内存')+'</span><strong>'+ptMib+' ('+hops+' Hops)</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'Setting <code>PS=1</code> in PMD (2 MiB) or PUD (1 GiB) physically short-circuits the MMU tree: low <code>'+offBits+'</code> address bits pass straight through as page offset, shrinking page tables to <b>'+ptMib+'</b> and lifting STLB coverage to <b>'+(covPct<1?covPct.toFixed(4):covPct.toFixed(1))+'%</b>.'
:'将页目录项 <code>PS=1</code> 置位后，硬件 MMU 直接砍掉后续页表层级，低 <code>'+offBits+'</code> 位虚拟地址直通物理偏移：页表体积缩至 <b>'+ptMib+'</b>，单核快表覆盖率从万分之六跃升至 <b>'+(covPct<1?covPct.toFixed(4):covPct.toFixed(1))+'%</b>。')+'</div>';
};
box.addEventListener('click',e=>{const b=e.target.closest('[data-itw-pg]');if(b){st.mode=b.dataset.itwPg;syncRender();}},{signal});
box.addEventListener('input',e=>{if(e.target.matches('[data-itw-ws]')){st.wsGib=Number(e.target.value);syncRender();}},{signal});
}else if(kind==='wal-pageserver-lsn'){
const st={lsn:1050,forked:true};
const deltas=[1012,1028,1044,1062,1076];
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive GetPage@LSN Materializer & Zero-Copy Branch Fork':'GetPage@LSN 多版本拼页与零拷贝秒级分支交互器');
const applied=deltas.filter(d=>d<=st.lsn);
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Storage Timeline':'存算分离微件')+'</span><span class="itw-title">'+
(en?'GetPage(blk=42, @LSN) & O(1) Copy-on-Write Branching':'Pageserver GetPage@LSN 时间轴拼页与 O(1) 秒级分支')+'</span></div><span class="itw-hint">'+
(en?'Scrub request_lsn along the immutable WAL timeline':'拖动请求 LSN 观察不可变基线层与增量层按需合成')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 185">'+
'<rect x="18" y="34" width="66" height="44" rx="7" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="2"/>'+
'<text x="51" y="54" font-size="10" font-weight="800" fill="#2563eb" text-anchor="middle">Image@1000</text>'+
'<text x="51" y="68" font-size="8.5" fill="#64748b" text-anchor="middle">8 KiB Base</text>'+
deltas.map((d,i)=>{
const x=94+i*43,hit=d<=st.lsn;
return'<rect x="'+x+'" y="38" width="37" height="36" rx="6" fill="'+(hit?'rgba(16,185,129,0.20)':'rgba(148,163,184,0.10)')+'" stroke="'+(hit?'#10b981':'#94a3b8')+'"/>'+
'<text x="'+(x+18.5)+'" y="55" font-size="8.8" font-weight="700" fill="'+(hit?'#10b981':'#94a3b8')+'" text-anchor="middle">Δ'+d+'</text>'+
'<text x="'+(x+18.5)+'" y="67" font-size="8" fill="#64748b" text-anchor="middle">128B</text>';
}).join('')+
(st.forked
?'<path d="M 198 76 L 198 128 L 288 128" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="4 2"/>'+
'<rect x="206" y="108" width="94" height="42" rx="7" fill="rgba(245,158,11,0.16)" stroke="#f59e0b"/>'+
'<text x="253" y="126" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">Branch@1044</text>'+
'<text x="253" y="141" font-size="8.5" fill="#64748b" text-anchor="middle">0 B Copied ✓</text>'
:'')+
'<text x="16" y="168" font-size="9.8" font-weight="700" fill="#2563eb">GetPage(blk=42, LSN='+st.lsn+') = Image@1000 + '+applied.length+' Deltas</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-slider-row"><label><span>'+(en?'Query Snapshot request_lsn':'查询快照时间点 request_lsn')+'</span><code>LSN = '+st.lsn+'</code></label><input type="range" min="1000" max="1080" step="2" value="'+st.lsn+'" data-itw-lsn></div>'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.forked?'is-active':'')+'" data-itw-fork="1">'+(en?'Fork 2.4 TiB Dev Branch @1044':'在 LSN=1044 秒级 Fork 2.4TiB 分支')+'</button>'+
'<button type="button" class="itw-pill '+(!st.forked?'is-active':'')+'" data-itw-fork="0">'+(en?'Single Main Timeline':'仅看主库时间线')+'</button></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric tone-good"><span>'+(en?'Compute Egress Write Amp':'计算层写流量削减')+'</span><strong>128 B vs 8 KiB (64.0×)</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'50-Branch Storage Saved':'50 套分支克隆省盘')+'</span><strong>'+(st.forked?'97.99% (< 1s Fork)':'Image + '+applied.length+' Δ Redo')+'</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'Stateless compute streams only <code>128 B</code> WAL records (64× less egress than 8 KiB dirty pages). Pageserver materializes <code>GetPage@'+st.lsn+'</code> from <b>Image@1000 + '+applied.length+' Delta records</b>, so branching 2.4 TiB is just an <code>ancestor_lsn</code> pointer.'
:'无状态计算节点只发 <code>128 B</code> 纯 WAL（相比 8 KiB 刷脏减负 64×）；Pageserver 按需把 <b>Image@1000 底图 + '+applied.length+' 条命中增量</b> 毫秒级拼成 <code>LSN='+st.lsn+'</code> 数据页，建 2.4 TiB 分支仅需记一行分叉指针。')+'</div>';
};
box.addEventListener('input',e=>{if(e.target.matches('[data-itw-lsn]')){st.lsn=Number(e.target.value);syncRender();}},{signal});
box.addEventListener('click',e=>{const b=e.target.closest('[data-itw-fork]');if(b){st.forked=b.dataset.itwFork==='1';syncRender();}},{signal});
}else if(kind==='maglev-shuffle-ring'){
const st={shuffle:true,n:64,k:4};
const comb=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r);};
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive Shuffle Sharding C(N,k) Blast-Radius Simulator':'混洗分片 C(N,k) 组合爆炸半径隔离模拟器');
const hardShards=Math.floor(st.n/st.k);
const virtShards=comb(st.n,st.k);
const gain=Math.round(virtShards/Math.max(1,hardShards));
const poisonNodes=new Set([0,3,7,11].slice(0,st.k));
const victimNodes=st.shuffle?new Set([3,5,9,14].slice(0,st.k)):poisonNodes;
let overlap=0;
for(const x of victimNodes)if(poisonNodes.has(x))overlap++;
let ringSVG='';
for(let i=0;i<16;i++){
const a=(i/16)*Math.PI*2-Math.PI/2;
const x=(160+66*Math.cos(a)).toFixed(1),y=(94+66*Math.sin(a)).toFixed(1);
const dead=poisonNodes.has(i),vic=victimNodes.has(i);
const fill=dead?'#ef4444':vic?'#10b981':'rgba(148,163,184,0.22)';
const ring=vic?' stroke="#2563eb" stroke-width="2.6"':'';
ringSVG+='<circle cx="'+x+'" cy="'+y+'" r="10" fill="'+fill+'"'+ring+'/><text x="'+x+'" y="'+(Number(y)+3.5)+'" font-size="8.5" font-weight="700" fill="'+(dead||vic?'#fff':'#64748b')+'" text-anchor="middle">'+i+'</text>';
}
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Blast-Radius Math':'容灾组合数学微件')+'</span><span class="itw-title">'+
(en?'Hard Sharding vs Shuffle Sharding C(N, k) Isolation':'固定硬分片连坐 vs 混洗分片 C(N, k) 虚拟舱隔离')+'</span></div><span class="itw-hint">'+
(en?'Red = Poison-killed nodes · Blue ring = Innocent tenant':'红点=被坏邻居打挂节点 · 蓝圈=普通租户存活副本')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 188">'+ringSVG+
'<text x="160" y="90" font-size="11" font-weight="800" fill="'+(overlap===st.k?'#ef4444':'#10b981')+'" text-anchor="middle">'+
(overlap===st.k?(en?'100% DOWN!':'4副本全灭!'):(en?(st.k-overlap)+'/'+st.k+' Healthy ✓':(st.k-overlap)+'/'+st.k+' 副本健康存活✓'))+'</text>'+
'<text x="160" y="106" font-size="9" fill="#64748b" text-anchor="middle">C('+st.n+','+st.k+') = '+virtShards.toLocaleString()+'</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(!st.shuffle?'is-active':'')+'" data-itw-shuf="0">'+(en?'Fixed Hard Shards ('+hardShards+')':'传统固定硬分片 ('+hardShards+' 组)')+'</button>'+
'<button type="button" class="itw-pill '+(st.shuffle?'is-active':'')+'" data-itw-shuf="1">'+(en?'Shuffle Sharding ✓':'Shuffle 混洗分片 ✓')+'</button></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Cluster Worker Pool N':'网关工作节点总数 N')+'</span><code>N = '+st.n+'</code></label><input type="range" min="16" max="64" step="16" value="'+st.n+'" data-itw-n></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Per-Tenant Endpoints k':'每租户分配副本数 k')+'</span><code>k = '+st.k+'</code></label><input type="range" min="2" max="4" step="1" value="'+st.k+'" data-itw-k></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(!st.shuffle?'tone-bad':'tone-good')+'"><span>'+(en?'Full-Outage Blast Radius':'坏邻居连累全灭概率')+'</span><strong>'+(!st.shuffle?(100/hardShards).toFixed(2)+'% (1/'+hardShards+')':(100/virtShards).toFixed(5)+'%')+'</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'Combinatorial Gain':'零加机器隔离度增益')+'</span><strong>'+(st.shuffle?gain.toLocaleString()+'×':'1× (Baseline)')+'</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'With <code>N='+st.n+', k='+st.k+'</code>, hard sharding creates only <b>'+hardShards+'</b> rooms—a poison tenant takes down <b>'+(100/hardShards).toFixed(2)+'%</b> of customers. Shuffle sharding deals <b>'+virtShards.toLocaleString()+'</b> unique combinations (<b>'+gain.toLocaleString()+'×</b> isolation) with zero extra servers!'
:'同样是 <code>N='+st.n+'</code> 台节点给每租户分 <code>k='+st.k+'</code> 台，固定硬分片只有 <b>'+hardShards+'</b> 间房（一人发疯连累 <b>'+(100/hardShards).toFixed(2)+'%</b> 客户全挂）；混洗分片零成本变出 <b>'+virtShards.toLocaleString()+'</b> 种专属组合，全重叠概率暴降 <b>'+gain.toLocaleString()+'×</b>！')+'</div>';
};
box.addEventListener('click',e=>{const b=e.target.closest('[data-itw-shuf]');if(b){st.shuffle=b.dataset.itwShuf==='1';syncRender();}},{signal});
box.addEventListener('input',e=>{
if(e.target.matches('[data-itw-n]')){st.n=Number(e.target.value);syncRender();}
else if(e.target.matches('[data-itw-k]')){st.k=Number(e.target.value);syncRender();}
},{signal});
}else if(kind==='cpo-power-step-cdu'){
const st={supercap:true,tin:32};
const dew=17.6;
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive 122.4kW Rack dI/dt Supercap & Dew-Point Liquid Cooling Probe':'百千瓦机柜 80微秒功率阶跃超级电容削峰与露点防凝露探针');
const condense=st.tin<dew+3.0;
const vmin=st.supercap?53.1:41.2;
const flowLpm=(122.4*0.88/(4.184*11.5)*60).toFixed(1);
const wavePath=st.supercap
?'M 24 56 L 105 56 L 114 63 L 145 58 L 296 58'
:'M 24 56 L 105 56 L 112 138 L 132 126 L 160 142 L 296 142';
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Electro-Thermal':'机电热力学微件')+'</span><span class="itw-title">'+
(en?'72-GPU 68.4 kW dI/dt Busbar Clamp & Cold-Plate Dew-Point Guard':'72 卡 68.4kW 微秒阶跃削峰与冷板露点防凝露探针')+'</span></div><span class="itw-hint">'+
(en?'Toggle Supercap & scrub inlet water temperature':'开关超级电容并拨动进液水温观察母排与凝露红线')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 185">'+
'<line x1="24" y1="112" x2="296" y2="112" stroke="#ef4444" stroke-dasharray="4 3"/><text x="292" y="107" font-size="8.5" font-weight="700" fill="#ef4444" text-anchor="end">44V UVLO Trip Line</text>'+
'<path d="'+wavePath+'" fill="none" stroke="'+(st.supercap?'#10b981':'#ef4444')+'" stroke-width="3" stroke-linecap="round"/>'+
'<text x="28" y="44" font-size="10" font-weight="700" fill="'+(st.supercap?'#10b981':'#ef4444')+'">54V Busbar → Min '+vmin+' V '+(st.supercap?'(Clamped ✓)':'(RACK TRIP!)')+'</text>'+
'<rect x="24" y="148" width="272" height="24" rx="6" fill="'+(condense?'rgba(239,68,68,0.18)':'rgba(37,99,235,0.13)')+'" stroke="'+(condense?'#ef4444':'#2563eb')+'"/>'+
'<text x="160" y="164" font-size="9.5" font-weight="700" fill="'+(condense?'#ef4444':'#2563eb')+'" text-anchor="middle">'+
(condense?(en?'💧 CONDENSATION SHORT-CIRCUIT! T_in < Dew(17.6°C)+3°C':'💧 管壁结露短路报警！进液低于露点(17.6°C)+3°C'):(en?'✓ Dry Warm-Water Loop ('+st.tin+'°C → '+(st.tin+11.5).toFixed(1)+'°C · '+flowLpm+' L/min)':'✓ 安全无凝露温水冷板 ('+st.tin+'°C 进 → '+(st.tin+11.5).toFixed(1)+'°C 出 · '+flowLpm+' L/min)'))+'</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.supercap?'is-active':'')+'" data-itw-cap="1">'+(en?'54V Supercap Shelf ON ✓':'并联超级电容抽屉 ON ✓')+'</button>'+
'<button type="button" class="itw-pill '+(!st.supercap?'is-active':'')+'" data-itw-cap="0">'+(en?'Supercap OFF (AC Only!)':'无超级电容（母排塌陷!）')+'</button></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'CDU Supply Coolant Temp':'CDU 二次侧进液温度 T_in')+'</span><code>'+st.tin+' °C</code></label><input type="range" min="12" max="38" step="1" value="'+st.tin+'" data-itw-tin></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(st.supercap?'tone-good':'tone-bad')+'"><span>'+(en?'80μs +68.4kW Step Voltage':'80μs 同步唤醒母排最低电压')+'</span><strong>'+vmin+' V ('+(st.supercap?'1267A Buffered':'UVLO Reset!')+')</strong></div>'+
'<div class="itw-metric '+(!condense?'tone-good':'tone-bad')+'"><span>'+(en?'Dew-Point Safety Margin':'距机房露点安全裕度')+'</span><strong>'+(st.tin-dew>=0?'+':'')+(st.tin-dew).toFixed(1)+' °C '+(condense?'(< +3°C!)':'(Safe ✓)')+'</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'When 72 GPUs exit <code>All-Reduce</code> into GEMM within <code>80 μs</code>, current jumps <b>+1,267 A</b>—faster than AC rectifiers can react. Local supercapacitors clamp busbar droop while <b>32°C warm water</b> stays safely above the <code>17.6°C + 3°C</code> condensation line (PUE ~1.09).'
:'72 张卡结束通信屏障齐开矩阵乘的 <code>80 μs</code> 内母排猛抽 <b>+1,267 A</b>，工频整流环路根本来不及响应，必须靠本地超级电容兜底；同时试着把水温拉到 <code>15°C</code>，管壁立即跌穿 <code>17.6°C + 3°C</code> 防凝露红线触发短路告警！')+'</div>';
};
box.addEventListener('click',e=>{const b=e.target.closest('[data-itw-cap]');if(b){st.supercap=b.dataset.itwCap==='1';syncRender();}},{signal});
box.addEventListener('input',e=>{if(e.target.matches('[data-itw-tin]')){st.tin=Number(e.target.value);syncRender();}},{signal});
}else if(kind==='som-verifier-cascade'){
const st={step:2,waitMs:180,mode:'verifier'};
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive Set-of-Mark Quiescence & Verifier-Guided Cascade Probe':'Set-of-Mark 静默屏障与外部验证器级联路由交互探针');
const race=st.waitMs<120;
const isWrite=st.step===3;
const isHard=st.step===2;
const modelUsed=isWrite?'Frontier Pro + Human Gate':(st.mode==='pro'?'Frontier Pro ($5/1M)':(st.mode==='verifier'&&isHard?'Flash → Verifier → Pro ✓':'Fast Flash ($0.35/1M)'));
const costStr=st.mode==='pro'?'$0.2700':'$0.0783 (-71.0%)';
const passOk=!race&&!(st.mode==='self'&&isHard);
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Agent Harness':'智能体运行时微件')+'</span><span class="itw-title">'+
(en?'Set-of-Mark GUI Quiescence & External Verifier Cascade':'SoM 视觉锚定、180ms 静默屏障与外部验证器级联探针')+'</span></div><span class="itw-hint">'+
(en?'Click GUI marks [#1]..[#3] & test routing modes':'点击模拟屏幕上的 [#1]..[#3] 角标测试竞态与级联拦截')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 186">'+
'<rect x="14" y="14" width="292" height="158" rx="10" fill="rgba(15,23,42,0.06)" stroke="#64748b"/>'+
'<rect x="26" y="38" width="124" height="42" rx="6" fill="'+(st.step===1?'rgba(37,99,235,0.20)':'rgba(148,163,184,0.12)')+'" stroke="#2563eb" style="cursor:pointer" data-itw-mark="1"/>'+
'<text x="88" y="63" font-size="10" font-weight="700" fill="#2563eb" text-anchor="middle" style="pointer-events:none">[#1] '+(en?'Next Page (Easy)':'下一页翻表 (常规步)')+'</text>'+
'<rect x="168" y="38" width="126" height="42" rx="6" fill="'+(st.step===2?'rgba(245,158,11,0.22)':'rgba(148,163,184,0.12)')+'" stroke="#d97706" style="cursor:pointer" data-itw-mark="2"/>'+
'<text x="231" y="63" font-size="10" font-weight="700" fill="#d97706" text-anchor="middle" style="pointer-events:none">[#2] '+(en?'Tax Diff (Ambiguous)':'跨表税差归因 (高难步)')+'</text>'+
'<rect x="26" y="96" width="268" height="40" rx="6" fill="'+(st.step===3?'rgba(239,68,68,0.20)':'rgba(148,163,184,0.10)')+'" stroke="#ef4444" style="cursor:pointer" data-itw-mark="3"/>'+
'<text x="160" y="120" font-size="10" font-weight="800" fill="#ef4444" text-anchor="middle" style="pointer-events:none">[#3] '+(en?'Wire Transfer $50,000 (Irreversible Write!)':'确认对外打款 ¥50,000（不可逆高危写动作!）')+'</text>'+
'<text x="160" y="158" font-size="9.5" font-weight="700" fill="'+(passOk?'#10b981':'#ef4444')+'" text-anchor="middle">'+
(race?(en?'⚠ DOM Mid-Animation Race ('+st.waitMs+'ms < 180ms Quiescence)!':'⚠ 动画未稳抢跑误点 ('+st.waitMs+'ms < 180ms 静默屏障)!'):isWrite?(en?'🔒 Pre-Click Human Approval Fence Triggered ✓':'🔒 点击前已被不可逆副作用门禁拦截转人工审批 ✓'):(!passOk?(en?'❌ Flash Hallucinated 0.96 Self-Confidence!':'❌ 小模型盲目自信 0.96 漏检致整单走偏!'):('✓ '+modelUsed)))+'</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.mode==='verifier'?'is-active':'')+'" data-itw-cmode="verifier">'+(en?'External Verifier Cascade ✓':'外部确定性验证器级联 ✓')+'</button>'+
'<button type="button" class="itw-pill '+(st.mode==='self'?'is-active':'')+'" data-itw-cmode="self">'+(en?'Model Self-Logprob (Trap!)':'小模型自评置信度 (陷阱!)')+'</button>'+
'<button type="button" class="itw-pill '+(st.mode==='pro'?'is-active':'')+'" data-itw-cmode="pro">'+(en?'All Frontier Pro':'全程旗舰大模型')+'</button></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Post-Action UI Quiescence Wait':'动作后界面静默采样窗口')+'</span><code>'+st.waitMs+' ms</code></label><input type="range" min="10" max="240" step="10" value="'+st.waitMs+'" data-itw-wait></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(passOk?'tone-good':'tone-bad')+'"><span>'+(en?'18-Step Trajectory Outcome':'18 步任务端到端状态')+'</span><strong>'+(passOk?(isWrite?'Fenced Pre-Click ✓':'90.8% Verified Pass ✓'):(race?'Menu Race Loop!':'54% Silent Drift!'))+'</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'18-Step LLM Bill & Vision':'整单模型账单与视觉减负')+'</span><strong>'+costStr+' · 3.21× SoM</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'Click <code>[#1]</code>, <code>[#2]</code>, <code>[#3]</code>: External AST/DOM verifiers catch Flash errors on <code>[#2]</code> before state drift (saving <b>71.0%</b> vs All-Pro), whereas irreversible <code>[#3]</code> never allows trial clicks—blocking pre-execution for human sign-off.'
:'点击上方屏幕里的 <code>[#1]</code>、<code>[#2]</code>、<code>[#3]</code>：常规步 <code>[#1]</code> 小模型秒过；高歧义步 <code>[#2]</code> 若信小模型自评会盲信翻车，靠外部确定性验证器秒级升级旗舰模型立省 <b>71.0%</b> 成本；高危打款步 <code>[#3]</code> 则在点击发生前直接强制挂起转人工确认！')+'</div>';
};
box.addEventListener('click',e=>{
const m=e.target.closest('[data-itw-mark]');
if(m){st.step=Number(m.dataset.itwMark);syncRender();return;}
const c=e.target.closest('[data-itw-cmode]');
if(c){st.mode=c.dataset.itwCmode;syncRender();}
},{signal});
box.addEventListener('input',e=>{if(e.target.matches('[data-itw-wait]')){st.waitMs=Number(e.target.value);syncRender();}},{signal});
}else if(kind==='roofline-ridge-probe'){
const st={ai:16,fp8:false};
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive GPU Roofline Arithmetic Intensity & Ridge-Point Probe':'Roofline 屋顶线算术强度拐点与带宽/算力墙交互探针');
const bwTbs=3.35;
const peakTf=st.fp8?1979:989;
const ridge=Math.round(peakTf/bwTbs);
const actualTf=Math.min(peakTf,st.ai*bwTbs);
const memBound=st.ai<ridge;
const utilPct=Math.min(100,(actualTf/peakTf)*100);
const mapX=x=>36+Math.round((Math.log2(Math.max(1,x))/10)*256);
const mapY=y=>154-Math.round((Math.log2(Math.max(2,y))/11)*116);
const rx=mapX(ridge),ry=mapY(peakTf),px=mapX(st.ai),py=mapY(actualTf);
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Roofline Law':'屋顶线物理微件')+'</span><span class="itw-title">'+
(en?'Arithmetic Intensity (FLOP/Byte) vs HBM3 Bandwidth & Tensor Core Roof':'算术强度 (FLOP/B) 穿越 HBM3 带宽斜坡与 Tensor Core 算力屋顶')+'</span></div><span class="itw-hint">'+
(en?'Slide I = FLOP/Byte across the Ridge Point':'拖动算术强度跨过拐点观察访存受限 → 算力受限切换')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 186">'+
'<line x1="36" y1="154" x2="296" y2="154" stroke="#64748b" stroke-width="1.4"/>'+
'<line x1="36" y1="24" x2="36" y2="154" stroke="#64748b" stroke-width="1.4"/>'+
'<path d="M 36 '+mapY(bwTbs)+' L '+rx+' '+ry+' L 296 '+ry+'" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>'+
'<line x1="'+rx+'" y1="'+ry+'" x2="'+rx+'" y2="154" stroke="#f59e0b" stroke-dasharray="4 3"/>'+
'<text x="'+rx+'" y="170" font-size="9" font-weight="700" fill="#d97706" text-anchor="middle">Ridge '+ridge+' F/B</text>'+
'<circle cx="'+px+'" cy="'+py+'" r="6.5" fill="'+(memBound?'#ef4444':'#10b981')+'" stroke="#fff" stroke-width="1.8"/>'+
'<text x="'+Math.min(252,Math.max(76,px))+'" y="'+Math.max(22,py-10)+'" font-size="9.8" font-weight="800" fill="'+(memBound?'#ef4444':'#10b981')+'" text-anchor="middle">'+actualTf.toFixed(1)+' TFLOPS</text>'+
'<text x="292" y="'+(ry-6)+'" font-size="8.8" font-weight="700" fill="#2563eb" text-anchor="end">'+(st.fp8?'FP8 Roof 1979 TF':'BF16 Roof 989 TF')+'</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-slider-row"><label><span>'+(en?'Arithmetic Intensity I':'算术强度 I = FLOPs / Byte')+'</span><code>'+st.ai+' FLOP/B</code></label><input type="range" min="1" max="512" step="1" value="'+st.ai+'" data-itw-ai></div>'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.ai<=2?'is-active':'')+'" data-itw-preset="1">'+(en?'Decode B=1 (1 F/B)':'Decode 单并发 (1 F/B)')+'</button>'+
'<button type="button" class="itw-pill '+(st.ai===64?'is-active':'')+'" data-itw-preset="64">'+(en?'Batched B=64':'连续批 B=64')+'</button>'+
'<button type="button" class="itw-pill '+(st.ai>=320?'is-active':'')+'" data-itw-preset="360">'+(en?'Prefill GEMM (360)':'Prefill 矩阵乘 (360)')+'</button>'+
'<button type="button" class="itw-pill '+(st.fp8?'is-active':'')+'" data-itw-fp8>'+(st.fp8?'FP8 TensorCore':'BF16 TensorCore')+'</button></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(memBound?'tone-bad':'tone-good')+'"><span>'+(en?'Hardware Bottleneck Regime':'当前硬件受限区')+'</span><strong>'+(memBound?(en?'HBM Bandwidth-Bound!':'HBM 显存带宽卡死!'):(en?'Tensor Core Saturated ✓':'Tensor Core 满载 ✓'))+'</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'Attainable Compute / MFU Ceiling':'可达算力天花板 (占峰值)')+'</span><strong>'+actualTf.toFixed(1)+' TF ('+utilPct.toFixed(1)+'%)</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'At <code>I = '+st.ai+' FLOP/B</code> against a <b>'+ridge+' FLOP/B</b> ridge point (<code>'+peakTf+' TF ÷ 3.35 TB/s</code>), buying faster Tensor Cores yields <b>'+(memBound?'0% speedup—only batching, KV compression, or SRAM fusion moves you right!':'direct linear speedup because HBM bandwidth is no longer the bottleneck!')+'</b>'
:'在 <code>3.35 TB/s</code> 显存带宽与 <code>'+peakTf+' TFLOPS</code> 峰值下，屋顶拐点高达 <b>'+ridge+' FLOP/B</b>：处于左侧斜坡（如 <code>I='+st.ai+'</code>）时'+(memBound?'<b>单纯堆算力 0 收益，唯有增大批大小、FP8 减半搬运或算子融合才能向右爬坡！</b>':'<b>已跨过拐点吃满计算屋顶，FP8 翻倍算力直接兑换吞吐！</b>'))+'</div>';
};
box.addEventListener('input',e=>{if(e.target.matches('[data-itw-ai]')){st.ai=Number(e.target.value);syncRender();}},{signal});
box.addEventListener('click',e=>{
const p=e.target.closest('[data-itw-preset]');
if(p){st.ai=Number(p.dataset.itwPreset);syncRender();return;}
if(e.target.closest('[data-itw-fp8]')){st.fp8=!st.fp8;syncRender();}
},{signal});
}else if(kind==='sram-flash-tiling'){
const st={seqK:32,tile:128,flash:true};
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive FlashAttention SRAM Tiling & O(N^2) HBM Folding Probe':'FlashAttention 片上 SRAM 分块在线 Softmax 与 HBM 读写折叠器');
const n=st.seqK*1024;
const naiveMatGib=(n*n*2)/(1024**3);
const sramKb=Math.round((st.tile*128*2*3+st.tile*st.tile*4)/1024);
const hbmReadGib=st.flash?((n*128*2*4)/(1024**3)):(naiveMatGib*2.5+(n*128*2*4)/(1024**3));
const nTiles=Math.min(8,Math.max(2,Math.round(256/st.tile)*2));
let tilesSVG='';
for(let r=0;r<4;r++){
for(let c=0;c<4;c++){
if(c>r)continue;
const x=24+c*32,y=34+r*32;
const onSram=st.flash&&r===2&&c<=2;
tilesSVG+='<rect x="'+x+'" y="'+y+'" width="28" height="28" rx="4" fill="'+(st.flash?(onSram?'rgba(16,185,129,0.30)':'rgba(37,99,235,0.10)'):'rgba(239,68,68,0.24)')+'" stroke="'+(st.flash?(onSram?'#10b981':'#2563eb'):'#ef4444')+'"/>';
}
}
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'IO-Aware Kernel':'片上 IO 感知微件')+'</span><span class="itw-title">'+
(en?'Naive O(N²) HBM Matrix vs FlashAttention SRAM Online-Softmax Tiling':'标准注意力 O(N²) 显存爆炸 vs FlashAttention SRAM 在线分块折叠')+'</span></div><span class="itw-hint">'+
(en?'Scrub sequence length N & SRAM tile width':'拉高上下文长度 N 观察 N×N 矩阵在片上 SRAM 内免落盘消融')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 186">'+tilesSVG+
'<text x="86" y="24" font-size="9.5" font-weight="700" fill="#64748b" text-anchor="middle">N×N ('+st.seqK+'K × '+st.seqK+'K)</text>'+
'<rect x="172" y="34" width="132" height="126" rx="9" fill="'+(st.flash?'rgba(16,185,129,0.12)':'rgba(239,68,68,0.13)')+'" stroke="'+(st.flash?'#10b981':'#ef4444')+'"/>'+
'<text x="238" y="56" font-size="10" font-weight="800" fill="'+(st.flash?'#10b981':'#ef4444')+'" text-anchor="middle">'+(st.flash?'On-Chip SRAM (19 TB/s)':'Off-Chip HBM Spill!')+'</text>'+
'<text x="238" y="80" font-size="9.5" fill="#64748b" text-anchor="middle">'+(st.flash?('Tile '+st.tile+'×'+st.tile+' = '+sramKb+' KB'):'Materialize S & P:')+'</text>'+
'<text x="238" y="104" font-size="12.5" font-weight="800" fill="'+(st.flash?'#10b981':'#ef4444')+'" text-anchor="middle">'+(st.flash?'0 B N×N in HBM ✓':naiveMatGib.toFixed(2)+' GiB / Head!')+'</text>'+
'<text x="238" y="132" font-size="8.8" font-weight="700" fill="#2563eb" text-anchor="middle">o ← o·e^(m_old−m_new)</text>'+
'<text x="238" y="148" font-size="8.5" fill="#64748b" text-anchor="middle">Exact (0 Approx Error)</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.flash?'is-active':'')+'" data-itw-fa="1">'+(en?'FlashAttention Tiled ✓':'FlashAttention 在线分块 ✓')+'</button>'+
'<button type="button" class="itw-pill '+(!st.flash?'is-active':'')+'" data-itw-fa="0">'+(en?'Standard Materialized O(N²)':'标准全量写回 HBM (OOM!)')+'</button></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Sequence Length N':'序列上下文长度 N')+'</span><code>'+st.seqK+'K ('+n.toLocaleString()+')</code></label><input type="range" min="4" max="64" step="4" value="'+st.seqK+'" data-itw-seqk></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'SRAM Block Tile Width B_c':'片上 SRAM 分块边长 B_c')+'</span><code>'+st.tile+' × '+st.tile+' ('+sramKb+' KB)</code></label><input type="range" min="64" max="192" step="64" value="'+st.tile+'" data-itw-tile></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(st.flash?'tone-good':'tone-bad')+'"><span>'+(en?'Single-Head N×N HBM Matrix':'单头 N×N 中间矩阵占显存')+'</span><strong>'+(st.flash?'0.00 GiB (Linear O(N))':naiveMatGib.toFixed(2)+' GiB (32H='+(naiveMatGib*32).toFixed(0)+'G!)')+'</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'HBM Traffic per Head':'单头 HBM 往返总流量')+'</span><strong>'+(hbmReadGib<0.05?(hbmReadGib*1024).toFixed(1)+' MiB':hbmReadGib.toFixed(2)+' GiB')+'</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'At <code>N='+st.seqK+'K</code>, materializing <code>Q·K^T</code> across 32 heads would demand <b>'+(naiveMatGib*32).toFixed(0)+' GiB</b> of HBM! Online Softmax updates running max <code>m</code> and rescales partial sums inside a <b>'+sramKb+' KB</b> on-chip SRAM tile—exact to floating-point precision with 0 B of <code>N×N</code> HBM writes.'
:'在 <code>N='+st.seqK+'K</code> 时，32 个注意力头若按教科书公式落盘 <code>N×N</code> 分数表要吃掉惊人的 <b>'+(naiveMatGib*32).toFixed(0)+' GiB</b> 显存！靠在线重缩放因子 <code>exp(m_old - m_new)</code> 在仅 <b>'+sramKb+' KB</b> 的片上高速 SRAM 内边流式累加边修正，显存降回线性且零近似误差。')+'</div>';
};
box.addEventListener('click',e=>{const b=e.target.closest('[data-itw-fa]');if(b){st.flash=b.dataset.itwFa==='1';syncRender();}},{signal});
box.addEventListener('input',e=>{
if(e.target.matches('[data-itw-seqk]')){st.seqK=Number(e.target.value);syncRender();}
else if(e.target.matches('[data-itw-tile]')){st.tile=Number(e.target.value);syncRender();}
},{signal});
}else if(kind==='raft-lease-fencing'){
const st={gcMs:3200,fenced:true};
const leaseMs=2000;
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive Distributed GC Pause Split-Brain & Storage Fencing Token Gate':'分布式 GC 停顿脑裂与单调递增 Fencing Token 存储护栏');
const expired=st.gcMs>leaseMs;
const corrupted=expired&&!st.fenced;
const wakeX=Math.min(286,60+Math.round((st.gcMs/5000)*226));
const expX=60+Math.round((leaseMs/5000)*226);
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Consensus Fence':'分布式栅栏微件')+'</span><span class="itw-title">'+
(en?'Zombie Leader GC Pause vs Monotonic Storage Fencing Token':'旧主节点 GC 假死脑裂 vs 存储层单调 Fencing Token 硬拦截')+'</span></div><span class="itw-hint">'+
(en?'Drag Leader 1 GC pause past 2000ms lease expiry':'把旧主 GC 停顿拖过 2000ms 租约到期线观察脑裂写冲突')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 186">'+
'<line x1="'+expX+'" y1="20" x2="'+expX+'" y2="156" stroke="#f59e0b" stroke-dasharray="4 3" stroke-width="1.8"/>'+
'<text x="'+expX+'" y="15" font-size="8.8" font-weight="700" fill="#d97706" text-anchor="middle">Lease 2000ms</text>'+
'<rect x="60" y="32" width="'+(wakeX-60)+'" height="26" rx="5" fill="rgba(239,68,68,0.22)" stroke="#ef4444"/>'+
'<text x="'+((60+wakeX)/2)+'" y="49" font-size="8.8" font-weight="700" fill="#ef4444" text-anchor="middle">L1 GC Pause ('+st.gcMs+'ms · tok=41)</text>'+
(expired
?'<rect x="'+expX+'" y="74" width="'+(292-expX)+'" height="26" rx="5" fill="rgba(16,185,129,0.20)" stroke="#10b981"/>'+
'<text x="'+((expX+292)/2)+'" y="91" font-size="8.8" font-weight="700" fill="#10b981" text-anchor="middle">L2 Elected (tok=42 Writes)</text>'
:'')+
'<rect x="30" y="124" width="262" height="38" rx="8" fill="'+(corrupted?'rgba(239,68,68,0.18)':'rgba(16,185,129,0.14)')+'" stroke="'+(corrupted?'#ef4444':'#10b981')+'"/>'+
'<text x="161" y="147" font-size="9.8" font-weight="800" fill="'+(corrupted?'#ef4444':'#10b981')+'" text-anchor="middle">'+
(!expired?(en?'✓ Within Lease (<2000ms): L1 tok=41 Valid':'✓ 租约未过期 (<2000ms)：旧主 tok=41 正常写入')
:corrupted?(en?'💥 SPLIT-BRAIN CORRUPTION! Zombie tok=41 Overwrote 42!':'💥 脑裂脏覆写事故！苏醒僵尸主 tok=41 覆盖了新主数据!')
:(en?'🛡️ STORAGE REJECTED tok=41 (< max_seen 42) ✓':'🛡️ 存储层拒绝旧令牌 tok=41 (< 已落盘 42) 零脑裂 ✓'))+'</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-slider-row"><label><span>'+(en?'Old Leader GC / Network Pause':'旧主节点 GC / 调度假死时长')+'</span><code>'+st.gcMs+' ms</code></label><input type="range" min="400" max="4800" step="200" value="'+st.gcMs+'" data-itw-gc></div>'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.fenced?'is-active':'')+'" data-itw-fence="1">'+(en?'Storage Fencing Token ✓':'存储校验单调 Fencing Token ✓')+'</button>'+
'<button type="button" class="itw-pill '+(!st.fenced?'is-active':'')+'" data-itw-fence="0">'+(en?'Local Wall-Clock Lease Only!':'仅信本地时钟租约 (危险!)')+'</button></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(corrupted?'tone-bad':'tone-good')+'"><span>'+(en?'Zombie Write Fate (tok=41)':'僵尸旧主恢复后写请求结局')+'</span><strong>'+(!expired?'Committed (41)':corrupted?'CORRUPTED STATE!':'409 Rejected (41 < 42)')+'</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'Storage High-Water Token':'存储层当前最高任期号')+'</span><strong>max_token = '+(expired?'42 (New Leader)':'41 (Leader 1)')+'</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'A process paused right after checking <code>now() < lease_expiry</code> wakes up '+st.gcMs+'ms later believing it still holds the lock! Only requiring storage itself to enforce <code>write.token >= max_seen_token</code> makes split-brain writes mathematically impossible.'
:'旧主刚检查完“租约未到期”就在发包前瞬间卡进 <code>'+st.gcMs+' ms</code> GC 停顿，醒来时它根本不知道人间已换了新主（<code>tok=42</code>）！唯有让底层存储亲自比对拒绝一切 <code>token < 42</code> 的滞后请求，才能在数学上根除脑裂覆写。')+'</div>';
};
box.addEventListener('input',e=>{if(e.target.matches('[data-itw-gc]')){st.gcMs=Number(e.target.value);syncRender();}},{signal});
box.addEventListener('click',e=>{const b=e.target.closest('[data-itw-fence]');if(b){st.fenced=b.dataset.itwFence==='1';syncRender();}},{signal});
}else if(kind==='grpo-advantage-group'){
const st={rewards:[1,0,1,0,0,1,0,0],criticFree:true,psiB:7};
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive GRPO Group-Relative Advantage & 16-Psi Critic Memory Probe':'GRPO 组内相对优势归一化与砍掉 16Ψ Critic 显存账本探针');
const g=st.rewards.length;
const mean=st.rewards.reduce((a,b)=>a+b,0)/g;
const variance=st.rewards.reduce((a,r)=>a+(r-mean)**2,0)/g;
const std=Math.sqrt(variance)||1;
const advs=st.rewards.map(r=>(r-mean)/std);
const criticSavedGb=st.criticFree?st.psiB*16:0;
const totalRlGb=st.psiB*16+(st.criticFree?0:st.psiB*16)+st.psiB*2;
let barsSVG='<line x1="20" y1="96" x2="300" y2="96" stroke="#64748b" stroke-dasharray="3 3"/>';
advs.forEach((a,i)=>{
const x=26+i*34,pass=st.rewards[i]>0.5;
const h=Math.min(58,Math.max(8,Math.round(Math.abs(a)*34)));
const y=a>=0?96-h:96;
barsSVG+='<rect x="'+x+'" y="'+y+'" width="24" height="'+h+'" rx="4" fill="'+(a>=0?'rgba(16,185,129,0.28)':'rgba(239,68,68,0.24)')+'" stroke="'+(a>=0?'#10b981':'#ef4444')+'" style="cursor:pointer" data-itw-ridx="'+i+'"/>'+
'<text x="'+(x+12)+'" y="'+(a>=0?y-6:y+h+12)+'" font-size="8.5" font-weight="700" fill="'+(a>=0?'#10b981':'#ef4444')+'" text-anchor="middle">'+(a>=0?'+':'')+a.toFixed(2)+'</text>'+
'<text x="'+(x+12)+'" y="174" font-size="8.5" font-weight="700" fill="#64748b" text-anchor="middle">G'+(i+1)+(pass?'✓':'✕')+'</text>';
});
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'RL Systems':'强化学习系统微件')+'</span><span class="itw-title">'+
(en?'PPO 16Ψ Value Critic vs GRPO Group-Relative Baseline (G=8)':'传统 PPO 16Ψ 价值网显存税 vs GRPO 组内自归一化优势 (G=8)')+'</span></div><span class="itw-hint">'+
(en?'Click any rollout bar G1..G8 to toggle sandbox Pass/Fail':'点击任意采样柱 G1..G8 切换沙箱单测通过/失败观察组内优势重平衡')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 186">'+
'<text x="160" y="18" font-size="9.5" font-weight="700" fill="#2563eb" text-anchor="middle">A_i = (r_i − μ='+mean.toFixed(2)+') / σ='+std.toFixed(2)+'</text>'+
barsSVG+'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.criticFree?'is-active':'')+'" data-itw-grpo="1">'+(en?'GRPO (Zero Critic ✓)':'GRPO 组内基线 (零 Critic ✓)')+'</button>'+
'<button type="button" class="itw-pill '+(!st.criticFree?'is-active':'')+'" data-itw-grpo="0">'+(en?'Classic PPO (+16Ψ Critic)':'传统 PPO (+16Ψ 价值网)')+'</button></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Policy Parameter Scale Ψ':'策略模型参数规模 Ψ')+'</span><code>'+st.psiB+'B Params</code></label><input type="range" min="7" max="70" step="7" value="'+st.psiB+'" data-itw-psi></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(st.criticFree?'tone-good':'tone-bad')+'"><span>'+(en?'Static Model + Adam HBM':'模型+优化器静态总显存')+'</span><strong>'+totalRlGb+' GB '+(st.criticFree?'(-'+criticSavedGb+' GB Saved!)':'(Bloated!)')+'</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'Group Mean Advantage ΣA_i':'组内相对优势代数和')+'</span><strong>0.000 (Self-Centered ✓)</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'Training a separate Value Critic for a <code>'+st.psiB+'B</code> model burns an extra <b>'+(st.psiB*16)+' GB</b> of weights, gradients, and FP32 Adam states! GRPO samples <code>G=8</code> rollouts per prompt and uses their own group mean <code>μ='+mean.toFixed(2)+'</code> as baseline—freeing that HBM for long Chain-of-Thought KV caches.'
:'为 <code>'+st.psiB+'B</code> 模型维护同等大小的 PPO Critic 价值网（含梯度与 FP32 Adam 状态）要额外吃掉整整 <b>'+(st.psiB*16)+' GB</b> 显存！GRPO 对同一道题并发采样 <code>G=8</code> 条轨迹互相比分，零价值网即可算出零均值优势信号，省下的海量显存正好喂给长思维链 Rollout！')+'</div>';
};
box.addEventListener('click',e=>{
const r=e.target.closest('[data-itw-ridx]');
if(r){const idx=Number(r.dataset.itwRidx);st.rewards[idx]=st.rewards[idx]>0.5?0:1;syncRender();return;}
const gBtn=e.target.closest('[data-itw-grpo]');
if(gBtn){st.criticFree=gBtn.dataset.itwGrpo==='1';syncRender();}
},{signal});
box.addEventListener('input',e=>{if(e.target.matches('[data-itw-psi]')){st.psiB=Number(e.target.value);syncRender();}},{signal});
}else if(kind==='littles-law-autoscaler'){
const st={rps:180,bootSec:120,scaledPods:6};
const baseCap=120;
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive Queue Backlog Conservation & Cold-Start Autoscaler Probe':'流量突增积压守恒定律与扩容冷启动排空交互探针');
const newCap=st.scaledPods*40;
const deficitRate=Math.max(0,st.rps-baseCap);
const peakDebt=deficitRate*st.bootSec;
const netDrain=newCap-st.rps;
const drainSec=peakDebt===0?0:(netDrain>0?Math.ceil(peakDebt/netDrain):-1);
const totalSec=drainSec>=0?(peakDebt===0?0:st.bootSec+drainSec):-1;
const peakX=48+Math.round((st.bootSec/500)*240);
const endX=drainSec>0?Math.min(296,peakX+Math.round((drainSec/500)*240)):(peakDebt===0?peakX:296);
const peakY=peakDebt===0?146:Math.max(36,146-Math.round(Math.min(110,peakDebt/110)));
const poly=peakDebt===0?'48,146 296,146':(drainSec>0?('48,146 '+peakX+','+peakY+' '+endX+',146'):('48,146 '+peakX+','+peakY+' 296,28'));
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Capacity Law':'容量排队微件')+'</span><span class="itw-title">'+
(en?'Queue Backlog Conservation: Cold-Start Accumulation & Net Drain':'积压守恒定律：冷启动欠账三角与扩容净排空耗时')+'</span></div><span class="itw-hint">'+
(en?'Scrub arrival rate λ & pod cold-start seconds':'调节流量到达率 λ 与新副本准备预热耗时')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 186">'+
'<line x1="36" y1="146" x2="300" y2="146" stroke="#64748b" stroke-width="1.5"/>'+
'<polyline points="'+poly+'" fill="'+(drainSec<0?'rgba(239,68,68,0.22)':'rgba(37,99,235,0.18)')+'" stroke="'+(drainSec<0?'#ef4444':'#2563eb')+'" stroke-width="2.8"/>'+
'<line x1="'+peakX+'" y1="26" x2="'+peakX+'" y2="152" stroke="#f59e0b" stroke-dasharray="4 3"/>'+
'<text x="'+Math.min(248,Math.max(72,peakX))+'" y="'+Math.max(22,peakY-8)+'" font-size="9.5" font-weight="800" fill="'+(peakDebt>0?'#d97706':'#10b981')+'" text-anchor="middle">'+(en?'Peak Debt: ':'峰值积压: ')+peakDebt.toLocaleString()+'</text>'+
'<text x="168" y="170" font-size="9.2" font-weight="700" fill="'+(drainSec<0?'#ef4444':'#10b981')+'" text-anchor="middle">'+
(drainSec<0?(en?'⚠ UNBOUNDED QUEUE! New Cap ('+newCap+') <= Arrival ('+st.rps+')':'⚠ 队列无限爆炸！扩容后总算力 ('+newCap+') 仍追不上到达率 ('+st.rps+')')
:(en?'✓ Full Backlog Drained at t = '+totalSec+' s (Net +'+netDrain+' rps)':'✓ 历史积压在 t = '+totalSec+' 秒彻底排空（净消峰 +'+netDrain+' 单/秒）'))+'</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-slider-row"><label><span>'+(en?'Traffic Arrival Rate λ':'突增请求到达率 λ (旧容量 120/s)')+'</span><code>'+st.rps+' req/s</code></label><input type="range" min="100" max="250" step="10" value="'+st.rps+'" data-itw-rps></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Detect + Pull + Warmup Delay':'观测决策+拉镜像+预热总延迟')+'</span><code>'+st.bootSec+' s</code></label><input type="range" min="20" max="180" step="20" value="'+st.bootSec+'" data-itw-boot></div>'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.scaledPods===5?'is-active':'')+'" data-itw-pods="5">'+(en?'Scale to 5 Pods (200/s)':'扩至 5 副本 (200/s)')+'</button>'+
'<button type="button" class="itw-pill '+(st.scaledPods===6?'is-active':'')+'" data-itw-pods="6">'+(en?'Scale to 6 Pods (240/s)':'扩至 6 副本 (240/s)')+'</button></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(peakDebt>5000?'tone-bad':'tone-good')+'"><span>'+(en?'Cold-Start Backlog Debt':'扩容就绪前攒下旧债')+'</span><strong>'+peakDebt.toLocaleString()+' reqs</strong></div>'+
'<div class="itw-metric '+(drainSec<0?'tone-bad':'tone-good')+'"><span>'+(en?'End-to-End Recovery Time':'从突增到彻底排空总耗时')+'</span><strong>'+(drainSec<0?'∞ (Shed Load!)':totalSec+' s ('+st.bootSec+'+'+drainSec+')')+'</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'New pods ready at <code>t='+st.bootSec+'s</code> do NOT erase the <b>'+peakDebt.toLocaleString()+'</b> queued requests! Only the net surplus <code>('+newCap+' - '+st.rps+') = '+netDrain+' rps</code> drains old debt—proving why pre-warmed pools and early load-shedding beat reactive HPA.'
:'新副本在 <code>t='+st.bootSec+'s</code> 就绪并不会让前面积攒的 <b>'+peakDebt.toLocaleString()+'</b> 单自动消失！扩容后每秒只有净富余的 <code>('+newCap+' − '+st.rps+') = '+netDrain+' 单</code> 能用来慢慢还旧债——这就是为什么反应式扩容必须配合队列上限提前拒绝（Load Shedding）。')+'</div>';
};
box.addEventListener('input',e=>{
if(e.target.matches('[data-itw-rps]')){st.rps=Number(e.target.value);syncRender();}
else if(e.target.matches('[data-itw-boot]')){st.bootSec=Number(e.target.value);syncRender();}
},{signal});
box.addEventListener('click',e=>{const p=e.target.closest('[data-itw-pods]');if(p){st.scaledPods=Number(p.dataset.itwPods);syncRender();}},{signal});
}else if(kind==='slo-burn-critical-path'){
const st={errBp:15,slo999:true};
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive Multi-Window SLO Error-Budget Burn Rate & Critical Path Probe':'多窗口 SLO 错误预算燃烧率与分布式追踪关键路径探针');
const budgetPct=st.slo999?0.1:0.01;
const errPct=st.errBp/10;
const burn=errPct/budgetPct;
const exhaustHrs=(720/Math.max(0.01,burn));
const action=burn>=14.4?'PAGE_CRIT':burn>=6.0?'PAGE_WARN':burn>=1.0?'TICKET':'HEALTHY';
const barW=Math.min(256,Math.max(10,Math.round(Math.log2(burn+1)/7.5*256)));
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'SRE Telemetry':'SRE 可观测微件')+'</span><span class="itw-title">'+
(en?'Multi-Window SLO Burn Rate (14.4× Page Gate) & Critical Path':'多窗口 SLO 错误预算燃烧率（14.4× 呼死人门限）与耗时归因')+'</span></div><span class="itw-hint">'+
(en?'Scrub live error rate against 30-day error budget':'拖动实时错误率观察 30 天错误预算耗尽倒计时与告警分级')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 186">'+
'<rect x="28" y="34" width="264" height="26" rx="6" fill="rgba(148,163,184,0.14)" stroke="#64748b"/>'+
'<rect x="28" y="34" width="'+barW+'" height="26" rx="6" fill="'+(burn>=6?'#ef4444':burn>=1?'#f59e0b':'#10b981')+'"/>'+
'<text x="160" y="24" font-size="9.8" font-weight="800" fill="'+(burn>=6?'#ef4444':'#2563eb')+'" text-anchor="middle">Burn Rate = '+burn.toFixed(1)+'× ('+(st.slo999?'99.9% SLO · 43.2m/mo':'99.99% SLO · 4.32m/mo')+')</text>'+
'<text x="28" y="84" font-size="9" font-weight="700" fill="#64748b">'+(en?'Trace Critical Path (320ms Total):':'分布式 Trace 关键路径拆解 (总耗时 320ms):')+'</text>'+
'<rect x="28" y="94" width="44" height="18" rx="4" fill="#2563eb"/><text x="50" y="106" font-size="8" fill="#fff" text-anchor="middle">TLS 25</text>'+
'<rect x="76" y="94" width="52" height="18" rx="4" fill="#10b981"/><text x="102" y="106" font-size="8" fill="#fff" text-anchor="middle">Auth 35</text>'+
'<rect x="132" y="94" width="160" height="18" rx="4" fill="#ef4444"/><text x="212" y="106" font-size="8" font-weight="700" fill="#fff" text-anchor="middle">DB Lock Wait 260ms (81%!)</text>'+
'<text x="160" y="156" font-size="10" font-weight="800" fill="'+(burn>=6?'#ef4444':burn>=1?'#d97706':'#10b981')+'" text-anchor="middle">'+
(action==='PAGE_CRIT'?(en?'🚨 P1 PAGE (1h+5m > 14.4× · 2% Budget in 1h!)':'🚨 P1 紧急电话唤醒 (1h+5m 双窗 > 14.4× · 1小时烧穿2%预算!)')
:action==='PAGE_WARN'?(en?'⚠ P2 PAGE (6h+30m > 6.0× · 5% Budget in 6h)':'⚠ P2 告警唤醒 (6h+30m 双窗 > 6.0× · 6小时烧掉5%预算)')
:action==='TICKET'?(en?'📋 Ticket Only (1.0×–6.0× Slow Burn)':'📋 仅建工单跟进 (1.0×–6.0× 慢速消耗，免半夜误叫醒)')
:(en?'✓ Within Monthly Error Budget (< 1.0× Burn)':'✓ 处于月度错误预算安全水位内 (< 1.0× 燃烧率)'))+'</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-slider-row"><label><span>'+(en?'Observed Request Error Rate':'当前观测请求错误率')+'</span><code>'+errPct.toFixed(2)+'%</code></label><input type="range" min="1" max="30" step="1" value="'+st.errBp+'" data-itw-err></div>'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.slo999?'is-active':'')+'" data-itw-slo="1">99.9% SLO (43.2 min)</button>'+
'<button type="button" class="itw-pill '+(!st.slo999?'is-active':'')+'" data-itw-slo="0">99.99% SLO (4.32 min)</button></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(burn>=6?'tone-bad':'tone-good')+'"><span>'+(en?'Budget Exhaustion Countdown':'按此速率烧光全月预算耗时')+'</span><strong>'+(exhaustHrs<24?exhaustHrs.toFixed(1)+' hrs':(exhaustHrs/24).toFixed(1)+' days')+'</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'Alert Routing Decision':'多窗口告警路由动作')+'</span><strong>'+action+' ('+burn.toFixed(1)+'×)</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'Raw error thresholds flood SREs with false alarms on brief spikes or miss fatal 0.2% leaks. Pairing a <b>long window (1h)</b> with a <b>short reset window (5m)</b> at <code>14.4×</code> burn pages humans only when >=2% of the 30-day budget is actively burning—and stops paging the instant rollback succeeds!'
:'固定阈值告警要么在几秒抖动时半夜乱叫人，要么漏掉持续烧光月度预算的温水煮青蛙。Google SRE 双窗口燃烧率法则要求 <b>1h 长窗与 5m 短窗同时越过 14.4×</b> 才打电话，且回滚生效后 5m 短窗一归零立刻止叫！')+'</div>';
};
box.addEventListener('input',e=>{if(e.target.matches('[data-itw-err]')){st.errBp=Number(e.target.value);syncRender();}},{signal});
box.addEventListener('click',e=>{const b=e.target.closest('[data-itw-slo]');if(b){st.slo999=b.dataset.itwSlo==='1';syncRender();}},{signal});
}else if(kind==='rag-rrf-token-budget'){
const st={rBm25:1,rVec:9,k:60,revoked:false};
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive Hybrid BM25 + Vector RRF Fusion & Cited Token Budget Probe':'BM25 + 向量倒数排名融合 RRF 与有源上下文预算探针');
const rrfDoc1=1/(st.k+st.rBm25)+1/(st.k+st.rVec);
const rrfDoc2=1/(st.k+4)+1/(st.k+4);
const win1=rrfDoc1>=rrfDoc2;
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Verifiable RAG':'可验证检索微件')+'</span><span class="itw-title">'+
(en?'Reciprocal Rank Fusion RRF(k) & Assembly-Time ACL Token Gate':'倒数排名融合 RRF(k) 免量纲校准与拼装期权限预算门禁')+'</span></div><span class="itw-hint">'+
(en?'Adjust BM25 & Vector ranks + test ACL revocation':'调节双路召回名次并测试发送前最后一刻权限撤回拦截')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 186">'+
'<rect x="22" y="26" width="276" height="44" rx="8" fill="'+(win1?'rgba(16,185,129,0.16)':'rgba(37,99,235,0.10)')+'" stroke="'+(win1?'#10b981':'#2563eb')+'"/>'+
'<text x="34" y="45" font-size="9.5" font-weight="800" fill="#2563eb">Doc A (Exact Error Code): BM25 #'+st.rBm25+' + Vec #'+st.rVec+'</text>'+
'<text x="34" y="61" font-size="9" font-weight="700" fill="#10b981">RRF = 1/('+st.k+'+'+st.rBm25+') + 1/('+st.k+'+'+st.rVec+') = '+rrfDoc1.toFixed(5)+'</text>'+
'<rect x="22" y="78" width="276" height="38" rx="8" fill="rgba(148,163,184,0.12)" stroke="#64748b"/>'+
'<text x="34" y="95" font-size="9.2" font-weight="700" fill="#64748b">Doc B (Consensus Match #4 + #4): RRF = '+rrfDoc2.toFixed(5)+'</text>'+
'<rect x="22" y="128" width="276" height="40" rx="8" fill="'+(st.revoked?'rgba(239,68,68,0.18)':'rgba(37,99,235,0.12)')+'" stroke="'+(st.revoked?'#ef4444':'#2563eb')+'"/>'+
'<text x="160" y="146" font-size="9.2" font-weight="800" fill="'+(st.revoked?'#ef4444':'#2563eb')+'" text-anchor="middle">'+
(st.revoked?(en?'🔒 BLOCKED AT SEND! Source ACL Revoked — Never Hallucinate!':'🔒 发送前拦截！源文档权限已撤回，严禁拿旧缓存摘要强答!'):(en?'✓ 1,000-Tok Budget: 300 Base + 400 Cited + 300 Out':'✓ 1000 词元满额装配：基础 300 + 带源证据 400 + 预留输出 300'))+'</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-slider-row"><label><span>'+(en?'Doc A BM25 Lexical Rank':'文档 A 关键词倒排排名 r_BM25')+'</span><code>#'+st.rBm25+'</code></label><input type="range" min="1" max="20" value="'+st.rBm25+'" data-itw-bm></div>'+
'<div class="itw-slider-row"><label><span>'+(en?'Doc A Dense Vector Rank':'文档 A 稠密语义向量排名 r_Vec')+'</span><code>#'+st.rVec+'</code></label><input type="range" min="1" max="20" value="'+st.rVec+'" data-itw-vec></div>'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(!st.revoked?'is-active':'')+'" data-itw-acl="0">'+(en?'Live ACL Valid ✓':'拼装期权限有效 ✓')+'</button>'+
'<button type="button" class="itw-pill '+(st.revoked?'is-active':'')+'" data-itw-acl="1">'+(en?'Revoke Source ACL!':'模拟源文档权限撤回!')+'</button></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric tone-good"><span>'+(en?'Top-1 Fused Winner':'RRF 融合榜首胜出文档')+'</span><strong>'+(win1?'Doc A ('+rrfDoc1.toFixed(4)+')':'Doc B ('+rrfDoc2.toFixed(4)+')')+'</strong></div>'+
'<div class="itw-metric '+(st.revoked?'tone-bad':'tone-good')+'"><span>'+(en?'Assembly Delivery State':'上下文交付准入状态')+'</span><strong>'+(st.revoked?'Halted (Gap Reported)':'Cited & Grounded ✓')+'</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'BM25 scores (0..45) and cosine similarities (-1..1) live on incompatible scales. <code>RRF = Σ 1/(60 + rank)</code> fuses exact identifier hits with semantic recall calibration-free, while assembly-time ACL re-checks ensure revoked documents never leak via stale summaries.'
:'BM25 词频分（0..45）与余弦相似度（-1..1）量纲完全不同，直接相加极易失真；<code>RRF = Σ 1/(60 + rank)</code> 仅凭名次即可零调参稳健融合，且在发往大模型前最后一刻复验实时 ACL，彻底杜绝过期摘要越权泄密。')+'</div>';
};
box.addEventListener('input',e=>{
if(e.target.matches('[data-itw-bm]')){st.rBm25=Number(e.target.value);syncRender();}
else if(e.target.matches('[data-itw-vec]')){st.rVec=Number(e.target.value);syncRender();}
},{signal});
box.addEventListener('click',e=>{const b=e.target.closest('[data-itw-acl]');if(b){st.revoked=b.dataset.itwAcl==='1';syncRender();}},{signal});
}else if(kind==='async-checkpoint-pipeline'){
const st={intervalMin:15,asyncD2h:true};
const mtbfMin=360;
renderFn=()=>{
const en=isEn();
box.setAttribute('aria-label',en?'Interactive Async Pinned-DRAM Checkpointing & Cluster Goodput Optimizer':'两阶段异步锁定内存快照与集群有效算力 Goodput 寻优器');
const stallMin=st.asyncD2h?(1.5/60):3.0;
const savesPerFail=Math.max(1,Math.floor(mtbfMin/st.intervalMin));
const ckptOverheadMin=savesPerFail*stallMin;
const avgReworkMin=st.intervalMin/2;
const recoveryMin=st.asyncD2h?1.5:18.0;
const usefulMin=Math.max(0,mtbfMin-ckptOverheadMin-avgReworkMin-recoveryMin);
const goodputPct=(usefulMin/mtbfMin)*100;
box.innerHTML=
'<div class="itw-head"><div><span class="itw-badge">'+(en?'Goodput Ledger':'有效算力微件')+'</span><span class="itw-title">'+
(en?'Two-Phase Async Pinned-DRAM Checkpoint & Optimal Interval Law':'两阶段异步主机内存快照与万卡有效算力 Goodput 平衡点')+'</span></div><span class="itw-hint">'+
(en?'Balance checkpoint frequency against crash rework loss':'调节快照间隔权衡“存盘阻塞税”与“崩溃回滚白跑时间”')+'</span></div>'+
'<div class="itw-body"><div class="itw-stage"><svg viewBox="0 0 320 186">'+
'<rect x="24" y="42" width="272" height="36" rx="7" fill="rgba(148,163,184,0.15)" stroke="#64748b"/>'+
'<rect x="24" y="42" width="'+Math.round(2.72*goodputPct)+'" height="36" rx="7" fill="'+(goodputPct>=92?'#10b981':goodputPct>=80?'#2563eb':'#ef4444')+'"/>'+
'<text x="160" y="65" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">Effective Goodput = '+goodputPct.toFixed(1)+'%</text>'+
'<text x="26" y="108" font-size="9.2" font-weight="700" fill="#2563eb">① GPU→Host Pinned DRAM: '+(st.asyncD2h?'1.5s D2H Copy ✓':'180s Blocking Disk Write!')+'</text>'+
'<text x="26" y="128" font-size="9.2" font-weight="700" fill="#10b981">② Background Flush→Object Store: '+(st.asyncD2h?'100% Overlapped w/ Next Steps ✓':'GPUs Idle Waiting for Storage!')+'</text>'+
'<text x="26" y="148" font-size="9.2" font-weight="700" fill="#d97706">③ Bitwise Resume Contract: Weights + FP32 Adam + RNG States</text>'+
'</svg></div>'+
'<div class="itw-controls">'+
'<div class="itw-slider-row"><label><span>'+(en?'Checkpoint Interval T_ckpt':'检查点保存间隔 T_ckpt (6h MTBF)')+'</span><code>Every '+st.intervalMin+' min</code></label><input type="range" min="5" max="60" step="5" value="'+st.intervalMin+'" data-itw-intv></div>'+
'<div class="itw-pills">'+
'<button type="button" class="itw-pill '+(st.asyncD2h?'is-active':'')+'" data-itw-async="1">'+(en?'2-Phase Async D2H (1.5s) ✓':'两阶段异步拷主机内存 (1.5s) ✓')+'</button>'+
'<button type="button" class="itw-pill '+(!st.asyncD2h?'is-active':'')+'" data-itw-async="0">'+(en?'Sync Disk Stall (180s!)':'传统同步停机刷远端盘 (180s!)')+'</button></div>'+
'<div class="itw-readout">'+
'<div class="itw-metric '+(goodputPct>=90?'tone-good':'tone-bad')+'"><span>'+(en?'Effective Cluster Goodput':'有效推进算力占比 (6h 周期)')+'</span><strong>'+goodputPct.toFixed(1)+'% ('+usefulMin.toFixed(0)+'/360m)</strong></div>'+
'<div class="itw-metric tone-good"><span>'+(en?'Avg Lost Work per Crash':'单次故障平均回滚白跑')+'</span><strong>'+avgReworkMin.toFixed(1)+' min + '+(st.asyncD2h?'1.5m Heal':'18m Restart')+'</strong></div>'+
'</div></div></div>'+
'<div class="itw-foot">'+(en
?'Under synchronous 180s disk writes, checkpointing every 5 min wastes <b>36%</b> of GPU time just waiting on storage! Copying weights + Adam + RNG states to host Pinned DRAM in <code>1.5s</code> lets background workers flush asynchronously—unlocking frequent 5–10 min snapshots and <b>>96% Goodput</b>.'
:'试着切到“传统同步刷盘”再把间隔拉到 5 分钟：光写盘停机就吃掉了 <b>36%</b> 的万卡算力！切回“两阶段异步拷入主机锁定内存（仅停 1.5 秒，后台慢慢刷对象存储）”后，每 5~10 分钟高频存盘毫无压力，有效算力直奔 <b>96%+</b>！')+'</div>';
};
box.addEventListener('input',e=>{if(e.target.matches('[data-itw-intv]')){st.intervalMin=Number(e.target.value);syncRender();}},{signal});
box.addEventListener('click',e=>{const b=e.target.closest('[data-itw-async]');if(b){st.asyncD2h=b.dataset.itwAsync==='1';syncRender();}},{signal});
}
if(!renderFn)return null;
const presets=ITW_REGIME_PRESETS[kind]||[];
const sceneIdForStudio=typeof chapterAnimatedScenes==='object'&&chapterAnimatedScenes?chapterAnimatedScenes[chapterId]:'';
function syncRender(){
renderFn();
const en=isEn();
const pills=[...box.querySelectorAll('.itw-pills .itw-pill')];
for(const pill of pills){
pill.setAttribute('aria-pressed',String(pill.classList.contains('is-active')));
}
const canvasEl=box.querySelector('.itw-stage svg, .itw-stage .itw-mask-grid');
if(canvasEl){
canvasEl.setAttribute('tabindex','0');
canvasEl.setAttribute('data-itw-canvas','1');
if(!canvasEl.getAttribute('aria-label')){
canvasEl.setAttribute('aria-label',en?'Interactive physics stage — drag or use Left/Right Arrow keys to scrub parameters':'交互物理画布——可拖拽或按 ←/→ 方向键连续微调参数');
}
}
const stageEl=box.querySelector('.itw-stage');
if(stageEl&&!stageEl.querySelector('.itw-drag-badge')){
const db=document.createElement('span');
db.className='itw-drag-badge';
db.textContent=en?'✥ Drag or ←/→ Keys':'✥ 拖拽或 ←/→ 键微调';
stageEl.appendChild(db);
}
const ctrls=box.querySelector('.itw-controls');
if(ctrls&&presets.length&&!ctrls.querySelector('.itw-regime-bar')){
const curRanges=[...ctrls.querySelectorAll('input[type="range"]')].map(r=>Number(r.value));
const fp8El=ctrls.querySelector('[data-itw-fp8]');
const rBar=document.createElement('div');
rBar.className='itw-regime-bar';
rBar.setAttribute('role','group');
rBar.setAttribute('aria-label',en?'Engineering Regime Presets':'典型工程工况一键预设');
rBar.innerHTML='<span class="itw-regime-kicker">'+(en?'Regimes:':'典型工况:')+'</span>'+presets.map((pr,idx)=>{
const[zhL,enL,rVals,pSpec]=pr;
const rMatch=Array.isArray(rVals)&&rVals.length===curRanges.length&&rVals.every((v,i)=>curRanges[i]===v);
let pMatch=true;
if(typeof pSpec==='number')pMatch=Boolean(pills[pSpec]?.classList.contains('is-active'));
else if(pSpec&&typeof pSpec==='object')pMatch=Boolean(fp8El?.classList.contains('is-active'))===Boolean(pSpec.fp8);
const active=rMatch&&pMatch;
return'<button type="button" class="itw-regime-chip'+(active?' is-active':'')+'" data-itw-regime="'+idx+'" aria-pressed="'+active+'">'+escapeHTML(en?enL:zhL)+'</button>';
}).join('');
ctrls.prepend(rBar);
}
const head=box.querySelector('.itw-head');
if(head&&!head.querySelector('[data-itw-reset]')){
const studioHref=sceneIdForStudio?hostedPath('/courses/?'+(en?'lang=en&':'')+'takeover=1#'+sceneIdForStudio+'/0'):'';
const wrap=document.createElement('div');
wrap.className='itw-head-actions';
wrap.innerHTML=
(studioHref?'<a class="itw-reset-btn" href="'+escapeHTML(studioHref)+'" data-itw-studio aria-label="'+(en?'Open matching 16:9 Studio Director Takeover sandbox':'打开本章对应的 16:9 剧场导演接管实验台')+'">'+(en?'🎛️ Studio ↗':'🎛️ 剧场接管 ↗')+'</a>':'')+
'<button type="button" class="itw-reset-btn" data-itw-share aria-label="'+(en?'Copy shareable deep-link URL to this exact physics configuration':'生成并复制当前物理参数状态的精确可复现分享链接')+'">'+(en?'🔗 Share Link':'🔗 分享链接')+'</button>'+
'<button type="button" class="itw-reset-btn" data-itw-note aria-label="'+(en?'Append live physics snapshot to chapter study notes':'将当前物理微件实测快照记入本章随手笔记')+'">'+(en?'📝 Add to Notes':'📝 记入笔记')+'</button>'+
'<button type="button" class="itw-reset-btn" data-itw-copy aria-label="'+(en?'Copy live physics probe snapshot':'复制当前物理微件实测快照')+'">'+(en?'📋 Copy State':'📋 复制快照')+'</button>'+
'<button type="button" class="itw-reset-btn" data-itw-reset aria-label="'+(en?'Reset interactive widget parameters':'重置交互微件默认参数')+'">'+(en?'↺ Reset':'↺ 重置')+'</button>';
head.appendChild(wrap);
}
}
function applyItwPresetConfig(rVals,pSpec,extraSel){
if(extraSel){
const ex=box.querySelector(extraSel);
if(ex)ex.dispatchEvent(new MouseEvent('click',{bubbles:true}));
}
if(typeof pSpec==='number'){
const pillsNow=[...box.querySelectorAll('.itw-pills .itw-pill')];
const targetPill=pillsNow[pSpec];
if(targetPill&&!targetPill.classList.contains('is-active')){
targetPill.dispatchEvent(new MouseEvent('click',{bubbles:true}));
}
}else if(pSpec&&typeof pSpec==='object'){
const fp8Btn=box.querySelector('[data-itw-fp8]');
if(fp8Btn&&fp8Btn.classList.contains('is-active')!==Boolean(pSpec.fp8)){
fp8Btn.dispatchEvent(new MouseEvent('click',{bubbles:true}));
}
if(typeof pSpec.idx==='number'){
const pillsNow=[...box.querySelectorAll('.itw-pills .itw-pill')];
const targetPill=pillsNow[pSpec.idx];
if(targetPill&&!targetPill.classList.contains('is-active')){
targetPill.dispatchEvent(new MouseEvent('click',{bubbles:true}));
}
}
}
if(Array.isArray(rVals)){
rVals.forEach((v,idx)=>{
const rngs=box.querySelectorAll('.itw-controls input[type="range"]');
const r=rngs[idx];
if(r&&Number(r.value)!==Number(v)){
r.value=String(v);
r.dispatchEvent(new Event('input',{bubbles:true}));
}
});
}
}
function encodeItwState(){
const rPart=[...box.querySelectorAll('.itw-controls input[type="range"]')].map(r=>r.value).join(',');
const pPart=[...box.querySelectorAll('.itw-pills .itw-pill')].reduce((acc,p,i)=>{
if(p.classList.contains('is-active'))acc.push(i);
return acc;
},[]).join(',');
return pPart?(rPart+'~'+pPart):rPart;
}
function buildSnapshotMarkdown(){
const titleTxt=(box.querySelector('.itw-title')?.textContent||kind).trim();
const params=[
...[...box.querySelectorAll('.itw-slider-row label')].map(l=>{
const sTxt=l.querySelector('span')?.textContent?.trim()||'';
const cTxt=l.querySelector('code')?.textContent?.trim()||'';
return sTxt&&cTxt?(sTxt+' ('+cTxt+')'):l.textContent.replace(/\s+/g,' ').trim();
}),
...[...box.querySelectorAll('.itw-pills .itw-pill.is-active')].map(p=>p.textContent.trim())
].join(' | ');
const metrics=[...box.querySelectorAll('.itw-metric')].map(m=>{
const k=m.querySelector('span')?.textContent?.trim()||'';
const v=m.querySelector('strong')?.textContent?.trim()||'';
return k+': '+v;
}).join(' · ');
return'> [InfraAtlas Physics Probe · '+titleTxt+'] '+(params?params+' => ':'')+metrics;
}
syncRender();
if(!skipUrlHydrate&&typeof location==='object'&&location.search){
try{
const rawItw=new URLSearchParams(location.search).get('itw');
if(rawItw){
const[rStr,pStr]=String(rawItw).split('~');
if(pStr){
const want=new Set(pStr.split(',').filter(Boolean).map(Number));
const fp8Btn=box.querySelector('[data-itw-fp8]');
if(fp8Btn){
const fp8Idx=[...box.querySelectorAll('.itw-pills .itw-pill')].indexOf(fp8Btn);
if(fp8Idx>=0&&fp8Btn.classList.contains('is-active')!==want.has(fp8Idx)){
fp8Btn.dispatchEvent(new MouseEvent('click',{bubbles:true}));
}
}
for(const idx of want){
const pillsNow=[...box.querySelectorAll('.itw-pills .itw-pill')];
const p=pillsNow[idx];
if(p&&!p.hasAttribute('data-itw-fp8')&&!p.hasAttribute('data-itw-preset')&&!p.hasAttribute('data-itw-align')&&!p.classList.contains('is-active')){
p.dispatchEvent(new MouseEvent('click',{bubbles:true}));
}
}
}
if(rStr){
rStr.split(',').forEach((vRaw,idx)=>{
const vNum=Number(vRaw);
if(!Number.isFinite(vNum))return;
const rngs=box.querySelectorAll('.itw-controls input[type="range"]');
const r=rngs[idx];
if(!r)return;
const min=Number(r.min||0),max=Number(r.max||100);
const clamped=Math.max(min,Math.min(max,vNum));
if(Number(r.value)!==clamped){
r.value=String(clamped);
r.dispatchEvent(new Event('input',{bubbles:true}));
}
});
}
}
}catch{}
}
let stageDragActive=false,stageDragRect=null;
function scrubFromPointer(clientX,clientY){
if(!stageDragRect||stageDragRect.width<10)return;
if(kind==='rope-phase-dial'){
const vx=((clientX-stageDragRect.left)/stageDragRect.width)*320;
const vy=((clientY-stageDragRect.top)/Math.max(1,stageDragRect.height))*200;
if(vx<198){
let ang=-Math.atan2(vy-100,vx-110);
if(ang<0)ang+=Math.PI*2;
const shiftInp=box.querySelector('[data-itw-shift]'),mInp=box.querySelector('[data-itw-m]');
const sh=Number(shiftInp?.value||0);
const nextM=Math.max(0,Math.min(16,Math.round(ang/0.34-sh)));
if(mInp&&Number(mInp.value)!==nextM){
mInp.value=String(nextM);
mInp.dispatchEvent(new Event('input',{bubbles:true}));
}
}
return;
}
const rng=box.querySelector('.itw-controls input[type="range"]');
if(!rng)return;
const ratio=Math.max(0,Math.min(1,(clientX-stageDragRect.left)/stageDragRect.width));
const min=Number(rng.min||0),max=Number(rng.max||100),step=Number(rng.step||1);
let val=kind==='roofline-ridge-probe'
?Math.pow(2,ratio*9)
:(min+ratio*(max-min));
val=Math.max(min,Math.min(max,Math.round((val-min)/step)*step+min));
if(Number(rng.value)!==val){
rng.value=String(val);
rng.dispatchEvent(new Event('input',{bubbles:true}));
}
}
box.addEventListener('pointerdown',e=>{
if(e.target.closest('[data-itw-mark],[data-itw-ridx],button,input'))return;
const svg=e.target.closest('.itw-stage svg');
if(!svg)return;
stageDragActive=true;
stageDragRect=svg.getBoundingClientRect();
box.querySelector('.itw-stage')?.classList.add('is-dragging');
scrubFromPointer(e.clientX,e.clientY);
},{signal});
if(typeof window!=='undefined'&&typeof window.addEventListener==='function'){
window.addEventListener('pointermove',e=>{
if(!stageDragActive)return;
scrubFromPointer(e.clientX,e.clientY);
},{signal});
const endDrag=()=>{
if(!stageDragActive)return;
stageDragActive=false;
box.querySelector('.itw-stage')?.classList.remove('is-dragging');
};
window.addEventListener('pointerup',endDrag,{signal});
window.addEventListener('pointercancel',endDrag,{signal});
}
box.addEventListener('keydown',e=>{
if(!e.target?.closest?.('[data-itw-canvas]'))return;
if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
const rngs=[...box.querySelectorAll('.itw-controls input[type="range"]')];
if(!rngs.length)return;
const useSecond=(e.key==='ArrowUp'||e.key==='ArrowDown')&&rngs.length>1;
const rng=useSecond?rngs[1]:rngs[0];
const min=Number(rng.min||0),max=Number(rng.max||100),step=Number(rng.step||1);
const delta=(e.shiftKey?5:1)*step;
let next=Number(rng.value||min);
if(e.key==='Home')next=min;
else if(e.key==='End')next=max;
else if(e.key==='ArrowRight'||e.key==='ArrowUp')next=Math.min(max,next+delta);
else next=Math.max(min,next-delta);
e.preventDefault();
if(Number(rng.value)!==next){
rng.value=String(next);
rng.dispatchEvent(new Event('input',{bubbles:true}));
box.querySelector('[data-itw-canvas]')?.focus?.({preventScroll:true});
}
},{signal});
box.addEventListener('click',e=>{
const regBtn=e.target.closest('[data-itw-regime]');
if(regBtn){
const pr=presets[Number(regBtn.dataset.itwRegime)];
if(pr)applyItwPresetConfig(pr[2],pr[3],pr[4]);
return;
}
if(e.target.closest('[data-itw-share]')){
const en=isEn();
const tok=encodeItwState();
let shareUrl='#chapter-tactile-probe';
try{
const u=new URL(location.href);
u.searchParams.set('itw',tok);
if(en)u.searchParams.set('lang','en');
u.hash='chapter-tactile-probe';
shareUrl=u.href;
history.replaceState(null,'',u.pathname+u.search+'#chapter-tactile-probe');
}catch{}
globalThis.__lastSharedTactileUrl=shareUrl;
try{navigator.clipboard?.writeText?.(shareUrl)?.catch?.(()=>{});}catch{}
const sBtn=box.querySelector('[data-itw-share]');
if(sBtn){
sBtn.textContent=en?'✓ Link Copied':'✓ 链接已复制';
setTimeout(()=>{if(sBtn.isConnected)sBtn.textContent=isEn()?'🔗 Share Link':'🔗 分享链接';},1500);
}
toast?.(en?'Copied reproducible physics deep-link URL to clipboard':'已生成并复制当前物理参数的可复现分享链接');
return;
}
if(e.target.closest('[data-itw-note]')){
appendSnapshotToStudyNote(chapterId,buildSnapshotMarkdown(),box.querySelector('[data-itw-note]'),'📝 记入笔记','📝 Add to Notes');
return;
}
if(e.target.closest('[data-itw-copy]')){
const en=isEn();
const md=buildSnapshotMarkdown();
globalThis.__lastCopiedTactileSnapshot=md;
try{navigator.clipboard?.writeText?.(md)?.catch?.(()=>{});}catch{}
const cBtn=box.querySelector('[data-itw-copy]');
if(cBtn){
cBtn.textContent=en?'✓ Copied':'✓ 已复制';
setTimeout(()=>{if(cBtn.isConnected)cBtn.textContent=isEn()?'📋 Copy State':'📋 复制快照';},1400);
}
toast?.(en?'Copied live physics probe snapshot to clipboard':'已复制当前物理微件实测快照');
return;
}
if(e.target.closest('[data-itw-reset]')){
try{
if(typeof location==='object'&&location.search.includes('itw=')){
const u=new URL(location.href);
u.searchParams.delete('itw');
history.replaceState(null,'',u.pathname+u.search+location.hash);
}
}catch{}
const fresh=mountInlineTactileWidget(chapterId,secNum,signal,true);
if(fresh&&box.parentNode)box.replaceWith(fresh);
}
},{signal});
if(typeof MutationObserver==='function'&&document.documentElement){
let lastLang=document.documentElement.dataset.infraLang||'';
const mo=new MutationObserver(()=>{
const cur=document.documentElement.dataset.infraLang||'';
if(cur!==lastLang){lastLang=cur;syncRender();}
});
mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-infra-lang']});
signal?.addEventListener?.('abort',()=>mo.disconnect(),{once:true});
}
return box;
}
function initUnifiedBookChapter(article,toolbar,signal){
const chapterId=canonicalChapterFromPath(documentPathname());
const guide=chapterId&&typeof plainChapterGuides==='object'&&plainChapterGuides?plainChapterGuides[chapterId]:null;
const secRewrites=chapterId&&typeof fullSectionRewrites==='object'&&fullSectionRewrites?fullSectionRewrites[chapterId]:null;
const sec1=article?.querySelector('#section-1');
if(!guide||!Array.isArray(secRewrites)||!sec1||!toolbar||typeof sec1.before!=='function')return null;
const inserted=[],restores=[];
article.dataset.unifiedBook='1';
for(const caseEl of article.querySelectorAll('details.article-case')){
const wasOpen=caseEl.open;
caseEl.open=true;
caseEl.classList.add('unified-case-open');
restores.push(()=>{caseEl.open=wasOpen;caseEl.classList.remove('unified-case-open');});
}
const tocBox=document.querySelector('.toc');
if(tocBox){
for(const tc of tocBox.querySelectorAll('details.chapter-toc-case-details')){
const wasOpen=tc.open;
tc.open=true;
tc.classList.add('unified-toc-case-open');
restores.push(()=>{tc.open=wasOpen;tc.classList.remove('unified-toc-case-open');});
}
}
const allSecs=[...article.querySelectorAll('.article-section[id^="section-"]')];
const sceneId=chapterAnimatedScenes[chapterId];
const labsEl=article.querySelector('#chapter-experiments');
const prevLink=article.querySelector('.article-nav a[data-reading-direction="previous"], .article-nav a[data-reading-direction="prev"]');
const nextLink=article.querySelector('.article-nav a[data-reading-direction="next"]');
const prevId=prevLink?new URL(prevLink.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1]:null;
const nextId=nextLink?new URL(nextLink.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1]:null;
const prevMeta=prevId&&typeof articleById==='function'?articleById(prevId):null;
const nextMeta=nextId&&typeof articleById==='function'?articleById(nextId):null;
const curMeta=typeof articleById==='function'?articleById(chapterId):null;
const prevGuide=prevId&&plainChapterGuides[prevId];
const nextGuide=nextId&&plainChapterGuides[nextId];
const bridge=document.createElement('nav');
bridge.className='chapter-story-bridge';
bridge.setAttribute('aria-label','前后章节来龙去脉导览');
const prevCardHTML=prevMeta&&prevLink
?'<a class="csb-card csb-link" href="'+escapeHTML(prevLink.getAttribute('href'))+'"><span class="csb-kicker">⬅️ 上一章解决了什么</span><strong>'+escapeHTML(prevMeta.number+' '+prevMeta.title.split(/[：:]/)[0])+'</strong><p>'+escapeHTML(prevGuide?.subtitle||'铺垫了上一环的基础运行机制')+'</p></a>'
:'<div class="csb-card is-origin"><span class="csb-kicker">🌟 本主线起点开篇</span><strong>零先修包袱 · 直接开读</strong><p>从日常点单、排工位与接龙猜词的生活直觉出发，带你一步步推开底层大门。</p></div>';
const curWhy=(Array.isArray(guide.pain)&&guide.pain[0])?guide.pain[0]:guide.subtitle;
const curCardHTML='<div class="csb-card is-current"><span class="csb-kicker">📍 本章接着破什么局（'+(curMeta?escapeHTML(curMeta.number):'当前章')+'）</span><strong>'+escapeHTML(guide.subtitle)+'</strong><p>'+escapeHTML(curWhy)+'</p></div>';
const nextCardHTML=nextMeta&&nextLink
?'<a class="csb-card csb-link" href="'+escapeHTML(nextLink.getAttribute('href'))+'"><span class="csb-kicker">➡️ 读完本章往哪走</span><strong>'+escapeHTML(nextMeta.number+' '+nextMeta.title.split(/[：:]/)[0])+'</strong><p>'+escapeHTML(nextGuide?.subtitle||'继续推进下一环的关键系统机制')+'</p></a>'
:'<div class="csb-card is-finale"><span class="csb-kicker">🏁 本主线收官闭环</span><strong>串点成线 · 可进面试台自检</strong><p>读完本章已打通整条链路，可前往面试题库抽卡盲测或跑通综合实验。</p></div>';
bridge.innerHTML=prevCardHTML+curCardHTML+nextCardHTML;
const secMapItems=allSecs.map((sec,idx)=>{
const h2Text=(sec.querySelector(':scope > h2')?.textContent||'').replace(/^\s*0?\d+\s*/,'').trim();
const rw=secRewrites[idx]||{};
const gist=(rw.gist||'').trim()||(rw.callout||'').split(/[：:；。！]/)[0].trim();
const numStr=String(idx+1).padStart(2,'0');
return'<a class="csm-item" href="'+escapeHTML(location.pathname+location.search+'#'+sec.id)+'" data-csm-target="'+escapeHTML(sec.id)+'">'+
'<span class="csm-num">'+numStr+'</span>'+
'<span class="csm-body"><strong>'+escapeHTML(h2Text||('第 '+(idx+1)+' 节'))+'</strong>'+(gist?'<small>'+formatLectureInline(gist)+'</small>':'')+'</span></a>';
}).join('');
const hasSpeech=typeof window!=='undefined'&&'speechSynthesis'in window&&typeof SpeechSynthesisUtterance!=='undefined';
const initStarred=readBookmarks().has(chapterId);
const existingNote=(readStudyNotes()[chapterId]?.text||'');
const approxChars=Math.max(2000,Math.round(secRewrites.reduce((s,r)=>s+(Array.isArray(r?.paras)?r.paras.join('').length:0),0)/100)*100);
const hasDeepSim=Boolean(chapterMicroSimMap[chapterId]&&deepMicroSimDefinitions[chapterMicroSimMap[chapterId]]);
const chIvCnt=Number(globalThis.__infraChapterIvCounts?.[chapterId]||0);
const lead=document.createElement('section');
lead.className='chapter-human-lead';
lead.setAttribute('aria-label','本章白话导读与生活比喻');
lead.innerHTML='<div class="chl-top"><span class="chl-badge">📖 全章深度精讲 · 共 '+allSecs.length+' 节 · 约 '+approxChars.toLocaleString('zh-CN')+' 字来龙去脉推演</span><div class="chl-pills">'+
'<button type="button" class="chl-pill chl-star-btn'+(initStarred?' is-starred':'')+'" data-chl-star aria-pressed="'+initStarred+'">'+(initStarred?'⭐ 已收藏':'☆ 收藏本章')+'</button>'+
'<button type="button" class="chl-pill chl-note-btn'+(existingNote.trim()?' has-note':'')+'" data-chl-note aria-expanded="false">'+(existingNote.trim()?'📝 已有笔记':'📝 随手笔记')+'</button>'+
(hasSpeech?'<button type="button" class="chl-pill chl-listen-btn" data-chl-listen>🎧 听本章朗读</button>':'')+
(sceneId?'<a class="chl-pill" href="'+escapeHTML(hostedPath('/courses/#'+sceneId+'/0'))+'" data-chl-video title="快捷键：S">🎬 3 分钟配音动画课（'+escapeHTML(sceneId)+'）</a>':'')+
'<a class="chl-pill chl-pill-deep" href="'+escapeHTML(location.pathname+location.search+'#chapter-tactile-probe')+'" data-chl-tactile title="快捷键：P">⚡ 拨动物理微件 ↓</a>'+
'<a class="chl-pill" href="'+escapeHTML(location.pathname+location.search+'#chapter-mental-math')+'" data-chl-calc>🧮 实时算账器 ↓</a>'+
'<a class="chl-pill'+(hasDeepSim?' chl-pill-deep':'')+'" href="'+escapeHTML(location.pathname+location.search+'#chapter-sandbox')+'" data-chl-sandbox="'+(hasDeepSim?'deep':'base')+'">'+(hasDeepSim?'⚡ 双层推演沙盘 ↓':'🎛️ 交互沙盘 ↓')+'</a>'+
'<a class="chl-pill" href="'+escapeHTML(hostedPath('/interview/?chapter='+encodeURIComponent(chapterId)))+'" data-chl-drill data-chl-drill-cnt="'+chIvCnt+'" title="快捷键：I">'+(chIvCnt?'🃏 本章面试抽测 ('+chIvCnt+'题) ↗':'🃏 本章面试抽测 ↗')+'</a>'+
(labsEl?'<a class="chl-pill" href="'+escapeHTML(location.pathname+location.search+'#chapter-experiments')+'" data-chl-labs>🔬 本章可复现实验 ↓</a>':'')+
'</div></div>'+
'<div class="chapter-note-drawer" data-note-drawer hidden>'+
'<div class="cnd-head"><strong>📝 本章随手学习笔记</strong><span class="cnd-status" data-note-status>'+(existingNote.trim()?'已保存在当前浏览器':'输入即自动保存在本浏览器')+'</span></div>'+
'<textarea class="cnd-textarea" data-note-input rows="3" placeholder="记下你读懂这一章时的顿悟、关键心算式、或者面试前要快速扫一眼的一句话重点…"></textarea>'+
'<div class="cnd-foot"><button type="button" class="cnd-btn" data-note-notebook>📓 全站笔记本</button><button type="button" class="cnd-btn" data-note-export>📥 导出全站笔记 (.md)</button><button type="button" class="cnd-btn" data-note-close>收起笔记 ▲</button></div></div>'+
'<div class="chapter-tts-bar" data-tts-bar hidden><span class="tts-status" data-tts-status>准备就绪</span><div class="tts-controls"><button type="button" data-tts-act="toggle">⏸ 暂停</button><button type="button" data-tts-act="next">⏭ 下一段</button><button type="button" data-tts-act="rate">1.0x</button><button type="button" data-tts-act="stop">⏹ 停止</button></div></div>'+
'<p class="chl-subtitle">💡 <b>一句话读懂本章：</b>'+formatLectureInline(guide.subtitle)+'</p>'+
(guide.analogy?'<div class="chl-analogy"><strong>🏠 '+escapeHTML(guide.analogy.title)+'</strong><p>'+formatLectureInline(guide.analogy.body)+'</p></div>':'')+
((()=>{
const gen=typeof conceptGenealogyCards==='object'&&conceptGenealogyCards?conceptGenealogyCards[chapterId]:null;
if(!gen||!gen.before||!gen.breakthrough)return'';
return'<div class="concept-genealogy-card" aria-label="核心概念来龙去脉与前沿演进">'+
'<div class="cgc-head" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><div><span class="cgc-badge">🧬 概念来龙去脉谱</span><strong>'+escapeHTML(gen.concept||'本章核心机制演进坐标')+'</strong></div><div class="itw-head-actions"><button type="button" class="itw-reset-btn" data-cgc-note>📝 记入本章笔记</button><button type="button" class="itw-reset-btn" data-cgc-copy>📋 复制脉络</button></div></div>'+
'<div class="cgc-grid">'+
'<div class="cgc-step tone-old"><span>① 前身为何撞墙</span><p>'+formatLectureInline(gen.before)+'</p></div>'+
'<div class="cgc-step tone-trap"><span>② 拍脑袋修补陷阱</span><p>'+formatLectureInline(gen.trap||'')+'</p></div>'+
'<div class="cgc-step tone-win"><span>③ 本章破局精髓</span><p>'+formatLectureInline(gen.breakthrough)+'</p></div>'+
'<div class="cgc-step tone-next"><span>④ 边界与 2026 前沿</span><p>'+formatLectureInline(gen.frontier||'')+'</p></div>'+
'</div></div>';
})())+
(secMapItems?'<div class="chapter-section-map" aria-label="本章各小节白话脉络速览"><div class="csm-head"><strong>📑 30 秒看清本章 '+allSecs.length+' 节脉络</strong><span>先扫一眼每节大白话主线，点击任意一节可直接跳读</span></div><div class="csm-grid">'+secMapItems+'</div></div>':'');
const gcEl=article.querySelector(':scope > .guided-contract');
const practiceEl=article.querySelector(':scope > #chapter-practice');
if(gcEl&&practiceEl?.before&&gcEl.parentNode){
const origGcParent=gcEl.parentNode,origGcNext=gcEl.nextSibling;
practiceEl.before(gcEl);
restores.push(()=>origGcParent.insertBefore(gcEl,origGcNext));
}
if(labsEl&&labsEl.tagName==='DETAILS'){
const wasLabsOpen=labsEl.open;
labsEl.open=true;
restores.push(()=>{labsEl.open=wasLabsOpen;});
}
sec1.before(bridge);
sec1.before(lead);
inserted.push(bridge,lead);
const primerData=chapterLecturePrimers?.[chapterId];
const primerNotesBySec=new Map();
if(primerData&&primerData.headline){
if(Array.isArray(primerData.notes)){
for(const row of primerData.notes){
if(Array.isArray(row)&&row.length>=2)primerNotesBySec.set(Number(row[0]),String(row[1]));
}
}
const pCard=document.createElement('section');
pCard.className='lecture-primer';
pCard.setAttribute('aria-label','教学小算例与工业界生产规格对照导引');
const tblHTML=(Array.isArray(primerData.headers)&&Array.isArray(primerData.rows)&&primerData.rows.length)
?'<details class="lecture-map-details" open><summary>📐 '+escapeHTML(primerData.mapTitle||'教学算例 ↔ 工业界真实规格对照表')+'</summary><div class="table-wrap"><table><thead><tr>'+
primerData.headers.map(h=>'<th>'+formatLectureInline(h)+'</th>').join('')+'</tr></thead><tbody>'+
primerData.rows.map(r=>'<tr>'+r.map(c=>'<td>'+formatLectureInline(c)+'</td>').join('')+'</tr>').join('')+
'</tbody></table></div></details>':'';
pCard.innerHTML='<div class="lecture-primer-head" style="justify-content:space-between;align-items:center;flex-wrap:wrap"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="lecture-primer-badge">系统工程视角导引</span><span>'+escapeHTML(primerData.headline)+'</span></div><div class="itw-head-actions"><button type="button" class="itw-reset-btn" data-primer-note>📝 记入本章笔记</button><button type="button" class="itw-reset-btn" data-primer-copy>📋 复制规格对照</button></div></div>'+
(primerData.why?'<p>'+formatLectureInline(primerData.why)+'</p>':'')+
(primerData.analogy?'<div class="lecture-analogy"><b>直觉拆解：</b>'+formatLectureInline(primerData.analogy)+'</div>':'')+
tblHTML;
pCard.addEventListener('click',e=>{
const pn=e.target.closest('[data-primer-note]'),pc=e.target.closest('[data-primer-copy]');
if(!pn&&!pc)return;
const rowsMd=(Array.isArray(primerData.rows)?primerData.rows:[]).map(r=>r.join(' -> ')).join(' | ');
const md='> [Industrial Scale Primer · '+primerData.headline+'] '+(rowsMd||primerData.why||'');
if(pn){appendSnapshotToStudyNote(chapterId,md,pn,'📝 记入本章笔记','📝 Save Primer');return;}
globalThis.__lastCopiedLecturePrimer=md;
try{navigator.clipboard?.writeText?.(md)?.catch?.(()=>{});}catch{}
pc.textContent='✓ 已复制';
setTimeout(()=>{if(pc.isConnected)pc.textContent='📋 复制规格对照';},1400);
toast?.('已复制教学算例与工业界真实规格对照');
},{signal});
sec1.before(pCard);
inserted.push(pCard);
}
lead.addEventListener('click',e=>{
const cgcN=e.target.closest('[data-cgc-note]'),cgcC=e.target.closest('[data-cgc-copy]');
if(cgcN||cgcC){
const cardEl=lead.querySelector('.concept-genealogy-card');
if(cardEl){
const enNow=typeof getInfraLang==='function'&&getInfraLang()==='en';
const hd=(cardEl.querySelector('.cgc-head strong')?.textContent||chapterId).trim();
const parts=[...cardEl.querySelectorAll('.cgc-step')].map(s=>{
const k=(s.querySelector('span')?.textContent||'').trim();
const v=(s.querySelector('p')?.textContent||'').trim();
return k&&v?(k+': '+v):v;
}).filter(Boolean).join(' -> ');
const md='> [Concept Genealogy · '+hd+'] '+parts;
if(cgcN){appendSnapshotToStudyNote(chapterId,md,cgcN,'📝 记入本章笔记','📝 Save Genealogy');return;}
globalThis.__lastCopiedGenealogy=md;
try{navigator.clipboard?.writeText?.(md)?.catch?.(()=>{});}catch{}
cgcC.textContent=enNow?'✓ Copied':'✓ 已复制';
setTimeout(()=>{if(cgcC.isConnected)cgcC.textContent=(typeof getInfraLang==='function'&&getInfraLang()==='en')?'📋 Copy Genealogy':'📋 复制脉络';},1400);
toast?.(enNow?'Copied Concept Genealogy to clipboard':'已复制本章概念来龙去脉谱');
}
return;
}
const tacLink=e.target.closest('[data-chl-tactile]');
if(tacLink&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
e.preventDefault();
const t=document.getElementById('chapter-tactile-probe');
if(t){
revealAndScrollToTarget(t,'#chapter-tactile-probe');
t.classList.remove('is-spotlight-pulse');
void t.offsetWidth;
t.classList.add('is-spotlight-pulse');
}
return;
}
const calcLink=e.target.closest('[data-chl-calc]');
if(calcLink&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
e.preventDefault();
const t=document.getElementById('chapter-mental-math')||document.querySelector('.live-calc-box');
if(t)revealAndScrollToTarget(t,null);
return;
}
const sbLink=e.target.closest('[data-chl-sandbox]');
if(sbLink&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
e.preventDefault();
const t=document.getElementById('chapter-sandbox');
if(t){if(sbLink.dataset.chlSandbox==='deep')t.querySelector('[data-msim-mode="deep"]')?.click();t.scrollIntoView({behavior:'smooth',block:'start'});}
return;
}
const vidLink=e.target.closest('[data-chl-video]');
if(vidLink&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
const vc=document.getElementById('chapter-video-lesson');
if(vc){e.preventDefault();vc.scrollIntoView({behavior:'smooth',block:'center'});vc.querySelector('[data-cvc-play]')?.click();return;}
}
const csm=e.target.closest('[data-csm-target]');
if(!csm)return;
const targetEl=document.getElementById(csm.dataset.csmTarget);
if(targetEl){
e.preventDefault();
revealAndScrollToTarget(targetEl,csm.getAttribute('href'));
}
},{signal});
const starBtn=lead.querySelector('[data-chl-star]'),noteBtn=lead.querySelector('[data-chl-note]'),noteDrawer=lead.querySelector('[data-note-drawer]'),noteInput=lead.querySelector('[data-note-input]'),noteStatus=lead.querySelector('[data-note-status]');
if(noteInput)noteInput.value=existingNote;
starBtn?.addEventListener('click',()=>{
const on=toggleBookmark(chapterId);
const enNow=typeof getInfraLang==='function'&&getInfraLang()==='en';
starBtn.classList.toggle('is-starred',on);
starBtn.setAttribute('aria-pressed',String(on));
starBtn.textContent=enNow?(on?'⭐ Bookmarked':'☆ Bookmark'):(on?'⭐ 已收藏':'☆ 收藏本章');
},{signal});
noteBtn?.addEventListener('click',()=>{
const open=noteDrawer.hidden;
noteDrawer.hidden=!open;
noteBtn.setAttribute('aria-expanded',String(open));
if(open)noteInput?.focus({preventScroll:true});
},{signal});
noteInput?.addEventListener('input',()=>{
saveStudyNote(chapterId,noteInput.value);
const has=Boolean(noteInput.value.trim());
const enNow=typeof getInfraLang==='function'&&getInfraLang()==='en';
noteBtn?.classList.toggle('has-note',has);
if(noteBtn)noteBtn.textContent=enNow?(has?'📝 Notes Saved':'📝 Study Notes'):(has?'📝 已有笔记':'📝 随手笔记');
if(noteStatus)noteStatus.textContent=enNow?(has?'✓ Auto-saved locally in this browser':'Note cleared'):(has?'✓ 已自动保存到本浏览器':'笔记已清空');
},{signal});
const closeNoteDrawer=(restoreFocus=false)=>{
if(!noteDrawer||noteDrawer.hidden)return;
noteDrawer.hidden=true;
noteBtn?.setAttribute('aria-expanded','false');
if(restoreFocus)noteBtn?.focus({preventScroll:true});
};
lead.querySelector('[data-note-notebook]')?.addEventListener('click',()=>openStudyNotebookDialog(),{signal});
lead.querySelector('[data-note-export]')?.addEventListener('click',()=>exportStudyMarkdown(),{signal});
lead.querySelector('[data-note-close]')?.addEventListener('click',()=>closeNoteDrawer(true),{signal});
noteDrawer?.addEventListener('keydown',e=>{
if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeNoteDrawer(true);}
},{signal});
lead.querySelector('[data-chl-labs]')?.addEventListener('click',e=>{
e.preventDefault();
revealAndScrollToTarget(labsEl,e.currentTarget.getAttribute('href'));
},{signal});
allSecs.forEach((sec,idx)=>{
const secData=secRewrites[idx];
const h2=sec.querySelector(':scope > h2');
if(!secData||!Array.isArray(secData.paras)||!secData.paras.length||!h2)return;
const origChildren=[...sec.childNodes];
restores.push(()=>{
sec.querySelectorAll(':scope > .sec-human-prose, :scope > .section-lab-drawer').forEach(el=>el.remove());
for(const n of origChildren)sec.appendChild(n);
});
const visualEls=[...sec.querySelectorAll('figure, .interactive, .position-lab, #attention-demo, #scaling-demo, #kv-demo, #slo-demo, #topology-demo')].filter(el=>
!el.closest('details:not(.article-case)')&&!el.parentElement?.closest('figure, .interactive, .position-lab, #attention-demo, #scaling-demo, #kv-demo, #slo-demo, #topology-demo')
);
const primaryCodeBlock=[...sec.querySelectorAll('.code-block')].find(cb=>{
if(cb.closest('details:not(.article-case)')||visualEls.some(v=>v.contains(cb)))return false;
const raw=(cb.querySelector('pre code')?.textContent||cb.querySelector('pre')?.textContent||'').trim();
if(!raw||/^[{\[]/.test(raw))return false;
const lines=raw.split('\n');
if(lines.length<2||lines.length>28)return false;
return raw.length/lines.length<=95;
});
const primaryTableWrap=!secData.table?[...sec.querySelectorAll('.table-wrap, table')].map(el=>el.closest('.table-wrap')||el).find((tw,i,arr)=>{
if(arr.indexOf(tw)!==i||tw.closest('details:not(.article-case)')||visualEls.some(v=>v.contains(tw)))return false;
const rows=tw.querySelectorAll('tbody tr, tr');
return rows.length>=2&&rows.length<=10&&(tw.textContent||'').length<=1800;
}):null;
const hasCode=Boolean(sec.querySelector('pre code'));
const proseBox=document.createElement('div');
proseBox.className='sec-human-prose';
if(secData.gist){
const rib=document.createElement('div');
rib.className='sec-gist-ribbon';
rib.innerHTML='<b>🎯 本节先抓重点：</b><span>'+formatLectureInline(secData.gist)+'</span>';
proseBox.appendChild(rib);
}
const isFiveAct=secData.paras.length>=5;
const actMeta=[['来龙 · 痛点','origin'],['破局 · 原理','core'],['手算 · 实例','math'],['排障 · 暗礁','trap'],['去脉 · 演进','next']];
const appendPara=(txt,pIdx)=>{
if(!txt)return;
const p=document.createElement('p');
const tag=(isFiveAct&&pIdx<5)?'<span class="act-kicker tone-'+actMeta[pIdx][1]+'">'+actMeta[pIdx][0]+'</span>':'';
p.innerHTML=tag+formatLectureInline(txt);
proseBox.appendChild(p);
};
appendPara(secData.paras[0],0);
if(secData.paras.length>1)appendPara(secData.paras[1],1);
const inlineTactileEl=mountInlineTactileWidget(chapterId,idx+1,signal);
if(inlineTactileEl)proseBox.appendChild(inlineTactileEl);
for(const vEl of visualEls){
if(vEl.tagName==='FIGURE'&&!vEl.querySelector('.fig-human-guide')){
const imgSrc=vEl.querySelector('img')?.getAttribute('src')||'';
const svgStem=imgSrc.match(/([^/]+)\.svg(?:\?|$)/)?.[1]||'';
const diagText=svgStem&&typeof plainDiagramGuides==='object'&&plainDiagramGuides?plainDiagramGuides[svgStem]:'';
if(diagText){
const dlOrig=vEl.querySelector('figcaption a[download]');
const dlHref=dlOrig?dlOrig.getAttribute('href'):'';
const guideBar=document.createElement('div');
guideBar.className='fig-human-guide';
guideBar.innerHTML='<div class="fhg-top"><span class="fhg-badge">👀 3 秒看懂上图</span>'+(dlHref?'<a class="fhg-dl" href="'+escapeHTML(dlHref)+'" download>下载高清矢量图 (SVG) ↗</a>':'')+'</div><p>'+formatLectureInline(diagText)+'</p>';
vEl.appendChild(guideBar);
restores.push(()=>guideBar.remove());
}
}
proseBox.appendChild(vEl);
}
if(secData.table&&Array.isArray(secData.table.headers)&&Array.isArray(secData.table.rows)){
const tw=document.createElement('div');
tw.className='table-wrap sec-human-table';
tw.innerHTML='<div class="sec-inline-table-head"><span>📊 本节核心数据 / 机制对照</span><small>结合正文的阿拉伯数字一步步对账</small></div><table><thead><tr>'+secData.table.headers.map(h=>'<th>'+formatLectureInline(h)+'</th>').join('')+'</tr></thead><tbody>'+
secData.table.rows.map(r=>'<tr>'+r.map(c=>'<td>'+formatLectureInline(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
proseBox.appendChild(tw);
}else if(primaryTableWrap){
if(!primaryTableWrap.querySelector('.sec-inline-table-head')){
const tHead=document.createElement('div');
tHead.className='sec-inline-table-head';
tHead.innerHTML='<span>📊 本节核心算例 / 对比表</span><small>无需翻找抽屉 · 直接对照上方正文验算</small>';
primaryTableWrap.prepend(tHead);
restores.push(()=>tHead.remove());
}
primaryTableWrap.classList.add('sec-surfaced-table');
restores.push(()=>primaryTableWrap.classList.remove('sec-surfaced-table'));
proseBox.appendChild(primaryTableWrap);
}
for(let k=2;k<secData.paras.length;k++)appendPara(secData.paras[k],k);
if(primaryCodeBlock){
if(!primaryCodeBlock.querySelector('.sec-inline-code-head')){
const cHead=document.createElement('div');
cHead.className='sec-inline-code-head';
cHead.innerHTML='<span>💻 本节关键代码 / 命令对照</span><small>可对照上方白话逐行印证</small>';
primaryCodeBlock.prepend(cHead);
restores.push(()=>cHead.remove());
}
proseBox.appendChild(primaryCodeBlock);
}
const secMarginNote=primerNotesBySec.get(idx+1);
if(secMarginNote){
const mn=document.createElement('aside');
mn.className='infra-insight-note';
mn.innerHTML='<strong>🧭 架构师实战批注：</strong><span>'+formatLectureInline(secMarginNote)+'</span>';
proseBox.appendChild(mn);
}
if(secData.callout){
const co=document.createElement('aside');
co.className='sec-human-callout';
co.innerHTML='<strong>💡 一句话点透：</strong><span>'+formatLectureInline(secData.callout)+'</span>';
proseBox.appendChild(co);
}
const keepAtTop=n=>n===h2||(n.nodeType===1&&(n.classList?.contains('legacy-subsection-anchor')||n.matches?.('a[href*="#reader-trial-"], p:has(> a[href*="#reader-trial-"])')));
const toDrawer=[...sec.childNodes].filter(n=>!keepAtTop(n));
const hasElementContent=toDrawer.some(n=>n.nodeType===1);
const drawerHasCode=toDrawer.some(n=>n.nodeType===1&&(n.matches?.('pre, .code-block')||n.querySelector?.('pre code')));
h2.after(proseBox);
if(hasElementContent){
const drawer=document.createElement('details');
drawer.className='section-lab-drawer';
const sum=document.createElement('summary');
sum.textContent=(drawerHasCode||hasCode)?'🔬 展开本节完整实验脚本与验证输出':'📐 展开本节原始推导与补充记录';
const body=document.createElement('div');
body.className='section-lab-drawer-body';
for(const n of toDrawer)body.appendChild(n);
drawer.append(sum,body);
proseBox.after(drawer);
}
});
if(Array.isArray(guide.flowSteps)&&guide.flowSteps.length>=3&&guide.flowTitle){
const flowBox=document.createElement('section');
flowBox.className='chapter-flow-strip';
flowBox.setAttribute('aria-label','本章四步核心流程图解');
flowBox.innerHTML='<div class="cfs-head" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><div><span class="cfs-eyebrow">VISUAL FLOW · 四步串起全局</span><strong>🗺️ '+escapeHTML(guide.flowTitle)+'</strong></div><div class="itw-head-actions"><button type="button" class="itw-reset-btn" data-flow-note>📝 记入本章笔记</button><button type="button" class="itw-reset-btn" data-flow-copy>📋 复制流程</button></div></div>'+
'<div class="pg-flow-grid" role="list">'+guide.flowSteps.map(([st,act,out])=>
'<div class="pg-flow-step" role="listitem"><div class="pg-flow-top"><strong>'+escapeHTML(st)+'</strong><p>'+formatLectureInline(act)+'</p></div><span class="pg-flow-tag">'+formatLectureInline(out)+'</span></div>'
).join('')+'</div>';
flowBox.addEventListener('click',e=>{
const fnBtn=e.target.closest('[data-flow-note]'),fcBtn=e.target.closest('[data-flow-copy]');
if(!fnBtn&&!fcBtn)return;
const enNow=typeof getInfraLang==='function'&&getInfraLang()==='en';
const hd=(flowBox.querySelector('.cfs-head strong')?.textContent||'4-Step Flow').replace(/^🗺️\s*/,'').trim();
const steps=[...flowBox.querySelectorAll('.pg-flow-step')].map(s=>{
const st=(s.querySelector('strong')?.textContent||'').trim();
const act=(s.querySelector('p')?.textContent||'').trim();
const tag=(s.querySelector('.pg-flow-tag')?.textContent||'').trim();
return st+': '+act+(tag?' ('+tag+')':'');
}).filter(Boolean).join(' -> ');
const md='> [4-Step Execution Flow · '+hd+'] '+steps;
if(fnBtn){appendSnapshotToStudyNote(chapterId,md,fnBtn,'📝 记入本章笔记','📝 Save 4-Step Flow');return;}
globalThis.__lastCopiedFlowStrip=md;
try{navigator.clipboard?.writeText?.(md)?.catch?.(()=>{});}catch{}
fcBtn.textContent=enNow?'✓ Copied':'✓ 已复制';
setTimeout(()=>{if(fcBtn.isConnected)fcBtn.textContent=(typeof getInfraLang==='function'&&getInfraLang()==='en')?'📋 Copy Flow':'📋 复制流程';},1400);
toast?.(enNow?'Copied 4-Step Execution Flow to clipboard':'已复制本章四步核心流程快照');
},{signal});
sec1.after(flowBox);
inserted.push(flowBox);
}
function revealHashTarget(rawHash){
if(!rawHash)return;
let id='';
try{id=decodeURIComponent(rawHash.replace(/^#/,''));}catch{return;}
if(!id)return;
const target=document.getElementById(id);
if(!target||!article.contains(target))return;
for(let p=target;p&&p!==article;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
}
if(location.hash)revealHashTarget(location.hash);
window.addEventListener('hashchange',()=>revealHashTarget(location.hash),{signal});
article.addEventListener('click',e=>{
const a=e.target.closest('a[href*="#"]');
if(!a)return;
const idx=a.getAttribute('href').indexOf('#');
if(idx>=0)revealHashTarget(a.getAttribute('href').slice(idx));
},{signal});
signal.addEventListener('abort',()=>{
delete article.dataset.unifiedBook;
restores.reverse().forEach(fn=>fn());
inserted.forEach(el=>el.remove());
},{once:true});
return true;
}
function readingMinutes(text){const han=(text.match(/[\u3400-\u9fff]/g)||[]).length,words=(text.replace(/[\u3400-\u9fff]/g,' ').match(/[A-Za-z0-9_]+/g)||[]).length;return han/350+words/180;}
function saveChapterReadingState(key,patch){
const next=readingResumeStore(),prev=next[key]&&typeof next[key]==='object'?next[key]:{};
next[key]={...prev,...patch,done:Boolean(prev.done||patch.done),at:Date.now()};
const keys=Object.keys(next);if(keys.length>120)keys.sort((a,b)=>(next[a].at||0)-(next[b].at||0)).slice(0,keys.length-120).forEach(k=>delete next[k]);
writeStore('infraguide-reading-position',next);
}
function initReadingConceptReturn(article,toolbar){
const params=new URLSearchParams(location.search);
const source=params.get('fromConcept');
if(!source||!toolbar)return;
const footer=article.querySelector('.chapter-map-link[data-concept-returns]');
if(!footer)return;
const choices=JSON.parse(footer.dataset.conceptReturns);
if(!Object.hasOwn(choices,source))return;
const[path,label,track]=choices[source],role=params.get('returnGoal');
const learningProfiles=getLearningProfiles();
const optionalRole=!params.has('goal')&&learningProfiles?.[role]?.track===track?role:null;
const[before,fragment]=path.split('#');
const href=readerInternalHref(before+(optionalRole?'&goal='+optionalRole:'')+'#'+fragment);
footer.setAttribute('href',href);
const _enCr=(typeof getInfraLang==='function'&&getInfraLang()==='en');
footer.textContent=(_enCr?'← Back to Concept Map · ':'返回概念图 · ')+label+' →';
let shortcut=toolbar.querySelector('.reader-concept-return');
if(!shortcut){
shortcut=document.createElement('a');
shortcut.className='reader-concept-return';
shortcut.textContent=_enCr?'← Concept Map':'返回概念图';
ensureToolbarLeftGroup(toolbar).appendChild(shortcut);
}else{shortcut.textContent=_enCr?'← Concept Map':'返回概念图';}
shortcut.setAttribute('href',href);
shortcut.setAttribute('aria-label',(_enCr?'Back to Concept Map · ':'返回概念图 · ')+label);
if(params.has('returnGoal')&&!optionalRole)return;
const goal=params.get('goal');
for(const link of article.querySelectorAll('.chapter-lab-evidence[data-lab-concepts]')){
if(!link.dataset.labConcepts.split(' ').includes(source))continue;
const lab=new URL(link.href);
if(lab.searchParams.get('track')!==track||(params.has('goal')&&lab.searchParams.get('goal')!==goal))continue;
lab.searchParams.set('fromConcept',source);
if(optionalRole)lab.searchParams.set('returnGoal',optionalRole);
link.setAttribute('href',lab.pathname+lab.search+lab.hash);
}
}
function initReadingGateReturn(toolbar){
if(toolbar.querySelector('.reader-concept-return, .reader-gate-return'))return;
const chapter=documentPathname().match(/^\/article\/([a-z0-9-]+)\/?$/)?.[1];
const evidence=chapter&&learningGoalEvidenceReturn(chapter);
if(!evidence)return;
const shortcut=document.createElement('a');
shortcut.className='reader-gate-return';
const _enGr=(typeof getInfraLang==='function'&&getInfraLang()==='en');
shortcut.textContent=_enGr?'← Role Gate':'返回验收';
shortcut.setAttribute('aria-label',_enGr?'Back to Role Verification Gate':'返回本项岗位验收');
shortcut.setAttribute('href',readerInternalHref(evidence));
ensureToolbarLeftGroup(toolbar).appendChild(shortcut);
}
function initReadingProgress(article,toolbar,signal){
const bar=document.createElement('span');bar.className='reading-progress';bar.setAttribute('aria-hidden','true');
const remaining=document.createElement('span');remaining.className='reading-remaining';
toolbar.appendChild(bar);toolbar.querySelector('.reading-display')?.prepend(remaining);
function computeVisibleMinutes(){
const prose=[...article.querySelectorAll('h1,h2,h3,h4,p,li,th,td,figcaption,blockquote')].filter(el=>!el.closest('pre,details:not([open]),.reading-toolbar,.chapter-compass,.lecture-primer,.infra-insight-note,.chapter-mastery-card,.micro-sim-card,li li,blockquote p,td p')&&(!el.getClientRects||el.getClientRects().length>0)).map(el=>el.textContent).join(' ');
return Math.max(3,Math.round(readingMinutes(prose)));
}
let total=computeVisibleMinutes();
const key=location.pathname,chapterId=canonicalChapterFromPath(documentPathname());
let shown='',markedDone=Boolean(readingResumeStore()[key]?.done);
signal.addEventListener('abort',()=>{bar.remove();remaining.remove();},{once:true});
return function update(recalc=false){
if(recalc){total=computeVisibleMinutes();shown='';}
const box=article.getBoundingClientRect(),top=box.top+window.scrollY,start=Math.max(0,top-window.innerHeight),end=Math.max(start+1,top+box.height-window.innerHeight);
const ratio=Math.min(1,Math.max(0,(window.scrollY-start)/(end-start)));
bar.style.transform='scaleX('+ratio.toFixed(4)+')';
const left=Math.max(1,Math.ceil(total*(1-ratio)));
const _en=(typeof getInfraLang==='function'&&getInfraLang()==='en');const text=_en?(ratio>=0.98?'Completed ✓':ratio<0.02?'~'+total+' min read':'~'+left+' min left'):(ratio>=0.98?'已读完':ratio<0.02?'约 '+total+' 分钟':'剩余约 '+left+' 分钟');
if(text!==shown){shown=text;remaining.textContent=text;remaining.title=_en?('Estimated ~'+total+' min read based on visible word count'):('按正文字数估算，全文约 '+total+' 分钟');}
if(ratio>=0.98&&!markedDone&&window.scrollY>0){markedDone=true;saveChapterReadingState(key,{chapter:chapterId,done:true});}
};
}
function initReadingResume(toolbar,sections,signal){
const key=location.pathname,store=readingResumeStore(),saved=store[key];
const chapterId=canonicalChapterFromPath(documentPathname());
const fresh=saved&&typeof saved.id==='string'&&Date.now()-Number(saved.at||0)<60*864e5;
const target=fresh&&!location.hash&&sections.find(section=>section.id===saved.id);
if(target&&target!==sections[0]&&!target.closest('details:not([open])')){
const heading=target.matches('h3,h4')?target:target.querySelector('h2,summary');
const note=document.createElement('p');note.className='reader-resume';
const go=document.createElement('a');go.href=location.pathname+location.search+'#'+target.id;
const _enRes=(typeof getInfraLang==='function'&&getInfraLang()==='en');
go.textContent=(_enRes?'Resume reading: ':'继续上次阅读：')+(heading?.textContent||'').trim().replace(/^(\d{2})(?=\D)/,'$1 · ')+' ↓';
const close=document.createElement('button');close.type='button';close.setAttribute('aria-label',_enRes?'Dismiss reading resume prompt':'不再提示上次位置');close.textContent='×';
note.append(go,close);toolbar.after(note);
go.addEventListener('click',event=>{event.preventDefault();history.pushState(null,'',go.getAttribute('href'));note.remove();target.scrollIntoView({behavior:'instant',block:'start'});target.setAttribute('tabindex','-1');target.focus({preventScroll:true});},{signal});
close.addEventListener('click',()=>note.remove(),{signal});
signal.addEventListener('abort',()=>note.remove(),{once:true});
}
let last=fresh?saved.id:'';
return function remember(active){
if(!active||active===last)return;last=active;
const sec=sections.find(s=>s.id===active),heading=sec&&(sec.matches('h3,h4')?sec:sec.querySelector('h2,summary'));
const label=(heading?.textContent||'').trim().replace(/^(\d{2})(?=\D)/,'$1 · ');
saveChapterReadingState(key,{id:active,label,chapter:chapterId});
};
}
function initChapterCompanionTools(article,toolbar,signal){
const chapterId=canonicalChapterFromPath(documentPathname());
const display=toolbar?.querySelector('.reading-display');
if(!display)return;
const glossaryBtn=document.createElement('button');
glossaryBtn.type='button';
glossaryBtn.dataset.openGlossary='1';
glossaryBtn.title='打开基础设施白话术语词典 (G)';
glossaryBtn.textContent='术语';
glossaryBtn.addEventListener('click',()=>openGlossaryDialog(''),{signal});
display.querySelector('[data-reader-large]')?.before(glossaryBtn);
const kbBtn=document.createElement('button');
kbBtn.type='button';
kbBtn.dataset.readerShortcuts='1';
kbBtn.setAttribute('aria-haspopup','dialog');
kbBtn.setAttribute('aria-label','阅读快捷键速查 (?)');
kbBtn.title='阅读快捷键速查 (?)';
kbBtn.textContent='?';
kbBtn.addEventListener('click',()=>openReaderShortcutsDialog(),{signal});
display.appendChild(kbBtn);
signal.addEventListener('abort',()=>{glossaryBtn.remove();kbBtn.remove();},{once:true});
if(!chapterId)return;
const doneSet=collectChapterStatus().done;
for(const link of article.querySelectorAll('.article-nav a[href*="/article/"], .goal-reading-nav a[href*="/article/"]')){
const nextId=new URL(link.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
const mins=nextId&&chapterReadingMinutes[nextId];
if(!mins)continue;
const small=link.querySelector('small');
if(small&&!small.dataset.timed){
small.dataset.timed='1';
const dir=link.dataset.readingDirection;
const enNav=typeof getInfraLang==='function'&&getInfraLang()==='en';
const status=doneSet.has(nextId)?(enNav?' · ✓ Read':' · ✓ 已读'):'';
small.textContent=enNav
?(dir==='next'?'Next Chapter · ~'+mins+' min'+status+' →':'← Previous Chapter · ~'+mins+' min'+status)
:(dir==='next'?'下一篇 · 约 '+mins+' 分钟'+status+' →':'← 上一篇 · 约 '+mins+' 分钟'+status);
}else if(!small&&!link.dataset.timed&&link.textContent.includes('下一章')){
link.dataset.timed='1';
link.textContent=link.textContent.replace(/\s*→$/,'（约 '+mins+' 分钟） →');
}
}
}
function polishArticleBreadcrumb(article){
if(!article)return;
const curChapter=canonicalChapterFromPath(documentPathname());
const pid=resolveActivePillarId(curChapter);
const pillar=infraSixPillars.find(p=>p.id===pid);
if(!pillar)return;
const bcLinks=article.querySelectorAll('.breadcrumb a');
if(bcLinks.length>=2){
const modLink=bcLinks[1];
if(modLink&&modLink.textContent.includes('Kairo')){
modLink.textContent=pillar.code+' '+pillar.label;
}
}
}
function initReaderKeyboardShortcuts(article,signal,openDirectory){
if(!article||typeof document.addEventListener!=='function')return;
document.addEventListener('keydown',e=>{
if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey)return;
const tag=(e.target?.tagName||'').toLowerCase();
if(tag==='input'||tag==='textarea'||tag==='select'||e.target?.isContentEditable)return;
const openDlg=document.querySelector('dialog[open]');
if(openDlg){
if(e.key==='?'&&openDlg.classList.contains('reader-shortcuts-dialog')){e.preventDefault();openDlg.querySelector('[data-shortcuts-close]')?.click();}
return;
}
if(e.key==='?'){e.preventDefault();openReaderShortcutsDialog();return;}
const k=e.key.length===1?e.key.toLowerCase():e.key;
if(k==='['||k===']'){
const wantNext=k===']';
const links=[...article.querySelectorAll('nav.article-nav a[href]')];
const chosen=links.find(a=>wantNext?a.dataset.readingDirection==='next':a.dataset.readingDirection!=='next');
if(chosen){e.preventDefault();chosen.click();}
}else if(k==='c'){e.preventDefault();openInfraToolkitDialog('ai');}
else if(k==='g'){e.preventDefault();openGlossaryDialog('');}
else if(k==='t'){e.preventDefault();if(typeof openDirectory==='function')openDirectory();}
else if(k==='f'){const fBtn=article.querySelector('[data-reader-focus]');if(fBtn){e.preventDefault();fBtn.click();}}
else if(k==='b'){const sBtn=article.querySelector('[data-chl-star]');if(sBtn){e.preventDefault();sBtn.click();}}
else if(k==='n'){const nBtn=article.querySelector('[data-chl-note]');if(nBtn){e.preventDefault();nBtn.click();}}
else if(k==='o'){e.preventDefault();openStudyNotebookDialog();}
else if(k==='m'){const rBtn=article.querySelector('[data-read]');if(rBtn){e.preventDefault();rBtn.click();}}
else if(k==='i'){const ch=canonicalChapterFromPath(documentPathname());const en=typeof getInfraLang==='function'&&getInfraLang()==='en';e.preventDefault();location.assign(hostedPath('/interview/'+(ch?'?chapter='+encodeURIComponent(ch)+(en?'&lang=en':''):(en?'?lang=en':''))));}
else if(k==='s'){const ch=canonicalChapterFromPath(documentPathname());const sc=ch&&chapterAnimatedScenes[ch];const en=typeof getInfraLang==='function'&&getInfraLang()==='en';e.preventDefault();location.assign(hostedPath('/courses/'+(en?'?lang=en':'')+(sc?'#'+sc+'/0':'')));}
else if(k==='y'){
e.preventDefault();
const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
const h1Txt=(article.querySelector('h1')?.textContent||'InfraAtlas').trim();
const md='['+h1Txt+' · InfraAtlas]('+location.href+')';
globalThis.__lastReaderCopiedCitation=md;
try{navigator.clipboard?.writeText?.(md)?.catch?.(()=>{});}catch{}
toast?.(en?'Copied Markdown citation link':'已复制本章 Markdown 引用链接');
}
else if(k==='p'){
const t=document.getElementById('chapter-tactile-probe');
if(t){
e.preventDefault();
revealAndScrollToTarget(t,'#chapter-tactile-probe');
t.classList.remove('is-spotlight-pulse');
void t.offsetWidth;
t.classList.add('is-spotlight-pulse');
t.querySelector('input[type="range"], .itw-pill')?.focus?.({preventScroll:true});
}
}
else if(k==='l'){e.preventDefault();setInfraLang(getInfraLang()==='en'?'zh':'en');}
},{signal});
}
function mountCanonicalDemoActions(article,chapterId,injected,signal){
const demos=article.querySelectorAll('[data-attention-demo], #scaling-demo, #sinusoidal-position-demo, #slo-demo, #kv-demo, [data-training-topology]');
const isEnDemo=()=>typeof getInfraLang==='function'&&getInfraLang()==='en';
demos.forEach(demo=>{
let bar=demo.querySelector(':scope > .canonical-demo-actions');
if(!bar){
bar=document.createElement('div');
bar.className='canonical-demo-actions';
bar.style.cssText='display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;padding-top:10px;border-top:1px dashed var(--line)';
bar.innerHTML='<button type="button" class="itw-reset-btn" data-cdemo-note></button><button type="button" class="itw-reset-btn" data-cdemo-copy></button><button type="button" class="itw-reset-btn" data-cdemo-reset></button>';
bar.addEventListener('click',e=>{
const enNow=isEnDemo();
const buildSnap=()=>{
const name=(demo.querySelector('h3, h4, strong')?.textContent||demo.id||'Interactive Math Demo').trim().slice(0,64);
const params=[...demo.querySelectorAll('label')].map(l=>{
const inp=l.querySelector('input, select');
if(!inp)return'';
const lbl=(l.textContent||'').replace(inp.value||'','').replace(/\s+/g,' ').trim().slice(0,32);
const val=inp.type==='checkbox'?(inp.checked?'ON':'OFF'):(inp.tagName==='SELECT'?(inp.options?.[inp.selectedIndex]?.textContent||inp.value):inp.value);
return(lbl||inp.name||'param')+': '+String(val||'').trim();
}).filter(Boolean);
const pressed=[...demo.querySelectorAll('button[aria-pressed="true"]:not([data-cdemo-note]):not([data-cdemo-copy]):not([data-cdemo-reset])')].map(b=>b.textContent.trim()).filter(Boolean);
const tiers=[...demo.querySelectorAll('details.topology-tier[open] > summary')].map(s=>s.textContent.replace(/\s+/g,' ').trim()).filter(Boolean);
const readouts=[...demo.querySelectorAll('[aria-live], output, .demo-output, .pe-reading, .slo-summary, .kv-summary, p strong')].map(r=>r.textContent.replace(/\s+/g,' ').trim()).filter(Boolean).slice(0,3);
return'> [InfraAtlas Math Demo · '+name+'] '+([...params,...pressed,...tiers].join(' | ')||'Default State')+(readouts.length?' => '+readouts.join(' · '):'');
};
const nBtn=e.target.closest('[data-cdemo-note]');
if(nBtn){
appendSnapshotToStudyNote(chapterId,buildSnap(),nBtn,'📝 记入本章笔记','📝 Add to Notes');
return;
}
const cBtn=e.target.closest('[data-cdemo-copy]');
if(cBtn){
const md=buildSnap();
globalThis.__lastCopiedCanonicalDemo=md;
try{navigator.clipboard?.writeText?.(md)?.catch?.(()=>{});}catch{}
cBtn.textContent=enNow?'✓ Copied':'✓ 已复制';
setTimeout(()=>{if(cBtn.isConnected)cBtn.textContent=isEnDemo()?'📋 Copy Snapshot':'📋 复制算例';},1400);
toast?.(enNow?'Copied interactive math snapshot':'已复制当前交互算例快照');
return;
}
if(e.target.closest('[data-cdemo-reset]')){
demo.querySelectorAll('details.topology-tier').forEach((d,ti)=>{d.open=ti===0;});
demo.querySelectorAll('input, select').forEach(inp=>{
if(inp.type==='checkbox'||inp.type==='radio'){if(inp.checked!==inp.defaultChecked){inp.checked=inp.defaultChecked;inp.dispatchEvent(new Event('change',{bubbles:true}));}}
else if(inp.tagName==='SELECT'){const d=[...inp.options].findIndex(o=>o.defaultSelected);if(d>=0&&inp.selectedIndex!==d){inp.selectedIndex=d;inp.dispatchEvent(new Event('change',{bubbles:true}));}}
else if(inp.defaultValue!==undefined&&inp.value!==inp.defaultValue){inp.value=inp.defaultValue;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));}
});
}
},{signal});
demo.appendChild(bar);
injected.push(bar);
}
const en=isEnDemo();
const nb=bar.querySelector('[data-cdemo-note]'),cb=bar.querySelector('[data-cdemo-copy]'),rb=bar.querySelector('[data-cdemo-reset]');
if(nb&&!nb.textContent.includes('✓'))nb.textContent=en?'📝 Add to Notes':'📝 记入本章笔记';
if(cb&&!cb.textContent.includes('✓'))cb.textContent=en?'📋 Copy Snapshot':'📋 复制算例';
if(rb)rb.textContent=en?'↺ Reset':'↺ 重置';
});
}
function initLectureEnhancements(article,signal){
if(!article||typeof article.querySelector!=='function')return;
article.querySelectorAll('.chapter-video-card,.deep-walkthrough-section,.chapter-advanced-drawer,.chapter-quiz-card').forEach(el=>el.remove());
const chapterId=canonicalChapterFromPath(documentPathname());
if(!chapterId)return;
const injected=[];
mountChapterTailWidgets(article,chapterId,injected,signal);
mountCanonicalDemoActions(article,chapterId,injected,signal);
article._syncCanonicalDemoActions=()=>mountCanonicalDemoActions(article,chapterId,injected,signal);
const tocContainer=document.querySelector('.toc');
if(tocContainer&&article.dataset.unifiedBook==='1'){
const tailLink=tocContainer.querySelector('a[href$="#concept-path"], a[href$="#chapter-experiments"], a[href$="#transfer-practice"], a[href$="#self-check"], a[href$="#references"]');
for(const[id,label]of[['chapter-tactile-probe','⚡ 内联物理微件'],['chapter-sandbox','🎛️ 交互机制沙盒'],['chapter-mental-math','🧮 算笔明白账'],['chapter-video-lesson','🎬 3 分钟配音动画'],['chapter-scenario-quiz','🧪 实战情境小测']]){
if(!document.getElementById(id)||tocContainer.querySelector('a[href$="#'+id+'"]'))continue;
const a=document.createElement('a');
a.className='toc-extra-item';
a.href=location.pathname+location.search+'#'+id;
a.textContent=label;
if(tailLink?.before)tailLink.before(a);else tocContainer.appendChild(a);
injected.push(a);
}
}
if(typeof getInfraLang==='function'&&getInfraLang()==='en')applyInfraLanguage('en');
if(location.hash){
const hid=decodeURIComponent(location.hash.slice(1));
if(/^chapter-(?:tactile-probe|sandbox|mental-math|video-lesson|scenario-quiz)$/.test(hid)){
const hEl=document.getElementById(hid);
if(hEl&&article.contains(hEl))revealAndScrollToTarget(hEl,null);
}
}
signal?.addEventListener?.('abort',()=>injected.forEach(el=>el.remove()),{once:true});
}
function mountReaderDirectoryDialog(opts){
const{article,toolbar,sidebar,sections,desktopTargets,signal,onUpdateCurrent}=opts;
const directory=document.createElement('dialog');
directory.className='reader-dialog reader-directory';
directory.setAttribute('aria-labelledby','reader-directory-title');
directory.innerHTML='<div class="reader-dialog-head"><h2 id="reader-directory-title">本页目录</h2><button type="button" data-reader-close aria-label="关闭目录">关闭 <span aria-hidden="true">×</span></button></div><div style="padding:8px 16px 4px"><input type="search" class="outline-search" data-dir-filter placeholder="筛选本页小节或 105 章目录…" aria-label="筛选本页目录" style="width:100%;padding:7px 11px;font-size:12.5px"></div><nav class="reader-directory-links" aria-label="本页知识点"></nav>';
const directoryNav=directory.querySelector('nav'),dirFilter=directory.querySelector('[data-dir-filter]');
const directoryCaseLinks=[];
for(const section of sections){
const link=document.createElement('a');
const desktopTarget=desktopTargets.get(section.id);
link.href=desktopTarget?.getAttribute('href')||location.pathname+location.search+'#'+section.id;
const heading=section.matches('h3,h4')?section:section.querySelector('h2,summary');
const outlineLabel=section.id==='concept-path'||section.matches('.chapter-lab-links,.applied-exercise,.references');
link.textContent=(outlineLabel?desktopTarget||heading:heading).textContent.trim().replace(/^(\d{2})(?=\D)/,'$1 · ');
link.dataset.readerTarget=section.id;
if(section.matches('h3,h4'))link.classList.add('reader-subheading-'+section.tagName.slice(1));
const caseBody=section.closest('details.article-case');
if(caseBody){
link.hidden=!caseBody.open;
directoryCaseLinks.push({link,caseBody});
}
link.addEventListener('click',event=>{event.preventDefault();closeModal(directory,true);history.pushState(null,'',link.getAttribute('href'));
for(let parent=section;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
const child=section.querySelector(':scope > details.article-case');if(child)child.open=true;
section.scrollIntoView({behavior:'instant',block:'start'});section.setAttribute('tabindex','-1');section.focus({preventScroll:true});onUpdateCurrent?.();},{signal});
directoryNav.appendChild(link);
}
if(!sections.length){const link=document.createElement('a');link.href=location.pathname+location.search+'#main';link.textContent=article.querySelector('h1').textContent;link.onclick=()=>closeModal(directory);directoryNav.appendChild(link);}
polishArticleBreadcrumb(article);
let chapters;
if(sidebar){
initSixPillarSidebar(sidebar,signal);
const overview=sidebar.querySelector('[data-track-overview]')?.cloneNode(true);
if(overview){
overview.classList.remove('side-home');
overview.addEventListener('click',()=>closeModal(directory),{signal});
directoryNav.prepend(overview);
}
chapters=document.createElement('details');chapters.className='reader-chapters';
const summary=document.createElement('summary');summary.dataset.mobileDomainSummary='1';summary.textContent=(typeof getInfraLang==='function'&&getInfraLang()==='en')?'Switch 6-Layer Domains & Chapters':'切换六层系统领域与章节';chapters.appendChild(summary);
const chapterList=document.createElement('div');chapterList.className='reader-chapter-list';
for(const group of sidebar.querySelectorAll('details'))chapterList.appendChild(group.cloneNode(true));
chapters.appendChild(chapterList);directoryNav.before(chapters);
chapters.addEventListener('toggle',()=>{
const currentChapter=chapterList.querySelector('[aria-current="page"]');
if(!chapters.open||!currentChapter)return;
const item=currentChapter.getBoundingClientRect();
const top=summary.getBoundingClientRect().bottom,bottom=chapters.getBoundingClientRect().bottom;
if(item.top<top||item.bottom>bottom)chapters.scrollTop+=(item.top+item.bottom-top-bottom)/2;
},{signal});
}
document.body.appendChild(directory);
toolbar?.querySelector('[data-reader-contents]')?.addEventListener('click',openDirectory,{signal});
function applyDirFilter(){
const q=(dirFilter?.value||'').trim().toLowerCase();
const caseSet=new Map(directoryCaseLinks.map(x=>[x.link,x.caseBody]));
for(const a of directoryNav.querySelectorAll('a')){
if(!q){a.hidden=caseSet.has(a)?!caseSet.get(a).open:false;}
else{a.hidden=!((a.textContent||'').toLowerCase().includes(q));}
}
if(chapters){
const cList=chapters.querySelector('.reader-chapter-list');
if(cList){
if(!q){
cList.querySelectorAll('a, li').forEach(el=>{el.hidden=false;});
cList.querySelectorAll('details').forEach(d=>{d.hidden=false;});
}else{
let anyCh=false;
for(const det of cList.querySelectorAll('details')){
let grpHit=false;
const linksInDet=[...det.querySelectorAll('a')];
for(const a of linksInDet){
const hit=(a.textContent||'').toLowerCase().includes(q);
const row=a.closest('li')||a;
row.hidden=!hit;
if(hit)grpHit=true;
}
det.hidden=!grpHit;
if(grpHit){det.open=true;anyCh=true;}
}
if(anyCh)chapters.open=true;
}
}
}
}
dirFilter?.addEventListener('input',applyDirFilter,{signal});
dirFilter?.addEventListener('keydown',e=>{
if(e.key==='Escape'&&dirFilter.value){
e.preventDefault();e.stopPropagation();
dirFilter.value='';chapters&&(chapters.open=false);applyDirFilter();
}
},{signal});
function syncDirectoryLang(){
const enDir=(typeof getInfraLang==='function'&&getInfraLang()==='en');
const tEl=directory.querySelector('#reader-directory-title'),cBtn=directory.querySelector('[data-reader-close]');
if(tEl)tEl.textContent=enDir?'On This Page':'本页目录';
if(cBtn){cBtn.setAttribute('aria-label',enDir?'Close contents':'关闭目录');cBtn.innerHTML=(enDir?'Close':'关闭')+' <span aria-hidden="true">×</span>';}
if(dirFilter){dirFilter.placeholder=enDir?'Filter page sections or 105 chapters...':'筛选本页小节或 105 章目录…';dirFilter.setAttribute('aria-label',enDir?'Filter page contents':'筛选本页目录');dirFilter.value='';}
directoryNav.setAttribute('aria-label',enDir?'Page sections':'本页知识点');
if(chapters&&sidebar){
const sumEl=chapters.querySelector('summary');
if(sumEl)sumEl.textContent=enDir?'Switch 6-Layer Domains & Chapters':'切换六层系统领域与章节';
const cList=chapters.querySelector('.reader-chapter-list');
if(cList)cList.replaceChildren(...[...sidebar.querySelectorAll('details')].map(g=>g.cloneNode(true)));
const liveOv=sidebar.querySelector('[data-track-overview]'),dirOv=directoryNav.querySelector('[data-track-overview]');
if(liveOv&&dirOv)dirOv.textContent=liveOv.textContent;
}
const tailEnMap={'本章实战与验收':'Hands-On Verification Labs','概念回顾':'Concept Review','迁移练习':'Transfer Exercise','自我检验':'Self-Check','参考资料':'References'};
for(const link of directoryNav.querySelectorAll('a[data-reader-target]')){
const tid=link.dataset.readerTarget;
const dt=desktopTargets.get(tid);
const secEl=document.getElementById(tid);
const hd=secEl&&(secEl.matches('h3,h4')?secEl:secEl.querySelector('h2,summary'));
let lbl=((dt&&!dt.closest('[hidden]')?dt.textContent:'')||(hd?hd.textContent:'')||link.textContent||'').trim().replace(/^(\d{2})(?=\D)/,'$1 · ');
if(enDir&&/[\u4e00-\u9fff]/.test(lbl)){
const cleanKey=lbl.replace(/[（(]\d+[)）]/g,'').trim();
lbl=tailEnMap[cleanKey]||lbl;
}
link.textContent=lbl;
}
}
let _directoryOpener=null,_directorySkipRestore=false;
function openDirectory(){
if(document.activeElement&&document.activeElement!==document.body&&!directory.contains(document.activeElement))_directoryOpener=document.activeElement;
_directorySkipRestore=false;
syncDirectoryLang();
onUpdateCurrent?.();
if(chapters)chapters.open=false;
document.body.classList.add('reader-modal-open');
directory.showModal();
const current=directoryNav.querySelector('[aria-current="location"]:not([hidden])');
if(!current){directory.querySelector('[data-reader-close]')?.focus({preventScroll:true});return;}
const item=current.getBoundingClientRect();
const frame=directoryNav.getBoundingClientRect();
if(item.top<frame.top||item.bottom>frame.bottom){
directoryNav.scrollTop+=(item.top+item.bottom-frame.top-frame.bottom)/2;
}
current.focus({preventScroll:true});
}
function unlockModal(){
if(!document.querySelector('dialog.reader-dialog[open]'))document.body.classList.remove('reader-modal-open');
const op=_directoryOpener;_directoryOpener=null;
const skip=_directorySkipRestore;_directorySkipRestore=false;
if(!skip&&op?.isConnected)op.focus?.({preventScroll:true});
}
function closeModal(dialog,skipRestore=false){_directorySkipRestore=Boolean(skipRestore);dialog.close();unlockModal();}
directory.querySelector('[data-reader-close]').addEventListener('click',()=>closeModal(directory),{signal});
directory.addEventListener('close',unlockModal,{signal});
directory.addEventListener('click',event=>{if(event.target===directory){const box=directory.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)closeModal(directory);}},{signal});
signal.addEventListener('abort',()=>{directory.close();directory.remove();unlockModal();},{once:true});
return{openDirectory,directoryCaseLinks,directoryLinks:[...directoryNav.querySelectorAll('[data-reader-target]')]};
}
function mountArticleComfortSession(opts){
const{article,root,signal,initChapterCompass,initTrackEntryCockpit,initBilingualEngine}=opts;
const toolbar=article.querySelector('.reading-toolbar');
ensureToolbarLeftGroup(toolbar);
initReadingConceptReturn(article,toolbar);
initReadingGateReturn(toolbar);
initChapterCompanionTools(article,toolbar,signal);
const buttons={large:toolbar.querySelector('[data-reader-large]'),focus:toolbar.querySelector('[data-reader-focus]')};
function sync(){
const _enTb=(typeof getInfraLang==='function'&&getInfraLang()==='en');
buttons.large.setAttribute('aria-pressed',root.classList.contains('reading-large'));
buttons.large.title=root.classList.contains('reading-large')?(_enTb?'Large font active — click for standard size':'当前大字，点击恢复标准字号'):(_enTb?'Standard font — click for large text':'当前标准字号，点击放大');
buttons.focus.setAttribute('aria-pressed',root.classList.contains('reading-focus'));
buttons.focus.textContent=root.classList.contains('reading-focus')?(_enTb?'Exit Focus':'退出专注'):(_enTb?'Focus':'专注阅读');
buttons.focus.title=root.classList.contains('reading-focus')?(_enTb?'Exit Focus Reading Mode (F)':'退出专注阅读模式 (F)'):(_enTb?'Toggle Focus Reading Mode (F)':'开启专注阅读模式 (F)');
}
sync();
function change(key){
root.classList.add('reading-reflow');
const line=toolbar.getBoundingClientRect().bottom+12;
const anchor=[...article.querySelectorAll('h1,h2,h3,p,.table-wrap,figure,.code-block')].find(el=>!el.closest('details:not([open])')&&el.getClientRects().length&&el.getBoundingClientRect().bottom>line);
const before=anchor?.getBoundingClientRect().top;
root.classList.toggle('reading-'+key);
writeStore('infraguide-reading',{large:root.classList.contains('reading-large'),focus:root.classList.contains('reading-focus')});
sync();
if(anchor)window.scrollTo({top:window.scrollY+anchor.getBoundingClientRect().top-before,behavior:'instant'});
root.classList.remove('reading-reflow');
updateCurrent();
}
buttons.large.addEventListener('click',()=>change('large'),{signal});
buttons.focus.addEventListener('click',()=>change('focus'),{signal});
initUnifiedBookChapter(article,toolbar,signal);
const navLinks=[...document.querySelectorAll('.toc a')];
const desktopTargets=new Map(navLinks.filter(link=>link.dataset.toc).map(link=>[link.dataset.toc,link]));
if(article.querySelector(':scope > .track-entry-overview')){
const current=location.pathname+location.search;
for(const[id,link]of desktopTargets)link.setAttribute('href',current+'#'+encodeURIComponent(id));
}
const sections=[...article.querySelectorAll('.concept-path[id],.article-section[id],.knowledge-point[id],.knowledge-examples[id],.field-concept-map[id],.chapter-lab-links[id],.article-section h3[id],.article-section h4[id]')].filter(el=>el.matches('h3,h4')?(!el.closest('.section-lab-drawer')&&(desktopTargets.has(el.id)||!el.closest('details'))):(!el.closest('.module-reference-drawer')&&el.querySelector('h2,summary')));
const optionalDetails=[...article.querySelectorAll('.article-section[id] details:not(.article-case)')]
.filter(detail=>detail.id||detail.querySelector('h3,h4,[id]'))
.map(detail=>({detail,section:detail.closest('.article-section[id]'),summary:detail.querySelector(':scope > summary')}));
const sidebar=document.querySelector('.sidebar');
const{openDirectory,directoryCaseLinks,directoryLinks}=mountReaderDirectoryDialog({article,toolbar,sidebar,sections,desktopTargets,signal,onUpdateCurrent:()=>updateCurrent()});
function linkTarget(link){const url=new URL(link.href,location.href),section=url.searchParams.get('section'),id=url.hash?decodeURIComponent(url.hash.slice(1)):section?(/^\d+$/.test(section)?'section-'+section:section):'';if(url.pathname!==location.pathname&&!article.contains(document.getElementById(id)))return'';return id;}
const targets=new Map(navLinks.map(link=>[link,linkTarget(link)]));
initChapterCompass?.(article,toolbar,signal);
initTrackEntryCockpit?.(article,signal);
initLectureEnhancements(article,signal);
initCodeBlockPolish(article);
initInlineGlossary(article,signal);
initReaderKeyboardShortcuts(article,signal,openDirectory);
initBilingualEngine?.(article,signal);
const tocContainer=document.querySelector('.toc');
const interceptInPageAnchor=e=>{
const a=e.target?.closest?.('a[href*="#"]');
if(!a||a.hasAttribute('download'))return;
let url;
try{url=new URL(a.href,location.href);}catch{return;}
if(url.pathname!==location.pathname||!url.hash)return;
const id=decodeURIComponent(url.hash.slice(1));
const targetEl=id&&document.getElementById(id);
if(targetEl&&article.contains(targetEl)){
e.preventDefault();
revealAndScrollToTarget(targetEl,a.getAttribute('href'));
}
};
tocContainer?.addEventListener('click',interceptInPageAnchor,{signal});
article.addEventListener('click',interceptInPageAnchor,{signal});
if(location.hash){
const initId=decodeURIComponent(location.hash.slice(1));
const initTarget=initId&&document.getElementById(initId);
if(initTarget&&article.contains(initTarget)&&initTarget.closest('details:not([open])')){
revealAndScrollToTarget(initTarget,null);
}
}
const updateProgress=initReadingProgress(article,toolbar,signal);
const rememberPosition=initReadingResume(toolbar,sections,signal);
let queued=false,lastActive='';
function updateCurrent(recalcProgress=false){
queued=false;
const edge=toolbar.getBoundingClientRect().bottom+48;
const visibleSections=sections.filter(s=>!s.closest('details:not([open])')&&s.getClientRects().length);
let active=visibleSections[0]?.id||sections[0]?.id||'';
for(const section of visibleSections){if(section.getBoundingClientRect().top<=edge)active=section.id;else break;}
const optional=optionalDetails.find(({detail,summary})=>!detail.closest('details:not([open])')&&detail.getClientRects().length&&
(summary||detail).getBoundingClientRect().bottom<=edge&&detail.getBoundingClientRect().bottom>edge);
if(optional)active=optional.section.id;
for(const{link,caseBody}of directoryCaseLinks)link.hidden=!caseBody.open;
updateProgress(recalcProgress);
const mainSecs=sections.filter(s=>/^section-\d+$/.test(s.id));
if(mainSecs.length){
const passedIds=new Set();
for(const s of mainSecs){if(s.getClientRects().length&&s.getBoundingClientRect().top<=edge+120)passedIds.add(s.id);}
const tocBox=document.querySelector('.toc');
if(tocBox){
let badge=tocBox.querySelector('.toc-read-meter');
if(!badge){
badge=document.createElement('div');
badge.className='toc-read-meter';
const h=tocBox.querySelector('h2, .toc-title, strong')||tocBox.firstElementChild;
if(h?.after)h.after(badge);else tocBox.prepend(badge);
}
badge.textContent=(typeof getInfraLang==='function'&&getInfraLang()==='en')?('Read '+passedIds.size+' / '+mainSecs.length+' sections'):('本页已读 '+passedIds.size+' / '+mainSecs.length+' 节');
badge.classList.toggle('is-complete',passedIds.size===mainSecs.length);
for(const link of navLinks){
const tid=targets.get(link);
if(tid&&/^section-\d+$/.test(tid))link.classList.toggle('is-section-read',passedIds.has(tid));
}
}
const lastSec=mainSecs[mainSecs.length-1];
if(window.scrollY>180&&lastSec&&lastSec.getBoundingClientRect().bottom<=window.innerHeight+160){
const chId=canonicalChapterFromPath(documentPathname());
if(chId&&!article.dataset.autoMarkedRead){
article.dataset.autoMarkedRead='1';
const prog=readStore('cloudinfra-progress',{});
if(prog&&typeof prog==='object'&&!prog[chId]){
prog[chId]=true;
writeStore('cloudinfra-progress',prog);
if(sidebar)syncSidebarProgress(sidebar);
}
}
}
}
if(active===lastActive)return;lastActive=active;
if(window.scrollY>0)rememberPosition(active);
for(const link of navLinks){
const current=targets.get(link)===active;
link.classList.toggle('active',current);
if(!current){link.removeAttribute('aria-current');continue;}
link.setAttribute('aria-current','location');
const caseGroup=link.closest('.chapter-toc-case-details');
if(caseGroup){
caseGroup.open=true;
const toc=caseGroup.closest('.toc'),frame=toc.getBoundingClientRect(),item=link.getBoundingClientRect();
if(item.top<frame.top)toc.scrollTop+=item.top-frame.top;
else if(item.bottom>frame.bottom)toc.scrollTop+=item.bottom-frame.bottom;
}
}
for(const link of directoryLinks){if(link.dataset.readerTarget===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(()=>updateCurrent(false));}}
window.addEventListener('scroll',schedule,{passive:true,signal});
window.addEventListener('resize',schedule,{passive:true,signal});
article.addEventListener('toggle',()=>requestAnimationFrame(()=>updateCurrent(true)),{capture:true,signal});
schedule();
}
return{mountLiveChapterCalculator,mountChapterTailWidgets,initChapterInterviewPitchCard,initInlineGlossary,closeGlossaryPopover,initCodeBlockPolish,initSixPillarSidebar,initUnifiedBookChapter,initReadingConceptReturn,initReadingGateReturn,initReadingProgress,initReadingResume,initChapterCompanionTools,polishArticleBreadcrumb,initReaderKeyboardShortcuts,initLectureEnhancements,mountReaderDirectoryDialog,mountArticleComfortSession};
};

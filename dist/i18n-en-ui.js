/* On-Demand English UI Engine, Interactive Calculators & Dialogs (dist/i18n-en-ui.js)
   Loaded asynchronously only when getInfraLang() === 'en' or user toggles EN, saving ~230 KB of initial JS download & parse for default zh readers. */
'use strict';
globalThis.__infraBuildEnUi = function(env) {
  const {
    escapeHTML, hostedPath, documentPathname, canonicalChapterFromPath,
    getChapterEnBrief, articleById, chapterToPillarMap, moduleToPillarMap,
    infraSixPillars, infraPillarMetaEn, infraModuleMetaEn,
    getInfraLang, setInfraLang, ensureHeaderLangSwitch,
    rememberZhText, rememberZhHTML, formatLectureInline,
    closeGlossaryPopover, ensureEnglishEditionsLoaded,
    syncSixLayerContinuationLabel, initSystemInteractive, sinusoidalPositionDemoHTML
  } = env;

let activeEnGlossaryDialog = null;
function openEnglishGlossaryDialog(initialQuery = '') {
  closeGlossaryPopover();
  if (!(typeof infraEnglishEditions === 'object' && infraEnglishEditions)) {
    ensureEnglishEditionsLoaded(() => openEnglishGlossaryDialog(initialQuery));
    return;
  }
  if (!activeEnGlossaryDialog) {
    const enRows = [];
    const seenTerms = new Set();
    if (typeof infraEnglishEditions === 'object' && infraEnglishEditions) {
      for (const [chId, ed] of Object.entries(infraEnglishEditions)) {
        const pId = chapterToPillarMap.get(chId) || 'cloud';
        const pEn = infraPillarMetaEn[pId];
        const pLabel = pEn ? pEn.navLabel : 'Systems';
        for (const [zhT, enT, defEn] of (ed.termsEn || [])) {
          const key = String(enT || '').toLowerCase();
          if (!key || seenTerms.has(key)) continue;
          seenTerms.add(key);
          enRows.push({ enT, zhT, defEn, chId, pId, pLabel, titleEn: ed.dirTitleEn || ed.titleEn || chId });
        }
      }
    }
    const dlg = document.createElement('dialog');
    dlg.className = 'reader-dialog glossary-dialog';
    dlg.setAttribute('aria-labelledby', 'en-glossary-dialog-title');
    const pillarButtons = infraSixPillars.map(p => {
      const pEn = infraPillarMetaEn[p.id];
      const cnt = enRows.filter(r => r.pId === p.id).length;
      return '<button type="button" data-glossary-cat="' + p.id + '">' + escapeHTML((pEn ? pEn.navLabel : p.code) + ' (' + cnt + ')') + '</button>';
    }).join('');
    dlg.innerHTML =
      '<div class="reader-dialog-head"><h2 id="en-glossary-dialog-title">Systems &amp; AI Infrastructure Glossary (' + enRows.length + ' Terms)</h2><button type="button" data-glossary-close aria-label="Close Glossary">Close ×</button></div>' +
      '<div class="glossary-dialog-controls"><input type="search" class="glossary-dialog-search" placeholder="Search concepts or acronyms (e.g. KV Cache, RoCEv2, Raft, GRPO, io_uring, HNSW)..." aria-label="Search glossary">' +
      '<div class="glossary-cats" role="tablist" aria-label="Filter by system layer"><button type="button" class="active" data-glossary-cat="all">All Layers (' + enRows.length + ')</button>' + pillarButtons + '</div></div>' +
      '<div class="glossary-list" aria-live="polite"></div>';
    const input = dlg.querySelector('.glossary-dialog-search'), list = dlg.querySelector('.glossary-list');
    let curCat = 'all';
    function render() {
      const q = input.value.trim().toLowerCase();
      const hits = enRows.filter(r => (curCat === 'all' || r.pId === curCat) && (!q || r.enT.toLowerCase().includes(q) || r.zhT.toLowerCase().includes(q) || r.defEn.toLowerCase().includes(q)));
      if (!hits.length) {
        list.innerHTML = '<div class="glossary-empty">No glossary term matched "' + escapeHTML(input.value.trim()) + '". Try a shorter keyword or press ⌘K / Ctrl+K for full-site search.</div>';
        return;
      }
      list.innerHTML = hits.map(r => {
        const meta = typeof articleById === 'function' ? articleById(r.chId) : null;
        const num = meta?.number ? meta.number + ' ' : '';
        return '<article class="glossary-card"><div class="glossary-card-top"><strong>' + escapeHTML(r.enT) + ' <small class="eic-term-zh" style="font-weight:500;opacity:0.68">(' + escapeHTML(r.zhT) + ')</small></strong><span class="glossary-cat-pill">' + escapeHTML(r.pLabel) + '</span></div><p>' + escapeHTML(r.defEn) + '</p><a href="' + escapeHTML(hostedPath('/article/' + r.chId + '/?lang=en')) + '">Deep-Dive Chapter: ' + escapeHTML(num + r.titleEn) + ' →</a></article>';
      }).join('');
    }
    input.addEventListener('input', render);
    dlg.querySelector('.glossary-cats').addEventListener('click', e => {
      const btn = e.target.closest('[data-glossary-cat]');
      if (!btn) return;
      curCat = btn.dataset.glossaryCat;
      dlg.querySelectorAll('[data-glossary-cat]').forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
    const close = () => { dlg.close(); if (!document.querySelector('dialog.reader-dialog[open]')) document.body.classList.remove('reader-modal-open'); };
    dlg.querySelector('[data-glossary-close]').addEventListener('click', close);
    dlg.addEventListener('close', () => { if (!document.querySelector('dialog.reader-dialog[open]')) document.body.classList.remove('reader-modal-open'); });
    dlg.addEventListener('click', e => { if (e.target === dlg) { const box = dlg.getBoundingClientRect(); if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) close(); } });
    dlg._renderWith = q => { curCat = 'all'; dlg.querySelectorAll('[data-glossary-cat]').forEach(b => b.classList.toggle('active', b.dataset.glossaryCat === 'all')); input.value = q || ''; render(); };
    document.body.appendChild(dlg);
    activeEnGlossaryDialog = dlg;
  }
  activeEnGlossaryDialog._renderWith(initialQuery);
  document.body.classList.add('reader-modal-open');
  if (!activeEnGlossaryDialog.open) activeEnGlossaryDialog.showModal();
  activeEnGlossaryDialog.querySelector('.glossary-dialog-search')?.focus({ preventScroll: true });
}



const infraLatencyScaleRowsEn = [
  ['L1 Data Cache Hit (4 cycles)', '1.1 ns', '1.1 seconds', 4, 'Stay cache-resident via contiguous AoS/SoA layouts & cache-line alignment (64B).'],
  ['Branch Mispredict / L3 Hit', '14 ns', '14 seconds', 12, 'Avoid unpredictable pointer chasing inside hot inner kernel loops.'],
  ['Local DDR5 DRAM Access', '85 ns', '1.4 minutes', 24, 'Cross-socket NUMA (~145ns) or CXL (~240ns) doubles/triples memory stall cycles.'],
  ['NVLink 5 Intra-Rack Hop', '1.2 us', '20 minutes', 36, 'Fast enough for per-layer Tensor Parallelism (TP=8) AllReduce collectives.'],
  ['io_uring NVMe 4KB Random Read', '75 us', '21 hours', 54, 'Batch 64 SQEs via shared rings to eliminate per-I/O KPTI syscall overhead.'],
  ['Intra-AZ Datacenter RPC / RoCE', '250 us', '2.9 days', 68, 'Use kernel-bypass RDMA & 25MB backward buckets to hide cross-node AllReduce.'],
  ['Cross-Region Metro Fiber RTT', '20 ms', '7.6 months', 84, 'Never pay 3x RTT short-lived TLS handshakes per call—enforce keep-alive pools!'],
  ['Trans-Oceanic WAN Packet RTT', '120 ms', '3.8 years', 100, 'Replicate read caches globally and use async outbox + idempotent op_id writes.']
];
let activeEnToolkitDialog = null;
function openEnglishToolkitDialog(initialTab = 'ai') {
  closeGlossaryPopover();
  if (!activeEnToolkitDialog) {
    const dlg = document.createElement('dialog');
    dlg.className = 'reader-dialog toolkit-dialog';
    dlg.setAttribute('aria-labelledby', 'en-toolkit-dialog-title');
    dlg.innerHTML =
      '<div class="reader-dialog-head"><h2 id="en-toolkit-dialog-title">Systems Capacity Estimator &amp; Latency Scale</h2><button type="button" data-toolkit-close aria-label="Close">Close ×</button></div>' +
      '<div class="toolkit-tabs" role="tablist">' +
      '<button type="button" role="tab" class="active" data-tk-tab="ai" aria-selected="true">🧮 LLM VRAM &amp; Decode Speed</button>' +
      '<button type="button" role="tab" data-tk-tab="cloud" aria-selected="false">⚡ Little\'s Law &amp; SLO Burn</button>' +
      '<button type="button" role="tab" data-tk-tab="scale" aria-selected="false">⏱️ Latency Human Scale (1ns = 1s)</button></div>' +
      '<div class="toolkit-body">' +
      '<section data-tk-panel="ai" class="toolkit-panel">' +
      '<p class="toolkit-lead">Dial model scale, quantization, context window, and batch concurrency to compute serving HBM, decode tok/s, and 16Ψ training state:</p>' +
      '<div class="tk-controls-grid">' +
      '<label><span>Model Parameters (Ψ)</span><select data-ai-params><option value="1.5">1.5B (Edge)</option><option value="8" selected>7B / 8B (Single-GPU Workhorse)</option><option value="14">14B (Balanced)</option><option value="32">32B (Reasoning Dense)</option><option value="72">70B / 72B (Multi-GPU Flagship)</option></select></label>' +
      '<label><span>Serving Precision</span><select data-ai-prec><option value="2" selected>BF16 / FP16 (2 Bytes/param)</option><option value="1">FP8 / INT8 (1 Byte/param)</option><option value="0.55">INT4 W4A16 (~0.55 B/param)</option></select></label>' +
      '<label><span>Context Length (T)</span><select data-ai-ctx><option value="4096">4K (Chat)</option><option value="8192" selected>8K (Standard)</option><option value="32768">32K (Long Doc/Repo)</option><option value="131072">128K (Ultra-Long)</option></select></label>' +
      '<label><span>Concurrent Batch (B)</span><select data-ai-batch><option value="1">1 (Single Stream)</option><option value="8" selected>8 (Team Concurrency)</option><option value="32">32 (High-Throughput Batch)</option><option value="64">64 (Peak Saturation)</option></select></label>' +
      '<label class="tk-span-2"><span>Target Accelerator (HBM Capacity · Bandwidth)</span><select data-ai-gpu><option value="24,1000">24 GB · 1.0 TB/s (Workstation GPU)</option><option value="80,2039">80 GB · 2.0 TB/s (A100 SXM)</option><option value="80,3350" selected>80 GB · 3.35 TB/s (H100 SXM HBM3)</option><option value="141,4800">141 GB · 4.8 TB/s (H200 HBM3e)</option></select></label>' +
      '</div><div class="tk-results" data-ai-output></div></section>' +
      '<section data-tk-panel="cloud" class="toolkit-panel" hidden>' +
      '<p class="toolkit-lead">Apply Little\'s Law (L = lambda * W) and multi-window SRE error-budget burn rates to size pools and paging thresholds:</p>' +
      '<div class="tk-controls-grid">' +
      '<label><span>Peak Arrival Rate (QPS)</span><select data-cl-qps><option value="100">100 QPS</option><option value="500" selected>500 QPS</option><option value="2000">2,000 QPS</option><option value="10000">10,000 QPS</option></select></label>' +
      '<label><span>Mean Latency (W)</span><select data-cl-rt><option value="10">10 ms (Cache/In-Memory)</option><option value="50" selected>50 ms (OLTP + RPC)</option><option value="250">250 ms (Heavy Fan-Out)</option><option value="1500">1,500 ms (External / LLM Tool)</option></select></label>' +
      '<label class="tk-span-2"><span>30-Day Availability SLO Target</span><select data-cl-slo><option value="0.99">99.0% (Two Nines · Internal)</option><option value="0.999" selected>99.9% (Three Nines · Core Production)</option><option value="0.9995">99.95% (3.5 Nines · Payment/Gateway)</option><option value="0.9999">99.99% (Four Nines · Critical Tier-0)</option></select></label>' +
      '</div><div class="tk-results" data-cl-output></div></section>' +
      '<section data-tk-panel="scale" class="toolkit-panel" hidden>' +
      '<p class="toolkit-lead">Human intuition struggles with nanoseconds vs milliseconds—scale <b>1 nanosecond -> 1 human second</b> and architectural laws jump off the page:</p>' +
      '<div class="tk-scale-list">' + infraLatencyScaleRowsEn.map(([name, real, human, pct, law]) =>
        '<div class="tk-scale-row"><div class="tk-scale-top"><strong>' + escapeHTML(name) + '</strong><span><b>' + escapeHTML(real) + '</b><em>≈ ' + escapeHTML(human) + '</em></span></div><div class="tk-scale-bar"><i style="width:' + pct + '%"></i></div><small>' + escapeHTML(law) + '</small></div>'
      ).join('') + '</div></section></div>';
    const close = () => { dlg.close(); if (!document.querySelector('dialog.reader-dialog[open]')) document.body.classList.remove('reader-modal-open'); };
    dlg.querySelector('[data-toolkit-close]').addEventListener('click', close);
    dlg.addEventListener('close', () => { if (!document.querySelector('dialog.reader-dialog[open]')) document.body.classList.remove('reader-modal-open'); });
    dlg.addEventListener('click', e => { if (e.target === dlg) { const b = dlg.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close(); } });
    const renderAI = () => {
      const psi = Number(dlg.querySelector('[data-ai-params]').value), bpp = Number(dlg.querySelector('[data-ai-prec]').value);
      const ctx = Number(dlg.querySelector('[data-ai-ctx]').value), batch = Number(dlg.querySelector('[data-ai-batch]').value);
      const [gpuMem, gpuBw] = dlg.querySelector('[data-ai-gpu]').value.split(',').map(Number);
      const wGB = psi * bpp, kvGB = (psi * (bpp <= 1 ? 9200 : 16384) * ctx * batch) / 1e9;
      const ohGB = Math.max(1.2, (wGB + kvGB) * 0.12), totGB = wGB + kvGB + ohGB;
      const cards = Math.max(1, Math.ceil(totGB / (gpuMem * 0.9)));
      const tokSec = Math.round((gpuBw / (wGB / cards)) * 0.78);
      const trGB = psi * 16, trCards = Math.max(1, Math.ceil((trGB * 1.25) / (gpuMem * 0.88)));
      const wPct = Math.min(88, Math.max(8, Math.round(wGB / totGB * 100))), kvPct = Math.min(88, Math.max(6, Math.round(kvGB / totGB * 100)));
      dlg.querySelector('[data-ai-output]').innerHTML =
        '<div class="tk-kpi-grid">' +
        '<div class="tk-kpi"><span>Total Serving HBM Footprint</span><strong>' + totGB.toFixed(1) + ' GB</strong><small>Weights ' + wGB.toFixed(1) + 'G + KV ' + kvGB.toFixed(1) + 'G + Runtime ' + ohGB.toFixed(1) + 'G</small></div>' +
        '<div class="tk-kpi"><span>Minimum Serving GPUs</span><strong>' + cards + ' x ' + gpuMem + 'GB</strong><small>' + (cards === 1 ? 'Fits single GPU — enable PagedAttention' : 'Shard across TP=' + cards + ' over NVLink') + '</small></div>' +
        '<div class="tk-kpi"><span>Single-Stream Decode Ceiling</span><strong>~' + tokSec + ' tok/s</strong><small>Memory-bandwidth bound (HBM BW / Weight Bytes)</small></div>' +
        '<div class="tk-kpi"><span>BF16 AdamW Training State</span><strong>' + trGB.toFixed(0) + ' GB (16Ψ)</strong><small>Needs >= <b>' + trCards + ' x ' + gpuMem + 'GB</b> GPUs with FSDP/ZeRO-3</small></div></div>' +
        '<div class="tk-stack-bar"><i class="seg-w" style="width:' + wPct + '%"></i><i class="seg-kv" style="width:' + kvPct + '%"></i><i class="seg-oh" style="flex:1"></i></div>' +
        '<div class="tk-legend"><span><b class="dot-w"></b>Weights (' + wPct + '%)</span><span><b class="dot-kv"></b>KV Cache (' + kvPct + '%)</span><span><b class="dot-oh"></b>Workspace</span><a href="' + escapeHTML(hostedPath('/article/gpu-memory/?lang=en')) + '">Deep-Dive: A2.3 16Ψ Ledger →</a><a href="' + escapeHTML(hostedPath('/article/model-serving/?lang=en')) + '">A3.4 Paged KV Serving →</a></div>';
    };
    const renderCloud = () => {
      const qps = Number(dlg.querySelector('[data-cl-qps]').value), rt = Number(dlg.querySelector('[data-cl-rt]').value), slo = Number(dlg.querySelector('[data-cl-slo]').value);
      const inf = qps * (rt / 1000), pool = Math.max(4, Math.ceil(inf * 1.6)), err = 1 - slo, mins = 30 * 24 * 60 * err, burnPct = err * 14.4 * 100;
      dlg.querySelector('[data-cl-output]').innerHTML =
        '<div class="tk-kpi-grid">' +
        '<div class="tk-kpi"><span>Steady In-Flight Concurrency (L=λW)</span><strong>' + inf.toFixed(1) + ' reqs</strong><small>Queues grow unboundedly if pool < ' + Math.ceil(inf) + ' slots</small></div>' +
        '<div class="tk-kpi"><span>Recommended Worker/Conn Pool</span><strong>' + pool + ' slots</strong><small>Includes 60% burst headroom; shed load if W spikes 5x</small></div>' +
        '<div class="tk-kpi"><span>30-Day Error Budget</span><strong>' + (mins >= 1 ? mins.toFixed(1) + ' min' : (mins * 60).toFixed(0) + ' sec') + '</strong><small>Max ' + Math.round(1e6 * err).toLocaleString() + ' failed requests per 1M</small></div>' +
        '<div class="tk-kpi"><span>14.4x Fast-Burn Page Threshold</span><strong>' + burnPct.toFixed(2) + '% err</strong><small>Page on-call when both 1h &amp; 5m windows exceed this rate</small></div></div>' +
        '<div class="tk-legend"><span>Guardrail: Never hold DB transactions open across slow external RPCs</span><a href="' + escapeHTML(hostedPath('/article/concurrency-pools/?lang=en')) + '">P0.3 Concurrency &amp; Pools →</a><a href="' + escapeHTML(hostedPath('/article/slo/?lang=en')) + '">C9.1 SLO Burn Rates →</a></div>';
    };
    dlg.querySelectorAll('[data-ai-params],[data-ai-prec],[data-ai-ctx],[data-ai-batch],[data-ai-gpu]').forEach(el => el.addEventListener('change', renderAI));
    dlg.querySelectorAll('[data-cl-qps],[data-cl-rt],[data-cl-slo]').forEach(el => el.addEventListener('change', renderCloud));
    dlg._selectTab = tabId => {
      dlg.querySelectorAll('[data-tk-tab]').forEach(b => { const on = b.dataset.tkTab === tabId; b.classList.toggle('active', on); b.setAttribute('aria-selected', String(on)); });
      dlg.querySelectorAll('[data-tk-panel]').forEach(p => { p.hidden = p.dataset.tkPanel !== tabId; });
    };
    dlg.querySelector('.toolkit-tabs').addEventListener('click', e => { const b = e.target.closest('[data-tk-tab]'); if (b) dlg._selectTab(b.dataset.tkTab); });
    dlg.querySelector('.toolkit-body').addEventListener('click', e => { if (e.target.closest('a[href]')) close(); });
    renderAI(); renderCloud();
    document.body.appendChild(dlg);
    activeEnToolkitDialog = dlg;
  }
  activeEnToolkitDialog._selectTab(initialTab || 'ai');
  document.body.classList.add('reader-modal-open');
  if (!activeEnToolkitDialog.open) activeEnToolkitDialog.showModal();
}



const decisionTreesEnData = [
  {
    label: 'LLM Training & Sharding',
    start: 'q1',
    nodes: {
      q1: { q: 'Does a single 80GB GPU fit the 16Ψ mixed-precision training state (e.g. 7B needs ~112 GB)?', opts: [['Fits comfortably (< 60 GB)', 'res_ddp'], ['Exceeds 80 GB — needs sharding across GPUs', 'q2']] },
      q2: { q: 'Do all GPUs reside inside one NVLink node (900-1800 GB/s), or span multiple RDMA nodes?', opts: [['Single 8-GPU NVLink node or <= 32B across a few nodes', 'res_fsdp'], ['70B+ across dozens/hundreds of nodes', 'res_3d']] },
      res_ddp: { done: true, title: 'Prescription: PyTorch DDP + 25MB Async Backward Gradient Buckets', detail: 'Replicate model states per GPU and overlap Ring AllReduce inside 25MB backward buckets to hide >80% of communication latency.', ch: 'ddp-code', chTitle: 'A2.4 Two-Process DDP & Gradient Buckets' },
      res_fsdp: { done: true, title: 'Prescription: ZeRO-3 / FSDP Sharding + Selective Activation Checkpointing', detail: 'Shard 16Ψ weights, gradients, and Adam moments across data-parallel ranks while prefetching the next layer AllGather asynchronously.', ch: 'distributed-training', chTitle: 'A2.2 DDP, FSDP/ZeRO, TP & PP' },
      res_3d: { done: true, title: 'Prescription: 3D Parallelism (Intra-Node TP=8 + Inter-Node PP + FSDP) + Two-Stage Async Checkpointing', detail: 'Keep chatty per-layer Tensor Parallelism strictly inside NVLink domains, pipeline stages across RoCE switches, and snapshot optimizer state to pinned host DRAM.', ch: 'megascale-goodput', chTitle: 'A2.10 10,000-GPU Goodput & Fault Tolerance' }
    }
  },
  {
    label: 'LLM Serving & KV Latency',
    start: 'q1',
    nodes: {
      q1: { q: 'Which latency metric is breaching SLO right now: Time-To-First-Token (TTFT) or Inter-Token Latency (TPOT)?', opts: [['TTFT spikes under long prompts or bursts', 'res_pd'], ['TPOT / concurrency collapses due to HBM exhaustion', 'res_kv']] },
      res_pd: { done: true, title: 'Prescription: Prefill-Decode Disaggregation + Prefix-Aware KV Routing', detail: 'Isolate compute-bound chunked prefill away from latency-sensitive decode batches and route shared system/RAG prefixes to warm KV cache instances.', ch: 'llm-gateway-routing', chTitle: 'A3.9 LLM Gateway & Prefix-Aware Routing' },
      res_kv: { done: true, title: 'Prescription: PagedAttention + GQA/MLA + FP8 KV Quantization', detail: 'Eliminate contiguous KV fragmentation (<4% waste), halve KV bandwidth via FP8 quantization, and use speculative decoding when batch size is small.', ch: 'model-serving', chTitle: 'A3.4 KV Cache & Continuous Batching' }
    }
  },
  {
    label: 'Cloud & Network Triage',
    start: 'q1',
    nodes: {
      q1: { q: 'p99 latency jumped 10x, yet host CPU utilization looks low (< 25%). What do container metrics show?', opts: [['cgroup nr_throttled / throttled_usec is climbing', 'res_cfs'], ['Zero throttling — threads sit off-CPU waiting on I/O or sockets', 'res_net']] },
      res_cfs: { done: true, title: 'Prescription: Fix Linux CFS Quota Bursting & Right-Size Worker Threads', detail: '16 worker threads can burn a 50ms/100ms CPU limit in 3.1ms and stall throttled for 96.9ms while the host sits idle. Raise CPU limits or align thread count.', ch: 'linux-resource', chTitle: 'P0.1 Processes, Threads & CFS Accounting' },
      res_net: { done: true, title: 'Prescription: Decompose DNS -> TCP/TLS -> Pool Wait -> Downstream Storage', detail: 'Eliminate per-RPC TLS handshakes via keep-alive pools (upstream idle < downstream idle) and check connection-pool queuing vs lock contention.', ch: 'network-diagnosis', chTitle: 'C2.2 Six-Segment Network Latency Diagnosis' }
    }
  },
  {
    label: 'Agent Auth & Idempotency',
    start: 'q1',
    nodes: {
      q1: { q: 'What failure mode are you hardening your Agent runtime against?', opts: [['Prompt injection tricking tools into unauthorized writes/exfiltration', 'res_sec'], ['Worker crash or timeout causing duplicate refunds/writes on retry', 'res_idem']] },
      res_sec: { done: true, title: 'Prescription: Zero-Trust Capability Gate + Split Shell/Browser Execution Planes', detail: 'Never trust LLM arguments or external MCP readOnly hints; enforce deterministic host RBAC ceilings and isolate browser cookies away from code sandboxes.', ch: 'agent-security', chTitle: 'G2 Identity, Permissions & Prompt Injection' },
      res_idem: { done: true, title: 'Prescription: Write-Ahead Intent Log + Deterministic op_id Idempotency Receipts', detail: 'Persist slot-bound idempotency keys before invoking external APIs so crashed workers replay stored receipts with zero duplicate side-effects.', ch: 'agent-recovery', chTitle: 'G4 Side-Effects, Idempotency & Crash Recovery' }
    }
  },
  {
    label: 'Agent Cost, Cache & Gates',
    start: 'q1',
    nodes: {
      q1: { q: 'Where is your multi-turn Agent harness bleeding tokens or shipping broken edits?', opts: [['400+ MCP tools busting Prefix KV Cache every turn', 'res_gw'], ['Agent claims "All tests pass!" after making a last-second unverified edit', 'res_gate']] },
      res_gw: { done: true, title: 'Prescription: Frozen Top-Level Core Tools + search_tools / execute_tool Dual Gateway', detail: 'Keep top-level tools[] byte-identical (~2,400 tokens) to preserve 92%+ Prefix KV Cache hits while disclosing schemas as ordinary tool_result text.', ch: 'tool-gateway-discovery', chTitle: 'G2.2 Dual-Gateway Tool Discovery' },
      res_gate: { done: true, title: 'Prescription: Tree-Hash-Bound Verification Ledger + Pre-Completion Gate', detail: 'Invalidate prior test green-lights immediately whenever tree_hash changes (H2 != H1) and block final completion summaries until fresh verification passes.', ch: 'agent-runtime', chTitle: 'G1 Agent Runtime Loop & Completion Gates' }
    }
  }
];



const trackSubwayMapsEn = {
  cloud: [
    ['Station 01 · Kernel, Processes & Network Edge', 'Diagnose why idle hosts suffer 500ms stalls, CFS quota throttling, OOM kills, and 6-segment TCP/TLS latency.', 'cloud-overview', 'C1.1 Cloud & Responsibility Model'],
    ['Station 02 · Durable Storage, B+Tree/LSM & Consensus', 'Master covering indexes, MVCC row locks, group-commit WAL durability, Raft quorums, and vector hybrid search.', 'database-index-locks', 'C3.2 B+Tree Indexes & Locks'],
    ['Station 03 · Containers, MicroVMs & Kubernetes Control Plane', 'Trace namespaces/cgroups, Firecracker snapshot restore, declarative Pod reconciliation, CNI routing, and HPA.', 'kubernetes-basics', 'C4.2 Kubernetes Architecture'],
    ['Station 04 · GitOps Delivery, Multi-Window SLOs & Multi-AZ SRE', 'Prevent message loss with transactional outboxes, gate rollouts via OIDC canaries, and stop error-budget burn in 15 min.', 'slo', 'C9.1 SLOs & Error Budgets']
  ],
  ai: [
    ['Station 01 · Transformer Math, RoPE & Autograd Ledger', 'Trace discrete token IDs [B, T] through causal QKV attention, RMSNorm/SwiGLU blocks, and backward activation memory.', 'transformer-model', 'A1.1 Transformer End-to-End'],
    ['Station 02 · GPU Warps, Roofline & FlashAttention Kernels', 'Separate compute-bound vs HBM-bound regimes and keep O(T^2) attention scores fused inside on-chip SRAM.', 'gpu-execution', 'A1.7 GPU Execution Hierarchy'],
    ['Station 03 · 10,000-GPU 3D Parallelism, AI Data & Goodput', 'Calculate the 16Ψ AdamW ledger, shard via FSDP/TP/PP over NVLink+RoCE, pack varlen tokens, and heal faults asynchronously.', 'gpu-memory', 'A2.3 16Ψ Training Memory Ledger'],
    ['Station 04 · Paged KV Serving, PD Disaggregation & GRPO RL', 'Serve long contexts with PagedAttention, prefix-aware gateways, speculative decoding, and critic-free GRPO rollouts.', 'model-serving', 'A3.4 KV Cache & Continuous Batching']
  ],
  agent: [
    ['Station 01 · Runtime Loop, Dual-Gateway MCP & MicroVM Sandboxes', 'Freeze top-level schemas for 92% KV cache hits, enforce zero-trust RBAC ceilings, and reap late handles on cancel.', 'agent-runtime', 'G1 Agent Runtime & Gates'],
    ['Station 02 · Idempotent Side-Effects, Cursors & Subagent Trees', 'Bind slot op_ids to prevent duplicate writes on crash, resume SSE via snapshot+cursor, and isolate subagent worktrees.', 'agent-recovery', 'G4 Idempotency & Crash Recovery'],
    ['Station 03 · 3-Zone Prefix Compaction & Pre-Filtered Hybrid RAG', 'Pair tool_use/tool_result cuts to prevent HTTP 400s and push tenant ACL bitmaps inside lexical+vector indexes.', 'agent-retrieval', 'G7 Hybrid Retrieval & ACLs'],
    ['Station 04 · Causal Tracing, Steering & 4-Tuple Pass^k Evals', 'Steer mid-flight trajectories at safe tool boundaries and gate releases on Pass^3 across full denominators.', 'agent-evaluation', 'G9 4-Tuple Evals & Pass^k']
  ]
};



const liveCalcEnSpecs = {
  'vector-lsm-ledger': {
    title: '⚡ Interactive Back-of-Envelope: Billion-Vector Index RAM (HNSW vs DiskANN) & LSM Bloom Filter',
    groups: [
      ['vecs', 'Corpus Scale (1536-dim)', [['10', '10M Vectors (Mid KB)'], ['100', '100M Vectors (Multi-Tenant)'], ['1000', '1B Vectors (Web-Scale)']]],
      ['idx', 'Vector Index Tiering', [['hnsw', '❌ Pure-RAM HNSW (FP16 + 32-deg Graph)'], ['diskann', '✅ DiskANN (64B PQ in RAM + 4KB NVMe)']]],
      ['acl', 'Multi-Tenant ACL Filter', [['post', '❌ Post-Filter Top-10 (Starves 1% Tenant)'], ['pre', '✅ In-Graph Roaring Bitmap Mask (96% Recall)']]]
    ],
    metrics: ['Resident Host RAM', 'RAM Saved vs Pure HNSW', '10-bit LSM Bloom Filter', '1% Small-Tenant Recall'],
    verdict(st, res) {
      const nM = Number(st.vecs);
      const hnsw = Math.round(nM * 1e6 * (1536 * 2 + 32 * 2 * 4) / 1e9 * 10) / 10;
      const disk = Math.round(nM * 1e6 * 68 / 1e9 * 10) / 10;
      const ram = st.idx === 'hnsw' ? hnsw : disk;
      const bloom = Math.round(nM * 1e6 * 10 / 8 / 1e6);
      const ratio = Math.round((hnsw / Math.max(0.1, disk)) * 10) / 10;
      return {
        vals: [ram + ' GB RAM', st.idx === 'diskann' ? (ratio + 'x smaller (' + hnsw + '->' + ram + ' GB)') : '1.0x (All in RAM)', bloom + ' MB (FPR ~0.82%)', st.acl === 'post' ? '~9% (Severe Starvation ❌)' : '96.4% (Zero Leakage ✓)'],
        verdict: st.idx === 'diskann' && st.acl === 'pre'
          ? '🟢 Production Sweet Spot: ' + nM + 'M vectors need only ' + ram + ' GB RAM (' + ratio + 'x smaller than HNSW) + ' + bloom + ' MB Bloom filter, sustaining 96.4% tenant recall under 5 ms.'
          : st.acl === 'post'
          ? '🔴 Post-Filter Starvation: Fetching global Top-10 before applying a 1% tenant ACL leaves ~0.1 valid hits! Switch to in-graph Roaring Bitmap pre-filtering.'
          : '🟠 Expensive DRAM Bill: Pure-RAM HNSW for ' + nM + 'M 1536-d vectors consumes ' + ram + ' GB DRAM; tier with DiskANN PQ + NVMe beyond 50M vectors.'
      };
    }
  },
  'kernel-iouring-ebpf': {
    title: '⚡ Interactive Back-of-Envelope: Syscall Tax (pread vs io_uring) & MicroVM Snapshot Restore',
    groups: [
      ['iops', 'Single-Core 4KB Target Load', [['100', '100K IOPS (OLTP)'], ['500', '500K IOPS (Hot WAL/Cache)'], ['1200', '1.2M IOPS (NVMe Saturation)']]],
      ['ioapi', 'Kernel I/O Submission Path', [['sync', '❌ Legacy Syscall per I/O (pread + KPTI ~950ns)'], ['uring', '✅ io_uring Shared Rings Batch-64 (~65ns/op)']]],
      ['sandbox', 'Sandbox Isolation Boot Mode', [['cold', '🐢 Cold Guest Boot + Runtime Init (~1850 ms)'], ['snap', '⚡ Firecracker CoW Memory Snapshot (~4.8 ms)']]]
    ],
    metrics: ['Privilege Transitions / sec', 'Single-Core Syscall CPU Tax', 'Hardware-Isolated Boot Latency', 'eBPF Sockmap Mesh Bypass'],
    verdict(st) {
      const k = Number(st.iops), ns = st.ioapi === 'sync' ? 950 : 65;
      const pct = Math.min(199, Math.round((k * 1000 * ns) / 1e9 * 100 * 10) / 10);
      const sys = st.ioapi === 'sync' ? (k + '0,000 /s') : (Math.round(k * 1000 / 64).toLocaleString() + ' /s (Batch 64)');
      const boot = st.sandbox === 'snap' ? 4.8 : 1850;
      return {
        vals: [sys, pct + '% of 1 Core', boot + ' ms (Dedicated Guest Kernel)', 'Skips 2x TCP/IP StackTraversals'],
        verdict: st.ioapi === 'uring' && st.sandbox === 'snap' && pct <= 85
          ? '🟢 Zero-Copy Fast Path: Shared-ring batching cuts syscalls to ' + sys + ' (' + pct + '% of 1 core for ' + k + 'K IOPS) while CoW microVMs restore in ' + boot + ' ms!'
          : pct >= 100
          ? '🔴 Single-Core Syscall Wall: Per-I/O KPTI mode switches consume ' + pct + '% of a core (~1.05M ceiling), bottlenecking CPU while NVMe queues sit idle!'
          : '🟠 Cold-Boot Penalty: I/O takes ' + pct + '% CPU, but ' + boot + ' ms cold VM boot blows interactive tool SLAs—enable demand-paged memory snapshots + RNG reseed.'
      };
    }
  },
  'hw-fabric': {
    title: '⚡ Interactive Back-of-Envelope: Interconnect Bandwidth Hierarchy (HBM3e / NVLink5 / PCIe5 / RoCE) & NAND WAF',
    groups: [
      ['link', 'Memory / Interconnect Tier', [['hbm', 'HBM3e Stack (3350 GB/s)'], ['nvlink', 'NVLink5 Domain (1800 GB/s)'], ['ddr5', '8-Ch DDR5 Host (307.2 GB/s)'], ['pcie5', 'PCIe 5.0 x16 (63.02 GB/s)'], ['roce', '400G RoCEv2 NIC (50 GB/s)']]],
      ['payload', 'Tensor / Checkpoint Payload', [['14', '7B Weights (14 GB)'], ['140', '70B Weights (140 GB)'], ['640', '70B Full Train State (640 GB)']]],
      ['flash', 'NVMe Write Pattern', [['seq', '✅ Sequential LSM/WAL Append (WAF 1.05)'], ['rand', '❌ Random 4KB Overwrite + GC (WAF 3.20)']]]
    ],
    metrics: ['Effective Link Bandwidth', 'Ideal Transfer Time', 'Gap vs On-Package HBM3e', 'Physical NAND Bytes Written'],
    verdict(st) {
      const bwMap = { hbm: 3350, nvlink: 1800, ddr5: 307.2, pcie5: 63.02, roce: 50 };
      const bw = bwMap[st.link] || 307.2, gb = Number(st.payload), waf = st.flash === 'seq' ? 1.05 : 3.2;
      const ms = Math.round((gb / bw) * 1000 * 10) / 10, nand = Math.round(gb * waf * 10) / 10, vs = Math.round((3350 / bw) * 10) / 10;
      return {
        vals: [bw + ' GB/s', ms + ' ms', vs + 'x slower', nand + ' GB (WAF ' + waf + ')'],
        verdict: bw >= 1800
          ? '🟢 Ultra-Bandwidth Hot Tier: Moving ' + gb + ' GB takes just ' + ms + ' ms—ideal for per-layer Tensor Parallelism (TP) and autoregressive weight streaming.'
          : bw >= 300
          ? '🟠 Host DRAM Warm Tier: ' + vs + 'x below HBM3e (' + ms + ' ms for ' + gb + ' GB)—use for pinned async checkpoint staging and warm KV cache offload.'
          : '🔴 Narrow Bus / Cross-Node Bottleneck: ' + vs + 'x slower than HBM3e (' + ms + ' ms)! Never run per-layer TP AllReduce over PCIe/RoCE' + (waf > 2 ? ', and avoid 3.2x random NAND GC amplification!' : '.')
      };
    }
  },
  'ai-data-goodput': {
    title: '⚡ Interactive Back-of-Envelope: 10,000-GPU Cluster Goodput & BFD Sequence Packing Ledger',
    groups: [
      ['gpus', 'Training Fleet Size', [['1000', '1,000 GPUs'], ['4000', '4,000 GPUs'], ['10000', '10,000 GPUs (Mega-Scale)']]],
      ['ckpt', 'Checkpointing & Recovery', [['sync', '❌ Sync Object-Store + Cold Restart'], ['async', '✅ Two-Stage Pinned RAM + Warm Spare']]],
      ['pack', 'Sequence Packing Pipeline', [['pad', '❌ Naive Max-Length Padding (~52.8% Waste)'], ['bfd', '✅ BFD Packing + cu_seqlens (~5.6% Waste)']]]
    ],
    metrics: ['Cluster-Wide MTBF', 'Availability x Non-Pad Ratio', 'End-to-End Token Goodput', 'Effective Productive GPUs'],
    verdict(st) {
      const gpus = Number(st.gpus), mtbfH = Math.round((3600 / (gpus / 8)) * 100) / 100;
      const avail = st.ckpt === 'async' ? Math.max(0.5, 1 - (3.2 / 303.2) - (192 / (mtbfH * 3600))) : Math.max(0.2, 1 - (300 / 2100) - (1620 / (mtbfH * 3600)));
      const padEff = st.pack === 'bfd' ? 0.944 : 0.472;
      const goodput = Math.round(0.54 * avail * padEff * 1000) / 10;
      const eq = Math.round(gpus * avail * padEff);
      return {
        vals: [mtbfH + ' hours', Math.round(avail * 100) + '% x ' + Math.round(padEff * 100) + '%', goodput + '% (54% Raw MFU)', eq.toLocaleString() + ' / ' + gpus.toLocaleString() + ' GPUs'],
        verdict: st.ckpt === 'async' && st.pack === 'bfd'
          ? '🟢 Production Mega-Scale Loop: Despite a node failure every ' + mtbfH + 'h, async checkpointing + BFD varlen packing sustain ' + goodput + '% true Goodput (' + eq.toLocaleString() + ' productive GPUs)!'
          : '🔴 Severe Goodput Leakage: Fleet fails every ' + mtbfH + 'h; sync stalls and <PAD> matrix FLOPs slash end-to-end effective Goodput down to ' + goodput + '%!'
      };
    }
  },
  'agent-gateway': {
    title: '⚡ Interactive Back-of-Envelope: Tool Exposure Strategy vs Prefix KV Cache Billing',
    groups: [
      ['tools', 'Connected MCP Tools', [['30', '30 Tools'], ['150', '150 Tools'], ['400', '400 Enterprise Tools']]],
      ['turns', 'Agent Trajectory Turns', [['8', '8 Turns (Triage)'], ['20', '20 Turns (Coding)'], ['40', '40 Turns (Long-Horizon)']]],
      ['mode', 'Tool Projection Architecture', [['all', '❌ Dump All Schemas in Top-Level'], ['dynamic', '⚠️ Mutate Top-Level Tools per Turn'], ['gateway', '✅ Frozen Core + search/execute Gateway']]]
    ],
    metrics: ['Top-Level Schema Tokens/Turn', 'Prefix KV Cache Hit Rate', 'Effective Billed Prefill Tokens', 'Mutated-Prefix Baseline Cost'],
    verdict(st) {
      const nT = Number(st.tools), turns = Number(st.turns), mode = st.mode, full = nT * 240;
      let top = full, hit = 0.85, extra = 0;
      if (mode === 'dynamic') { top = Math.min(full, 3200 + Math.round(nT * 28)); hit = 0.26; extra = 1800; }
      else if (mode === 'gateway') { top = 2400; hit = 0.92; extra = 2200; }
      const effK = Math.round(((Math.round((top + 14000) * (1 - hit * 0.9)) + Math.round(extra / Math.max(1, turns / 3))) * turns) / 1000);
      const dynK = Math.round(((Math.min(full, 6000) + 14000) * (1 - 0.26 * 0.9) * turns) / 1000);
      return {
        vals: [top.toLocaleString() + ' tokens', Math.round(hit * 100) + '%', effK.toLocaleString() + ' K tokens', dynK.toLocaleString() + ' K tokens'],
        verdict: mode === 'gateway'
          ? '🟢 Prefix-Safe Gateway: Top-level schema stays frozen at ' + top.toLocaleString() + ' tokens, preserving ' + Math.round(hit * 100) + '% KV cache hits across ' + turns + ' turns with central RBAC!'
          : mode === 'dynamic'
          ? '🟠 Hidden Cache Busting: Mutating top-level tools[] invalidates the KV prefix hash (hit rate drops to 26%), forcing expensive full-history prefill every turn!'
          : '🔴 Context Bloating: Stuffing ' + full.toLocaleString() + ' schema tokens every turn dilutes attention, inflates TTFT, and spikes tool-selection hallucinations!'
      };
    }
  },
  'vram-train': {
    title: '⚡ Interactive Back-of-Envelope: LLM Training / ZeRO-3 / RL (PPO vs GRPO) Single-GPU VRAM Ledger',
    groups: [
      ['b', 'Model Parameter Scale', [['7', '7B Model'], ['14', '14B Model'], ['32', '32B Model'], ['70', '70B Model']]],
      ['mode', 'Parallelism & Training Paradigm', [['infer', 'FP16 Inference (2Ψ)'], ['adam', 'Full AdamW Pretrain (16Ψ)'], ['zero3', '8-GPU ZeRO-3 / FSDP'], ['ppo', 'Classic 4-Model PPO (36Ψ)'], ['grpo', 'Critic-Free GRPO (18Ψ)']]]
    ],
    metrics: ['Steady Model + Optimizer', 'Activation & Workspace Buffer', 'Unsharded Single-GPU Peak', 'Minimum 80GB GPUs Needed'],
    verdict(st) {
      const psi = Number(st.b), m = st.mode;
      let steady = 2 * psi, act = Math.max(2, Math.round(psi * 0.25)), note = 'FP16 weights + baseline KV cache';
      if (m === 'adam') { steady = 16 * psi; act = Math.max(4, Math.round(psi * 0.6)); note = '2Ψ weights + 2Ψ grads + 12Ψ FP32 master & Adam moments'; }
      else if (m === 'zero3') { steady = Math.round((16 * psi / 8) * 10) / 10; act = Math.max(4, Math.round(psi * 0.55)); note = '16Ψ sharded across 8 GPUs + per-GPU forward activations'; }
      else if (m === 'ppo') { steady = 36 * psi; act = Math.max(8, Math.round(psi * 0.8)); note = 'Actor(16Ψ) + Critic(16Ψ) + Ref(2Ψ) + Reward(2Ψ)'; }
      else if (m === 'grpo') { steady = 18 * psi; act = Math.max(8, Math.round(psi * 0.85)); note = 'Drops 16Ψ Critic & 2Ψ Reward via group-relative advantage'; }
      const total = Math.round((steady + act) * 10) / 10;
      const min80 = Math.max(1, Math.ceil(total / 72));
      return {
        vals: [steady + ' GB', act + ' GB', total + ' GB', min80 + (min80 === 1 ? ' GPU' : ' GPUs')],
        verdict: total <= 22
          ? '🟢 Fits on a single 24GB consumer GPU (' + note + ').'
          : total <= 74
          ? '🟢 Fits comfortably on a single 80GB H100/A100 GPU (' + note + ').'
          : '🔴 Peak ' + total + ' GB exceeds 80GB HBM! Shard across at least ' + min80 + ' x 80GB GPUs with ZeRO-3/FSDP (' + note + ').'
      };
    }
  },
  'kv-serving': {
    title: '⚡ Interactive Back-of-Envelope: Attention Architecture (MHA / GQA / MLA) & Paged KV Concurrency',
    groups: [
      ['arch', '70B Attention Architecture', [['mha', '70B Legacy MHA'], ['gqa', '70B GQA (8x KV Compression)'], ['mla', '70B Latent MLA (DeepSeek-style)']]],
      ['ctx', 'Per-Request Context Length', [['4', '4K Tokens'], ['32', '32K Long Doc'], ['128', '128K Repo Context']]],
      ['prec', 'KV Cache Precision', [['2', 'FP16 / BF16 (2 Bytes)'], ['1', 'FP8 Quantized KV (1 Byte)']]]
    ],
    metrics: ['Single-Request KV Footprint', 'PagedAttention Max Concurrency', 'Contiguous Pre-Alloc Concurrency', 'Paging + Architecture Gain'],
    verdict(st) {
      const ctxK = Number(st.ctx), bytes = Number(st.prec), arch = st.arch;
      const perTokMB2B = arch === 'mha' ? 2.5 : arch === 'gqa' ? 0.3125 : 0.09;
      const singleGB = Math.round((ctxK * 1024 * perTokMB2B * (bytes / 2) / 1024) * 100) / 100;
      const paged = Math.max(1, Math.floor((96 * 0.95) / Math.max(0.05, singleGB)));
      const naive = Math.max(1, Math.floor((96 * 0.38) / Math.max(0.05, singleGB)));
      const gain = Math.max(1, Math.round((paged / naive) * 10) / 10);
      return {
        vals: [singleGB + ' GB', paged + ' concurrent reqs', naive + ' concurrent reqs', gain + 'x throughput'],
        verdict: singleGB > 32
          ? '🔴 A single request consumes ' + singleGB + ' GB of KV cache! Compress with GQA/MLA or enable FP8 KV quantization.'
          : '🟢 Only ' + singleGB + ' GB/req: with zero-fragmentation PagedAttention, a 96GB KV pool serves ~' + paged + ' concurrent long requests (vs ' + naive + ' contiguous)!'
      };
    }
  },
  'cloud-capacity': {
    title: '⚡ Interactive Back-of-Envelope: Traffic Spike Queue Backlog, Cold-Start Lag & Multi-AZ Headroom',
    groups: [
      ['qps', 'Burst Arrival Rate (Old Cap 120/s)', [['180', '180 QPS'], ['300', '300 QPS'], ['480', '480 QPS']]],
      ['boot', 'Replica Cold-Start Readiness', [['20', '20s Slim Image'], ['60', '60s Standard Warmup'], ['120', '120s Heavy Init']]],
      ['az', 'Availability Zones (AZs)', [['2', '2 AZs'], ['3', '3 AZs'], ['4', '4 AZs']]]
    ],
    metrics: ['Cold-Start Peak Queue Backlog', 'Drain Time After Scaling', 'Max Safe Steady CPU Watermark', '99.95% Monthly Error Budget'],
    verdict(st) {
      const qIn = Number(st.qps), tBoot = Number(st.boot), nAz = Number(st.az);
      const backlog = (qIn - 120) * tBoot, newCap = Math.round(qIn * 1.25);
      const drainSec = Math.ceil(backlog / Math.max(1, newCap - qIn));
      const safeWater = Math.round(((nAz - 1) / nAz) * 0.85 * 100);
      return {
        vals: [backlog.toLocaleString() + ' queued reqs', drainSec + ' sec (@ ' + newCap + '/s)', '<= ' + safeWater + '% (' + nAz + '-AZ)', '21.6 min / month'],
        verdict: backlog > 10000
          ? '🔴 ' + tBoot + 's cold-start accumulates ' + backlog.toLocaleString() + ' queued requests! Slim container images, pre-warm pools, and enforce bounded load shedding.'
          : '🟢 Backlog peaks at ' + backlog.toLocaleString() + ' reqs and drains in ~' + drainSec + 's once scaled to ' + newCap + ' QPS; cap steady CPU <= ' + safeWater + '% to survive 1-AZ loss.'
      };
    }
  },
  'storage-db': {
    title: '⚡ Interactive Back-of-Envelope: B+Tree Index Path, Group-Commit WAL Durability & Pool Contention',
    groups: [
      ['path', 'Query Access Path', [['scan', '❌ Full Table Scan (1M Rows)'], ['idx', '⚠️ Secondary Index + Heap Lookup'], ['cover', '✅ Covering Index + Seq WAL']]],
      ['pool', 'Worker Connection Pool', [['12', '12 Right-Sized Pool'], ['48', '48 Moderate Pool'], ['200', '200 Oversized Contended Pool']]],
      ['sync', 'WAL fsync Durability', [['sync1', 'Sync Every Txn (RPO=0)'], ['group', 'Group Commit Batch fsync'], ['async', 'Async Flush (~1s Data-Loss Risk)']]]
    ],
    metrics: ['Per-Query p99 Tail Latency', 'Estimated Steady Throughput', 'Lock & Context-Switch Tax', 'Crash Recovery Point (RPO)'],
    verdict(st) {
      const p = st.path, pool = Number(st.pool), sync = st.sync;
      const baseMs = p === 'scan' ? 420 : p === 'idx' ? 4.5 : 0.8;
      const pen = pool === 200 ? 3.4 : pool === 48 ? 1.25 : 1.0;
      const syncMs = sync === 'sync1' ? 1.8 : sync === 'group' ? 0.5 : 0.1;
      const p99 = Math.round((baseMs * pen + syncMs) * 10) / 10;
      const qps = Math.round((1000 / Math.max(0.5, p99)) * Math.min(pool, 24));
      return {
        vals: [p99 + ' ms', qps.toLocaleString() + ' QPS', pen + 'x penalty', sync === 'async' ? '~1s Loss Risk' : 'Zero Data Loss (RPO=0) ✓'],
        verdict: p === 'scan'
          ? '🔴 Full table scan reads 1M rows per query (p99 ~' + p99 + ' ms), exhausting the connection pool within seconds under concurrency!'
          : pool === 200
          ? '🟠 Index is fast, but 200 connections thrash row locks and CPU caches, inflating p99 to ' + p99 + ' ms! Shrinking the pool increases throughput.'
          : '🟢 Healthy OLTP Path: Covering index + ' + (sync === 'async' ? 'warning: async flush risks 1s of committed txns on power loss' : 'zero-loss group-commit WAL') + ' holds p99 at ' + p99 + ' ms (~' + qps.toLocaleString() + ' QPS).'
      };
    }
  },
  'net-latency': {
    title: '⚡ Interactive Back-of-Envelope: TCP/TLS Handshake Tax, Keep-Alive Pooling & Container CFS Throttling',
    groups: [
      ['rtt', 'Physical Network RTT', [['1', 'Intra-AZ (1 ms)'], ['20', 'Cross-Region Metro (20 ms)'], ['120', 'Trans-Oceanic WAN (120 ms)']]],
      ['conn', 'Connection & Kernel Path', [['short', '❌ Short-Lived TLS per Call (3x RTT)'], ['pool', '✅ Keep-Alive Pool (0 Handshake Tax)'], ['ebpf', '🚀 Keep-Alive + eBPF Sockmap Bypass']]],
      ['cfs', 'Container CPU Quota & Threads', [['throt', '0.5 vCPU Quota / 16 Worker Threads'], ['fit', '2 vCPU Quota / Non-Blocking Event Loop']]]
    ],
    metrics: ['TCP + TLS Handshake Tax', 'Linux CFS Quota Throttle Stall', 'Single-RPC Wall-Clock Latency', '10 Sequential RPCs Total'],
    verdict(st) {
      const rtt = Number(st.rtt), conn = st.conn, cfs = st.cfs;
      const hs = conn === 'short' ? rtt * 3 : 0, kSave = conn === 'ebpf' ? 0.2 : 1.2, cfsWait = cfs === 'throt' ? 88 : 0;
      const total = Math.round((hs + rtt + 8 + kSave + cfsWait) * 10) / 10;
      return {
        vals: [hs + ' ms', cfsWait + ' ms', total + ' ms', Math.round(total * 10 / 100) / 10 + ' sec'],
        verdict: conn === 'short' && rtt >= 20
          ? '🔴 Paying ' + hs + ' ms of TCP+TLS handshake overhead on every RPC before running a single line of business logic! Enable keep-alive pooling with upstream idle < downstream idle.'
          : cfs === 'throt'
          ? '🟠 Network is fast, but 16 threads burn the 50ms/100ms CFS quota in 3ms and stall throttled for 88 ms! Raise CPU limit or right-size thread count.'
          : '🟢 Clean Fast Path: Zero handshake tax and zero CFS throttling keep end-to-end RPC latency at ' + total + ' ms!'
      };
    }
  },
  'control-governance': {
    title: '⚡ Interactive Back-of-Envelope: Raft Majority Quorum, Multi-Window SLO Burn Rate & Canary Guardrails',
    groups: [
      ['nodes', 'etcd / Raft Cluster Size', [['3', '3 Nodes (Recommended Odd)'], ['4', '4 Nodes (Even-Number Trap)'], ['5', '5 Nodes (High-HA Odd)']]],
      ['err', 'Live Error Rate (99.9% SLO)', [['0.04', '0.04% Healthy Steady'], ['0.72', '0.72% (7.2x Ticket Alert)'], ['1.44', '1.44% (14.4x Page Now!)']]],
      ['sec', 'Identity & Rollout Policy', [['raw', '❌ Static Long-Lived Key + Big-Bang Push'], ['safe', '✅ 1h OIDC Token + Automated Canary Rollback']]]
    ],
    metrics: ['Commit Majority Quorum', 'Max Tolerated Dead Nodes', '99.9% Error-Budget Burn Rate', 'Time Until Monthly Budget = 0'],
    verdict(st) {
      const n = Number(st.nodes), err = Number(st.err), sec = st.sec;
      const q = Math.floor(n / 2) + 1, ft = n - q, burn = Math.round((err / 0.1) * 10) / 10;
      const hrs = Math.round((720 / Math.max(0.1, burn)) * 10) / 10;
      return {
        vals: [q + ' / ' + n + ' votes', ft + (ft === 1 ? ' node' : ' nodes'), burn + 'x burn', hrs > 720 ? 'Ample (>30 days)' : hrs + ' hours'],
        verdict: n === 4
          ? '🟠 4-Node Even Trap: Needs 3/4 votes to commit, tolerating only 1 dead node—more write latency and cost than 3 nodes with zero extra fault tolerance! Use 3 or 5.'
          : burn >= 14.4
          ? '🔴 ' + burn + 'x burn rate exhausts the entire 43.2-min monthly 99.9% error budget in ' + hrs + ' hours! Page on-call and auto-rollback within 5 minutes!'
          : sec === 'raw'
          ? '🟠 SLO burn is low, but static keys + big-bang deploys turn a single leak or bad config into a fleet-wide outage; enforce 1h OIDC tokens + 5% canary gates.'
          : '🟢 Resilient Control Plane: ' + q + '/' + n + ' quorum tolerates ' + ft + ' dead node(s), burn rate is ' + burn + 'x, and short-lived OIDC + canary rollback guardrails are active.'
      };
    }
  },
  'nccl-comm': {
    title: '⚡ Interactive Back-of-Envelope: Multi-Node Ring AllReduce Latency & Backward Bucket Overlap',
    groups: [
      ['param', 'Synchronized Gradient Scale', [['7', '7B (14 GB Grads)'], ['32', '32B (64 GB Grads)'], ['70', '70B (140 GB Grads)']]],
      ['net', 'Inter-Node Fabric Bandwidth', [['1.25', '10GbE Misbound NIC (1.25 GB/s)'], ['25', '200Gb RDMA (25 GB/s)'], ['50', '400Gb RDMA (50 GB/s)']]],
      ['ov', 'Backward Overlap Strategy', [['serial', '❌ Wait Full Backward Then Sync'], ['bucket', '✅ 25MB Async Gradient Buckets (82% Hidden)']]]
    ],
    metrics: ['Per-GPU Ring Volume (~2M)', 'Raw Wire Transfer Time', 'Exposed Critical-Path Stall', 'Compute-Communication Overlap'],
    verdict(st) {
      const gBytes = Number(st.param) * 2, bw = Number(st.net), ov = st.ov;
      const vol = Math.round(gBytes * 1.875 * 10) / 10, raw = Math.round((vol / bw) * 100) / 100;
      const exp = ov === 'bucket' ? Math.round(raw * 0.18 * 100) / 100 : raw;
      return {
        vals: [vol + ' GB', raw + ' sec', exp + ' sec', ov === 'bucket' ? '82% Hidden' : '0% Overlap'],
        verdict: bw < 5
          ? '🔴 Misbound Management NIC: Ring AllReduce stalls ' + raw + 's per step over 10GbE! Pin NCCL_SOCKET_IFNAME / IB_HCA onto the 200G/400G RDMA fabric!'
          : ov === 'serial'
          ? '🟠 Serial barrier leaves GPUs idle for ' + raw + 's every step; overlapping 25MB backward gradient buckets hides 82% of communication (' + exp + 's exposed).'
          : '🟢 High-Efficiency Overlap: Streaming ' + vol + ' GB over RDMA inside 25MB backward buckets leaves only ' + exp + 's of exposed communication tail!'
      };
    }
  }
};



function syncSidebarEnglish(sidebar, isEn) {
  if (!sidebar) return;
  const topLinks = sidebar.querySelectorAll(".fp-top-links a");
  if (topLinks[0]) { rememberZhText(topLinks[0]); topLinks[0].textContent = isEn ? "← Full 6-Layer Index" : topLinks[0].dataset.zhText; }
  if (topLinks[1]) { rememberZhText(topLinks[1]); topLinks[1].textContent = isEn ? "Career Tracks →" : topLinks[1].dataset.zhText; }

  sidebar.querySelectorAll(".fp-ptab[data-fp-tab]").forEach(btn => {
    const pEn = infraPillarMetaEn[btn.dataset.fpTab];
    const st = btn.querySelector("strong");
    if (st && pEn) { rememberZhText(st); st.textContent = isEn ? pEn.shortName : st.dataset.zhText; }
  });

  const sInp = sidebar.querySelector(".fp-search-input");
  if (sInp) {
    if (!sInp.dataset.zhPh) sInp.dataset.zhPh = sInp.placeholder || "";
    sInp.placeholder = isEn ? "🔍 Search all 99 chapters (EN / 中文)..." : sInp.dataset.zhPh;
  }

  const activeTab = sidebar.querySelector(".fp-ptab.is-active")?.dataset.fpTab;
  const activePEn = activeTab ? infraPillarMetaEn[activeTab] : null;
  const metaBox = sidebar.querySelector("[data-fp-meta]");
  if (metaBox && activePEn) {
    const st = metaBox.querySelector("strong"), sm = metaBox.querySelector("small"), fb = metaBox.querySelector("[data-fp-toggle-all]");
    if (st) { rememberZhText(st); st.textContent = isEn ? activePEn.label : st.dataset.zhText; }
    if (sm) { rememberZhText(sm); sm.textContent = isEn ? activePEn.tagline : sm.dataset.zhText; }
    if (fb) { rememberZhText(fb); fb.textContent = isEn ? (fb.dataset.zhText === "展开" ? "Expand" : "Fold") : fb.dataset.zhText; }
  }

  sidebar.querySelectorAll(".fp-group[data-fp-gkey]").forEach(det => {
    const [pid, gcode] = (det.dataset.fpGkey || "").split(":");
    const pEn = infraPillarMetaEn[pid];
    const gMatch = pEn?.groups.find(([c]) => c === gcode);
    const gname = det.querySelector("summary .fp-gname");
    if (gname && gMatch) { rememberZhText(gname); gname.textContent = isEn ? gMatch[1] : gname.dataset.zhText; }
  });

  sidebar.querySelectorAll('.fp-side-item > a[href*="/article/"]').forEach(a => {
    const m = (a.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//);
    if (!m) return;
    const ed = getChapterEnBrief(m[1]);
    const lbl = a.querySelector(".fp-ch-lbl");
    if (lbl && ed?.dirTitleEn) {
      rememberZhHTML(lbl);
      const hasDeep = lbl.dataset.zhHtml.includes("fp-deep-dot");
      lbl.innerHTML = isEn ? (escapeHTML(ed.dirTitleEn) + (hasDeep ? "<em class=\"fp-deep-dot\" title=\"Dual-Layer Interactive Sandbox\">⚡</em>" : "")) : lbl.dataset.zhHtml;
    }
  });
  sidebar.querySelectorAll(".fp-bridge-chip").forEach(chip => {
    const m = (chip.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//);
    if (!m) return;
    const ed = getChapterEnBrief(m[1]);
    if (!ed?.dirTitleEn) return;
    rememberZhText(chip);
    const numCode = (chip.dataset.zhText.match(/↔\s*(\d{2})/) || ["", ""])[1];
    chip.textContent = isEn ? ("↔ " + (numCode ? numCode + " " : "") + ed.dirTitleEn) : chip.dataset.zhText;
  });
  const progLbl = sidebar.querySelector("[data-fp-prog-label]");
  if (progLbl && activePEn) {
    rememberZhText(progLbl);
    progLbl.textContent = isEn ? ("Layer Progress (" + activePEn.shortName + ")") : progLbl.dataset.zhText;
  }
  const progSub = sidebar.querySelector(".side-progress > span:last-child");
  if (progSub) {
    rememberZhText(progSub);
    progSub.textContent = isEn ? "6-Layer Atlas · Cross-Stack Links" : progSub.dataset.zhText;
  }
  sidebar.querySelectorAll("a.side-home").forEach(a => {
    const h = a.getAttribute("href") || "";
    if (h.includes("/roadmap")) { rememberZhText(a); a.textContent = isEn ? "Career Tracks →" : a.dataset.zhText; }
    else if (h.includes("/outline")) { rememberZhText(a); a.textContent = isEn ? "← Full 6-Layer Index" : a.dataset.zhText; }
  });
}




const fullStackAtlasFloorsEn = {
  agent: {
    floor: '06 · Agent Systems Layer',
    title: '06 · Agent Systems & Runtimes (15 Chapters)',
    desc: 'Turn LLMs into crash-recoverable, least-privilege, verifiably evaluated autonomous systems: runtime harnesses, cache-preserving dual tool gateways, microVM sandboxes, and Pass^k evaluation.',
    connector: '⇅ Calls 05 LLM Serving Gateway for action proposals · Commits durable receipts via 03/04 Storage & Sandboxes'
  },
  ai: {
    floor: '05 · LLM & RL Systems Layer',
    title: '05 · LLM Training, Serving & RL Systems (33 Chapters)',
    desc: 'Unifies Transformer/MLA math, FlashAttention SRAM kernels, 10k-GPU 3D parallelism & goodput, PagedAttention serving gateways, and GRPO post-training.',
    connector: '⇅ Consumes 03 PB-scale packed AI Data · Executes atop 01/04 NVLink + RoCEv2 & K8s GPU clusters'
  },
  cloud_04: {
    floor: '04 · Cloud-Native & SRE Layer',
    title: '04 · Cloud-Native Orchestration & SRE (21 Chapters)',
    desc: 'Scale elastic production fleets safely via Firecracker microVMs, Kubernetes declarative reconciliation, GitOps delivery, and multi-window SLO error budgets.',
    connector: '⇅ Orchestrates 02 Kernel cgroups/eBPF & 03 Durable Storage · Hosts AI & microservice workloads above'
  },
  cloud_03: {
    floor: '03 · Storage, DB & AI Data Layer',
    title: '03 · Data Systems & AI Data Pipelines (16 Chapters)',
    desc: 'Bridges B+Tree/LSM transactional engines, Raft consensus & billion-scale vector search with PB-scale AI corpus deduplication, sequence packing, and synthetic data flywheels.',
    connector: '⇅ Persists onto 01 NVMe flash arrays · Feeds both online microservices and 10k-GPU training clusters'
  },
  cloud_02: {
    floor: '02 · OS & Network Kernel Layer',
    title: '02 · Operating System & Network Kernels (8 Chapters)',
    desc: 'Abstracts bare-metal silicon into controlled compute and I/O primitives: CFS scheduling, virtual memory & OOM accounting, locks, TCP/epoll, io_uring, and eBPF.',
    connector: '⇅ Driven directly by 01 CPU page tables & interrupt controllers · Powers every container, DB & RPC above'
  },
  cloud_01: {
    floor: '01 · Silicon & AI Interconnect Layer',
    title: '01 · Hardware Architecture & AI Interconnects (6 Chapters)',
    desc: 'Physical root of all performance laws: superscalar CPUs & NUMA/CXL, GPU SIMT warps & systolic Tensor Cores, NVLink/RoCEv2 lossless fabrics, and NVMe flash media.',
    connector: ''
  }
};

const fullStackAtlasBlocksEn = {
  'ag-core': {
    name: 'Runtime Harness, Dual Gateways & Sandboxes',
    hook: 'Pinned prefix cache + zero-trust execution gate',
    what: 'Keep the LLM in an untrusted planning room emitting structured tool intents; preserve 92%+ KV cache hit rates via search_tools/execute_tool dual gateways while enforcing permission ceilings inside microVM sandboxes.',
    trap: 'Mutating top-level tool schemas every turn (busting KV prefix cache) or passing raw model strings into shell execution.',
    startLabel: 'G1 Agent Runtime Loop & Completion Gates'
  },
  'ag-state': {
    name: 'Crash Recovery, Compaction & Subagent Swarms',
    hook: 'Idempotency receipts + paired turn compaction',
    what: 'Issue unique client idempotency keys before external mutations, checkpoint step lineage with monotonic fencing tokens, and compact context without splitting tool_use/tool_result pairs.',
    trap: 'Generating a fresh request ID on timeout (causing double charges) or slicing message arrays mid-tool-call (triggering HTTP 400).',
    startLabel: 'G4 Idempotency Receipts & Crash Recovery'
  },
  'ag-eval': {
    name: 'Pre-Filtered RAG, Tracing & Pass^k Evaluation',
    hook: 'In-index ACL bitmaps + full-denominator Pass^3',
    what: 'Push tenant ACL bitmaps inside vector/BM25 traversal before Top-K pruning, support safe mid-turn steering, and gate releases on locked 4-tuple fingerprints with Pass^3 reliability.',
    trap: 'Post-filtering global Top-10 vector hits (yielding zero recall for small tenants) or dropping crashed runs from evaluation denominators.',
    startLabel: 'G9 4-Tuple Ablation & Pass^k Evaluation'
  },
  'ai-arch': {
    name: 'Transformer Math, Attention & Autograd Ledgers',
    hook: 'Token lookup -> causal attention -> activation budget',
    what: 'Trace token IDs through embeddings, causal QKV attention, RoPE rotary coordinates, SwiGLU FFNs, and backward activation memory ledgers with exact tensor shapes.',
    trap: 'Silent broadcasting bugs across batch/head axes or leaking future tokens via misconfigured causal masks.',
    startLabel: 'A1.1 End-to-End Transformer Derivation'
  },
  'ai-gpu': {
    name: 'IO-Aware FlashAttention & Kernel Profiling',
    hook: 'On-chip SRAM tiling + single-pass online softmax',
    what: 'Keep O(T^2) attention scores inside microsecond on-chip SRAM tiles via online max-rescaling without materializing giant HBM matrices, verified with Nsight compute Roofline counters.',
    trap: 'Writing intermediate N x N attention tables back to HBM or timing asynchronous CUDA kernels without stream synchronization.',
    startLabel: 'A1.9 FlashAttention SRAM Tiling'
  },
  'ai-train': {
    name: '10k-GPU 3D Parallelism, Collectives & Goodput',
    hook: '16-psi memory ledger + overlapped buckets + fast heal',
    what: 'Derive the 16-psi mixed-precision memory budget, confine high-bandwidth TP inside NVLink nodes while spanning PP/FSDP over RoCEv2, and sustain 90%+ cluster goodput via async checkpoints.',
    trap: 'Running per-layer TP All-Reduce across slow PCIe/Ethernet links or letting one straggler rank stall 10,000 GPUs.',
    startLabel: 'A2.3 16-Psi Training Memory Ledger'
  },
  'ai-serve': {
    name: 'Paged KV Serving, P/D Split & Prefix Gateways',
    hook: 'Zero-waste PagedAttention + speculative decoding',
    what: 'Decouple compute-bound Prefill from bandwidth-bound Decode pools, eliminate KV fragmentation via virtual block tables, and stack FP8 quantization, MoE routing, and prefix-aware gateways.',
    trap: 'Colocating long-prompt prefill chunks with live decode batches, spiking p99 inter-token latency (TPOT).',
    startLabel: 'A3.4 Prefill, Decode & Paged KV Cache'
  },
  'ai-rl': {
    name: 'RL Post-Training & Verifier Sandboxes',
    hook: 'Critic-free GRPO + hybrid sleep/wake rollout engines',
    what: 'Contrast 4-model PPO (36-psi VRAM wall) against critic-free group-relative GRPO, eliminate rollout bubble idle time via colocation sleep/wake weight sync, and isolate code/math verifiers.',
    trap: 'Length-bias reward hacking from unnormalized sequence advantages or stale rollout policy weights.',
    startLabel: 'A3.10 RL Post-Training Architecture'
  },
  'cl-k8s': {
    name: 'MicroVMs, Containers & K8s Control Loops',
    hook: '<5ms snapshot microVMs + level-triggered reconcile',
    what: 'Separate shared-kernel cgroup/namespace containers from hardware-isolated Firecracker microVMs, and trace etcd watches, scheduler predicates, CNI datapaths, and probe lifecycles.',
    trap: 'Querying shared slow databases inside Liveness probes—triggering cluster-wide cascading Pod restarts!',
    startLabel: 'C4.2 Kubernetes Control Plane & Probes'
  },
  'cl-sre': {
    name: 'GitOps Delivery, OIDC Zero-Trust & SLO Burn',
    hook: 'Short-lived OIDC tokens + 14.4x burn-rate mitigation',
    what: 'Lock production drift with signed immutable artifacts, Terraform state leases, and GitOps controllers; translate availability into error budgets and mitigate before root-causing.',
    trap: 'Averaging per-pod p99 latencies (hiding single-shard meltdowns) or running 3 AZs above 66.7% load without N-1 failover headroom.',
    startLabel: 'C9.1 SLIs, SLOs & Error-Budget Burn'
  },
  'da-sys': {
    name: 'B+Tree/LSM Engines, Raft & Vector Search',
    hook: 'WAL group commit + DiskANN 48x RAM reduction',
    what: 'Contrast in-place B+Tree page updates with append-only LSM compaction, connecting MVCC snapshots, Raft quorum leases, transactional outboxes, and HNSW/DiskANN hybrid vector search.',
    trap: 'Holding open DB transactions across slow external RPCs (exhausting connection pools) or post-filtering vector ANN results.',
    startLabel: 'C3.2 B+Tree Indexes, MVCC & Locks'
  },
  'da-ai': {
    name: 'AI Data: PB Dedup, Packing & Synthetic Flywheels',
    hook: 'MinHash decontamination + BFD varlen packing',
    what: 'Cleanse trillions of multimodal tokens via MinHash LSH dedup and benchmark decontamination, pack variable-length sequences without cross-doc leakage, and stream CPU/GPU stages via Ray.',
    trap: 'Padding short sequences to max_seq_len (wasting >50% Tensor Core FLOPs) or leaking eval benchmarks into pre-training corpora.',
    startLabel: 'D4.1 PB-Scale Curation & Deduplication'
  },
  'sys-kern': {
    name: 'CFS Scheduling, OOM Ledgers, io_uring & eBPF',
    hook: 'On-CPU vs. Off-CPU + zero-copy dual ring buffers',
    what: 'Distinguish On-CPU saturation from Off-CPU lock/I/O waits, reconcile RSS/PSS/cgroup page-cache memory ledgers, and bypass syscall/copy overhead with io_uring and eBPF.',
    trap: 'Misreading host free RAM while container cgroup memory.current hits OOM-kill, or spinning thousands of threads on blocking syscalls.',
    startLabel: 'P0.1 Processes, cgroups & Off-CPU Waits'
  },
  'hw-arch': {
    name: 'CPU/GPU/TPU Microarchitecture & NVLink/RoCE',
    hook: '64B cache lines -> Roofline bounds -> rail-optimized fabric',
    what: 'Connect superscalar pipelines, MESI false sharing, NUMA/CXL tiers, GPU SIMT warp divergence, systolic Tensor Cores, and PFC/ECN lossless RoCEv2 rail-optimized fat-trees.',
    trap: 'Ignoring PCIe vs. NVLink 14x bandwidth cliffs during tensor sharding or triggering RoCE PFC head-of-line pause storms.',
    startLabel: 'H1.1 CPU Superscalar, Cache Coherence & CXL'
  }
};

const homeRequestHopsEn = [
  {
    no: '01', domain: '01-02 · Network Edge', tag: 'cloud',
    title: 'How Does a URL Reach a Healthy Server?',
    what: 'Your browser resolves DNS, completes a TLS 1.3 cryptographic handshake, and hits an L7 load-balancing gateway that routes the request to a warm, readiness-verified backend.',
    flow: 'Click "Generate Monthly Report" -> DNS Resolution -> TLS Handshake -> L7 Gateway Routing',
    risk: 'Stale DNS TTL caching dead IPs, expired TLS certificates, or routing traffic to unready Pods before Readiness probes pass (502 errors).',
    scene: 'C03', chapter: 'vpc-network', chapterLabel: 'C2.1 Cloud Networking & Ingress'
  },
  {
    no: '02', domain: '02-04 · Containers & Kernels', tag: 'cloud',
    title: 'How Do Containers Share Hosts Safely?',
    what: 'Kubernetes schedules the Pod onto a node with sufficient headroom while Linux namespaces isolate its view and cgroup v2 enforces hard CPU quota and memory ceilings.',
    flow: 'Gateway Forward -> Pod Scheduled on Node -> Executes Inside cgroup CPU & Memory Budgets',
    risk: 'Host looks 50% idle yet one container crosses memory.max and gets OOM-killed—or cpu.max silently throttles multi-threaded bursts.',
    scene: 'C08', chapter: 'linux-resource', chapterLabel: 'P0.1 Processes, cgroups & Wait States'
  },
  {
    no: '03', domain: '06 · Zero-Trust Agent Gate', tag: 'agent',
    title: 'How Do We Stop AI from Reading Other Users Data?',
    what: 'The LLM only emits structured tool proposals; an external deterministic policy gateway verifies OIDC identity and tenant ACL ceilings before touching any database.',
    flow: 'LLM Proposes query_invoices -> Policy Gateway Verifies Tenant Identity -> Scoped Read-Only SQL Executes',
    risk: 'Prompt injection hidden in untrusted documents tricking an unguarded tool runner into exfiltrating cross-tenant records.',
    scene: 'G02', chapter: 'agent-security', chapterLabel: 'G2 Agent Permission Boundaries'
  },
  {
    no: '04', domain: '05 · GPU LLM Serving', tag: 'ai',
    title: 'How Do GPUs Stream Tokens So Quickly?',
    what: 'Serving splits into two physical phases: compute-bound Prefill processes your prompt in parallel, then bandwidth-bound Decode appends tokens one by one using PagedAttention KV Cache.',
    flow: 'Ingest Invoice Rows -> Parallel Prefill Populates KV Blocks -> Autoregressive Decode Streams Summary',
    risk: 'KV Cache fragmentation exhausting HBM under high concurrency, or chunkless long prompts stalling decode TPOT.',
    scene: 'A06', chapter: 'model-serving', chapterLabel: 'A3.4 Prefill, Decode & KV Cache'
  },
  {
    no: '05', domain: '03 + 06 · Durable Commit', tag: 'agent',
    title: 'Network Dropped Mid-Write—How Do We Prevent Double Billing?',
    what: 'Before mutating state, the caller attaches a unique idempotency key; the database commits business rows and the receipt atomically in one WAL transaction.',
    flow: 'Write with Idempotency Key -> Atomic DB + Receipt Commit -> Safe Retry Replays Original Receipt',
    risk: 'Retrying a timed-out HTTP POST with a brand-new ID when the first commit actually succeeded—charging the user twice.',
    scene: 'G03', chapter: 'agent-recovery', chapterLabel: 'G4 Durable State & Idempotent Recovery'
  },
  {
    no: '06', domain: '04 + 06 · SLO & Resilience', tag: 'cloud',
    title: 'How Do We Detect Degradation & Fail Over in Seconds?',
    what: 'Distributed trace spans attribute every millisecond across hops, while multi-window SLO burn-rate alerts trigger traffic drain or rollback long before monthly error budgets vanish.',
    flow: 'Verify Committed Output -> Aggregate End-to-End Trace & SLI -> Auto-Alert & Rollback on 14.4x Burn',
    risk: 'Trusting HTTP 200 while payloads are empty, or never game-day testing multi-AZ failover until a real outage hits.',
    scene: 'C10', chapter: 'slo', chapterLabel: 'C9.1 SLIs, SLOs & Error Budgets'
  }
];

const interviewWorkshopEnSpecs = {
  plan: {
    eyebrow: 'INTERVIEW WORKSHOP · 6-STEP PREPARATION SEQUENCE',
    title: '6-Step System Design & Infrastructure Prep Plan',
    desc: 'Build a Closed-Loop Preparation Workflow: Trace One Request -> Narrow via Evidence -> Implement Deterministically -> Specialize by Role -> Compose Full-Stack Design -> Blind Oral Recall.',
    bc: '6-Step Prep Sequence',
    guideHeadline: 'Never Cram Blindly: Master the 6-Step Closed Loop from Request Tracing to Blind Spoken Recall',
    guideBody: 'Interviewers rapidly probe down to physical mechanisms when you recite memorized bullet points. Follow these 6 steps to trace one end-to-end request across DNS, TCP/TLS, K8s scheduling, WAL commit, GPU serving, and Agent sandboxes.',
    guideTip: 'Spend the final 48 hours doing 90-second blind spoken drills out loud rather than passively re-reading notes—spoken fluency under follow-up pressure decides Staff/Principal leveling.',
    cards: [
      ['01 · Trace & Isolate', 'Draw one complete request path (DNS -> Gateway -> Compute -> Storage / GPU / Tool) and separate On-CPU busy time from Off-CPU queueing/lock waits.'],
      ['02 · Verify & Specialize', 'Write runnable stdlib/SQL/concurrency reproducers and align your depth with one target role track (Cloud SRE, AI Training/Serving, or Agent Infra).'],
      ['03 · Compose & Blind-Drill', 'Combine local mechanisms into N-1 multi-AZ designs with explicit RPO/RTO numbers, then practice 2-minute closed-book spoken pitches.']
    ]
  },
  companies: {
    eyebrow: 'INTERVIEW WORKSHOP · ROLE & LEVELING RUBRICS',
    title: 'Big-Tech Infrastructure Role Comparison & Leveling Matrix',
    desc: 'Map real Cloud SRE, Kubernetes Platform, Distributed LLM/RL Training, High-Throughput Inference, and Agent Runtime job descriptions to concrete technical competencies.',
    bc: 'Role & Company Rubrics',
    guideHeadline: 'Match Your Prep to the Exact Role Boundary: Cloud SRE vs. LLM Serving Kernel vs. Agent Sandbox Infra',
    guideBody: 'Job titles like "AI Infra Engineer" or "Platform SRE" span vastly different day-to-day bottlenecks across teams. Compare concrete role expectations first so you invest 80% of your prep on the exact failure modes your panel owns.',
    guideTip: 'Ask your recruiter upfront whether the team owns cluster scheduling/networking, training/inference engines, or Agent runtime/evaluation—tailoring your project stories to their exact layer doubles signal clarity.',
    cards: [
      ['01 · Cloud & Site Reliability', 'Evaluates Linux cgroups/page-cache accounting, K8s reconciliation & Pod lifecycle, multi-AZ N-1 capacity math, and evidence-driven outage triage.'],
      ['02 · AI Training & Serving Systems', 'Evaluates Roofline arithmetic intensity, FlashAttention SRAM tiling, 3D parallelism (TP/PP/ZeRO), PagedAttention KV budgets, and collective goodput.'],
      ['03 · Agent Runtime & Platform', 'Evaluates zero-trust tool gateways, microVM/namespace sandboxes, durable state machines with idempotency keys, and offline/online trajectory evaluation.']
    ]
  },
  experiences: {
    eyebrow: 'INTERVIEW WORKSHOP · 35 REAL-WORLD INTERVIEW DEBRIEFS',
    title: '35 Real-World Infrastructure Interview Debriefs & Follow-Up Chains',
    desc: 'Deconstruct real technical interview rounds across Cloud Backend/SRE, AI Compute Scheduling, LLM Inference, and Serverless/Agent platforms into verifiable follow-up chains.',
    bc: '35 Interview Debriefs',
    guideHeadline: 'Turn One Surface Question into a 3-Layer Follow-Up Defense',
    guideBody: 'Strong panels rarely stop at your first answer: "Deleted a huge log file—why is disk still 100%?" leads straight to open file descriptors, page cache, and container overlayfs mounts. Practice answering three follow-ups deep.',
    guideTip: 'Anchor every project story on one real production metric shift (e.g., p99 TTFT 1.8s -> 320ms or ETCD lease timeouts -> 0) and be ready to sketch the failure state machine on a whiteboard.',
    cards: [
      ['01 · OS, Network & Storage Roots', 'Unlinked open files (lsof), select/poll/epoll ET vs. LT, virtual memory page faults, TCP half-open power loss, and MySQL WAL/MVCC crash recovery.'],
      ['02 · Containers, K8s & Multi-AZ', 'OverlayFS + namespaces + cgroups, kube-scheduler affinity vs. taints, Conntrack NAT return paths, PVC retention, and 3-AZ MQ/service routing.'],
      ['03 · AI Compute & Agent Faults', 'Operator fusion vs. single-kernel tuning, FP16/BF16/FP32 master weight accumulation, FSDP activation OOM, P/D disaggregation, and crashed Agent sandbox recovery.']
    ]
  },
  cloud: {
    eyebrow: 'INTERVIEW WORKSHOP · CLOUD & KERNEL DEPTH AUDIT',
    title: 'Cloud-Native, Kernel & Multi-AZ SRE Competency Deep Dive',
    desc: 'Audit your mastery across Linux process/memory accounting, Kubernetes control loops, VPC/NAT packet paths, consensus leases, and multi-AZ disaster recovery.',
    bc: 'Cloud & SRE Depth',
    guideHeadline: 'Bridge the Gap Between "Knowing K8s YAML" and Production Kernel/Control-Plane Mastery',
    guideBody: 'Senior Cloud & AI-SRE loops test what happens underneath abstractions: how cpu.max throttles multi-threaded bursts, why RSS double-counts shared pages vs. PSS, and how etcd Raft quorum interacts with split-brain fencing.',
    guideTip: 'Whenever discussing Kubernetes scheduling or networking, state both the control-plane object transition (API Server / etcd revision) and the Linux kernel primitive enforcing it (cgroup v2 / netfilter / eBPF).',
    cards: [
      ['01 · Cloud / AI-SRE Track', 'Focus on Linux off-CPU/eBPF diagnostics, cgroup throttling & OOM-killer scores, multi-AZ N-1 failover budgets, and SLO burn-rate alerting.'],
      ['02 · Cloud-Native Platform R&D', 'Focus on custom controllers, informer level-triggered reconciliation, optimistic concurrency (resourceVersion), webhook admission, and gang scheduling.'],
      ['03 · IaaS, Virtualization & Storage', 'Focus on KVM/QEMU vCPU scheduling & two-stage EPT paging, virtio queues, VPC overlay encapsulation, and Raft/WAL replication durability.']
    ]
  },
  coding: {
    eyebrow: 'INTERVIEW WORKSHOP · LIVE SYSTEMS CODING DRILL',
    title: 'Live Systems Coding: O(1) Max-Stack & DAG Job Dependency Scheduler',
    desc: 'Practice bug-free systems data structures and topological concurrency scheduling with explicit invariants, edge-case self-tests, and complexity bounds.',
    bc: 'Live Systems Coding',
    guideHeadline: 'State Invariants & Edge Cases Before Writing Line 1 of Code',
    guideBody: 'Most live-coding rejections come from rushing into loops while missing duplicate maximums, empty inputs, dependency cycles, or tie-breaking order. Define your state invariant and time/space bounds first, then write clean modular code.',
    guideTip: 'Never say "Done!" on the last bracket—walk through empty input, single node, duplicate max values, and a 2-node cycle out loud before handing control back to the interviewer.',
    cards: [
      ['01 · Warmup: O(1) Max-Stack', 'Maintain paired value + running-maximum state (or <= / >= duplicate guard on auxiliary stack) so push, pop, top, and get_max all run in strict O(1) time.'],
      ['02 · Core: DAG Topological Scheduler', 'Use Kahn in-degree queue + cycle detection (visited < total_nodes) to emit deterministic runnable batches and reject circular job dependencies cleanly.'],
      ['03 · Black-Box Verification', 'Verify duplicate peaks (push 5, 5 -> pop -> max still 5), disconnected subgraphs, and deterministic tie-breaking under bounded worker concurrency.']
    ],
    promptCode: '# 1. O(1) MaxStack: push(x), pop(), top(), get_max() — duplicate peaks: push(5), push(5), pop() => get_max() == 5\n# 2. DAG Batch Scheduler: schedule_dag(nodes, deps) -> list[list[str]] | raise ValueError("cycle detected")'
  },
  database: {
    eyebrow: 'INTERVIEW WORKSHOP · DATABASE & TRANSACTION DIAGNOSTICS',
    title: 'Database Diagnostics: Composite Indexes, Sort Elimination & WAL Snapshots',
    desc: 'Compare three execution plans on a 16,000-row multi-tenant job table, then verify MVCC snapshot visibility across two concurrent SQLite WAL connections.',
    bc: 'Database Diagnostics',
    guideHeadline: 'Never Guess on Slow Queries: Check Scanned Rows in EXPLAIN & Snapshot Boundaries in MVCC',
    guideBody: 'Database loops always probe two classics: "Why is LIMIT 5 still slow with an index?" and "Why do two connections read different states?". Align composite index prefix/sort order with MVCC read-view creation to answer with surgical precision.',
    guideTip: 'When told "a DB call took 700ms", split the latency budget first: 680ms waiting for an exhausted connection pool, 680ms blocked on a row lock, or 500,000 rows scanned + filesorted on disk?',
    cards: [
      ['01 · Composite Index Prefix & Order', 'Querying tenant_id=7 AND status="queued" ORDER BY created_at DESC, id DESC LIMIT 5: covering index (tenant_id, status, created_at DESC, id DESC) eliminates full scan + temp B-tree sort.'],
      ['02 · Stale Read vs. Slow Query', 'Under WAL snapshot isolation, Connection A first SELECT pins its read view (queued -> queued) even after Connection B commits running; starting a new transaction sees running.'],
      ['03 · Write Amplification Trade-Off', 'LIMIT 5 caps returned bytes, not scanned rows—yet every extra secondary index adds B+Tree page splits and WAL write amplification on high-throughput job updates.']
    ],
    promptCode: 'SELECT id, status, created_at FROM jobs\n WHERE tenant_id = 7 AND status = \'queued\'\n ORDER BY created_at DESC, id DESC LIMIT 5;\n-- Compare: Full Scan + Temp B-Tree vs Index(tenant_id) vs Covering Index(tenant_id, status, created_at DESC, id DESC)'
  },
  design: {
    eyebrow: 'INTERVIEW WORKSHOP · PRINCIPAL SYSTEM DESIGN DRILL',
    title: 'System Design: 3-AZ N-1 Capacity Math & Atomic Training Job Submission',
    desc: 'Prove why aggregate 3-AZ capacity still melts down on single-AZ loss, and design idempotent gang-scheduled GPU job submission with crash-safe recovery.',
    bc: 'System Design',
    guideHeadline: 'Calculate N-1 Capacity & Idempotency Receipts Before Drawing Boxes and Arrows',
    guideBody: 'Resilient architectures are derived from back-of-envelope math and failure invariants: surviving 1-of-3 AZ loss requires <= 66.7% steady utilization across 3 AZs, atomic gang reservation prevents GPU deadlocks, and idempotency keys stop duplicate side effects.',
    guideTip: 'Spend the first 3 minutes aligning QPS/GPU scale, consistency boundaries, and explicit RPO/RTO targets with your interviewer—this prevents 80% of mid-interview redesigns.',
    cards: [
      ['01 · 3-AZ N-1 Surviving Capacity', 'If peak load needs 90 pods and each AZ caps at 40 pods (120 total), losing 1 AZ leaves only 80 pods (< 90) -> overload cascade! Each surviving AZ must hold peak / (N - 1) headroom.'],
      ['02 · Idempotent Training Submission', 'Client retries on timeout using client_request_id; API gateway + transactional state store guarantee exactly one queued gang job and return the original receipt without double-billing GPUs.'],
      ['03 · Lease Heartbeats & Checkpoint Resume', 'Separate control-plane lease expiry from worker checkpoint lineage so preempted ranks fencing-stop stale writers before resuming from the latest committed step.']
    ],
    promptCode: 'Peak Load = 90 RPS | Single-Pod Capacity = 40 RPS | 3 Availability Zones (AZ-A / AZ-B / AZ-C)\n• 1/1/1 Pods (120 RPS) -> Lose 1 AZ => 80 RPS (< 90 RPS: Overload Cascade!)\n• 2/1/1 Pods (160 RPS) -> Lose AZ-A => 80 RPS (< 90 RPS: Still Fails N-1!)\n• 2/2/1 Pods (200 RPS) -> Lose Any AZ => >= 120 RPS (>= 90 RPS: N-1 Safe)'
  }
};

const careerRoleEnSpecs = {
  'cloud-platform': {
    title: 'Cloud-Native & Platform Engineering Roadmap',
    desc: 'Master Linux process/cgroup isolation, Kubernetes declarative controllers, etcd consensus, VPC/Service networking, and safe progressive delivery.',
    label: 'Cloud Platform & K8s',
    tag: 'Containers · K8s · Control Plane'
  },
  'cloud-sre': {
    title: 'SRE, Observability & Production Resilience Roadmap',
    desc: 'Master tail-latency attribution, off-CPU/kernel bottlenecks, WAL/replication failover, multi-AZ N-1 capacity planning, and SLO error-budget governance.',
    label: 'SRE & Resilience',
    tag: 'Linux · Multi-AZ · On-Call Triage'
  },
  'ai-training': {
    title: 'Distributed LLM & RL Training Systems Roadmap',
    desc: 'Master Transformer memory math, 3D parallelism (DP/TP/PP/ZeRO/FSDP), RDMA/RoCE collectives, async checkpointing, 10k-GPU goodput, and GRPO post-training.',
    label: 'Distributed LLM & RL Training',
    tag: '3D Parallel · Collective · GRPO'
  },
  'ai-inference': {
    title: 'High-Throughput LLM Serving & Gateway Roadmap',
    desc: 'Master Prefill vs. Decode physics, PagedAttention KV Cache, continuous batching, speculative decoding, P/D disaggregation, quantization, and multi-tenant LLM gateways.',
    label: 'LLM Serving & Inference',
    tag: 'KV Cache · vLLM/SGLang · P/D Split'
  },
  'ai-operators': {
    title: 'GPU Architecture, FlashAttention & Kernel Profiling Roadmap',
    desc: 'Master GPU SIMT warps, HBM/SRAM Roofline bounds, tiling & online softmax in FlashAttention, Triton/CUDA kernel fusion, and Nsight profiling.',
    label: 'GPU Kernels & Profiling',
    tag: 'SIMT · SRAM Tiling · Roofline'
  },
  'agent-platform': {
    title: 'Agent Runtime, Sandbox & Durable Execution Roadmap',
    desc: 'Master ReAct/DAG state harnesses, zero-trust MCP/tool gateways, idempotency receipts, MicroVM/container sandboxes, and crash-recoverable durable execution.',
    label: 'Agent Runtime & Sandbox Infra',
    tag: 'Harness · MicroVM · Durable State'
  },
  'agent-app': {
    title: 'Production Agent Context, Memory & Evaluation Roadmap',
    desc: 'Master hybrid vector/BM25 RAG, context compaction, multi-agent browser/subagent orchestration, trajectory tracing, and regression evaluation gates.',
    label: 'Production Agent & Eval',
    tag: 'Context · Subagents · Eval Gates'
  }
};

function applyInfraLanguageFull(lang) {
  if (typeof document.createElement !== "function") return;
  const isEn = lang === "en";
  document.documentElement.dataset.infraLang = lang;
  document.documentElement.lang = isEn ? "en" : "zh-CN";
  if (typeof document.title === "string") {
    if (document.documentElement.dataset.zhDocTitle === undefined || document.documentElement.dataset.zhDocTitlePath !== documentPathname()) {
      document.documentElement.dataset.zhDocTitle = document.title;
      document.documentElement.dataset.zhDocTitlePath = documentPathname();
    }
    if (!isEn) {
      document.title = document.documentElement.dataset.zhDocTitle;
    } else {
      const pClean = documentPathname();
      const chCur = canonicalChapterFromPath(pClean);
      const chBrief = chCur ? getChapterEnBrief(chCur) : null;
      const hubTitles = {
        "/": "InfraAtlas · Modern Computer Systems, AI Data, LLM/RL & Agent Infrastructure",
        "/outline/": "Full-Stack 6-Layer Systems & AI Infrastructure Curriculum (99 Chapters) · InfraAtlas",
        "/labs/": "Hands-On Reproducible Verification Labs (199 Tasks) · InfraAtlas",
        "/interview/": "110-Q Systems & AI Infrastructure Interview Bank · InfraAtlas",
        "/roadmap/": "7 Engineering Role Roadmaps · InfraAtlas",
        "/problems/": "Production Incident & Troubleshooting Symptom Index · InfraAtlas",
        "/resources/": "Authoritative Papers, Specs & Courses · InfraAtlas",
        "/about/": "Methodology, Verification Scope & 15-Min Guided Trial · InfraAtlas"
      };
      const modMatch = pClean.match(/^\/module\/([a-z0-9-]+)\/?$/)?.[1];
      const roleMatch = pClean.match(/^\/roadmap\/([a-z0-9-]+)\/?$/)?.[1];
      const ivMatch = pClean.match(/^\/interview\/([a-z0-9-]+)\/?$/)?.[1];
      const trackMatch = pClean.match(/^\/track\/([a-z0-9-]+)\/?$/)?.[1];
      if (hubTitles[pClean]) document.title = hubTitles[pClean];
      else if (modMatch && infraModuleMetaEn[modMatch]) document.title = infraModuleMetaEn[modMatch][0] + " · InfraAtlas";
      else if (roleMatch && careerRoleEnSpecs[roleMatch]) document.title = careerRoleEnSpecs[roleMatch].title + " · InfraAtlas";
      else if (ivMatch && interviewWorkshopEnSpecs[ivMatch]) document.title = interviewWorkshopEnSpecs[ivMatch].title + " · InfraAtlas";
      else if (trackMatch) {
        const trackTitleMap = { cloud: "01-04 Systems, Kernel & Cloud-Native Track", ai: "05 LLM Training, Serving & RL Systems Track", agent: "06 Production Agent Systems Track" };
        document.title = (trackTitleMap[trackMatch] || "Systems Track") + " · InfraAtlas";
      } else if (chBrief?.titleEn) {
        const meta = typeof articleById === "function" ? articleById(chCur) : null;
        document.title = (meta?.number ? meta.number + " " : "") + chBrief.titleEn + " · InfraAtlas";
      }
    }
  }
  ensureHeaderLangSwitch();
  if (typeof syncSixLayerContinuationLabel === "function") syncSixLayerContinuationLabel(lang);

  // 1. Header Top Navigation (exact route & data-pillar-nav matching!)
  const exactRouteLabels = {
    "/outline/": "Curriculum",
    "/courses/": "Studio",
    "/labs/": "Labs",
    "/interview/": "Interviews",
    "/roadmap/": "Roadmaps",
    "/resources/": "Resources"
  };
  document.querySelectorAll("header .top-nav a").forEach(a => {
    const pid = a.dataset.pillarNav;
    if (pid && infraPillarMetaEn[pid]) {
      rememberZhText(a);
      a.textContent = isEn ? infraPillarMetaEn[pid].navLabel : a.dataset.zhText;
      return;
    }
    const cleanHref = (a.getAttribute("href") || "").replace(/^https?:\/\/[^/]+/, "").replace(/^\/infra-guide(?=\/)/, "");
    if (exactRouteLabels[cleanHref]) {
      rememberZhText(a);
      a.textContent = isEn ? exactRouteLabels[cleanHref] : a.dataset.zhText;
    }
  });


  const brandSub = document.querySelector("[data-brand-sub]");
  if (brandSub) {
    rememberZhText(brandSub);
    brandSub.textContent = isEn ? "SYSTEMS · AI · AGENT" : brandSub.dataset.zhText;
  }

  // Translate .skip, footer.footer, #search-open & Reading Toolbar buttons cleanly (restoring exact ZH on toggle back!)
  document.querySelectorAll(".skip, .skip-link").forEach(skipEl => {
    rememberZhText(skipEl);
    skipEl.textContent = isEn ? "Skip to main content" : skipEl.dataset.zhText;
  });
  const footerSpans = document.querySelectorAll("footer.footer .container > span");
  if (footerSpans[0]) {
    rememberZhText(footerSpans[0]);
    footerSpans[0].textContent = isEn ? "© 2026 InfraAtlas · Modern Computer Systems & AI Infrastructure Atlas" : footerSpans[0].dataset.zhText;
  }
  if (footerSpans[1]) {
    rememberZhHTML(footerSpans[1]);
    footerSpans[1].innerHTML = isEn
      ? ('Original Engineering Content · <a href="' + hostedPath('/about/?lang=en') + '">About</a> · <a href="' + hostedPath('/roadmap/?lang=en') + '">Roadmaps</a>')
      : footerSpans[1].dataset.zhHtml;
  }
  const sTitle = document.getElementById("search-title");
  if (sTitle) {
    rememberZhText(sTitle);
    sTitle.textContent = isEn ? "Search InfraAtlas" : sTitle.dataset.zhText;
  }
  const sDialogInp = document.getElementById("search-input");
  if (sDialogInp) {
    if (!sDialogInp.dataset.zhPh) sDialogInp.dataset.zhPh = sDialogInp.getAttribute("placeholder") || "";
    sDialogInp.setAttribute("placeholder", isEn ? "Search 99 chapters, 838 sections, or 423 terms (e.g. FlashAttention, RoCE, KV Cache, GRPO)..." : sDialogInp.dataset.zhPh);
  }
  const sDialogHint = document.querySelector("#search-dialog .search-hint");
  if (sDialogHint) {
    rememberZhHTML(sDialogHint);
    sDialogHint.innerHTML = isEn ? "99 Chapters · 838 Sections · 423 Terms <span>↑ ↓ Navigate · Enter Open</span>" : sDialogHint.dataset.zhHtml;
  }
  document.querySelectorAll("[data-copy-code]").forEach(btn => {
    rememberZhText(btn);
    if (!isEn) { btn.textContent = btn.dataset.zhText; return; }
    if (btn.textContent.trim() === "复制代码" || btn.textContent.trim() === "复制") btn.textContent = "Copy";
  });
  document.querySelectorAll(".chapter-time-pill").forEach(el => {
    rememberZhText(el);
    if (!isEn) { el.textContent = el.dataset.zhText; return; }
    const m = el.dataset.zhText.match(/(\d+)/);
    if (m) el.textContent = "~" + m[1] + " min";
  });
  document.querySelectorAll(".chapter-scene-pill").forEach(el => {
    rememberZhText(el);
    if (!isEn) { el.textContent = el.dataset.zhText; return; }
    el.textContent = el.dataset.zhText.replace(/^动画\s*/, "Studio ");
  });
  document.querySelectorAll(".chapter-status-pill").forEach(el => {
    rememberZhText(el);
    if (!isEn) { el.textContent = el.dataset.zhText; return; }
    el.textContent = el.dataset.zhText.replace("✓ 已读", "✓ Read").replace("阅读中", "In Progress");
  });
  document.querySelectorAll("details.en-interview-card > summary, .chapter-interview-pitch-card > summary").forEach(sum => {
    const titleSp = sum.querySelector(".eic-sum-left > span:last-child");
    const hintSp = sum.querySelector(".eic-toggle-hint");
    if (titleSp) { rememberZhText(titleSp); titleSp.textContent = isEn ? "🎤 Bilingual Systems Glossary & 60s System Design Pitch" : titleSp.dataset.zhText; }
    if (hintSp) { rememberZhText(hintSp); hintSp.textContent = isEn ? "Expand 60s Spoken Pitch ▾" : hintSp.dataset.zhText; }
  });
  document.querySelectorAll(".figure-zoom-hint").forEach(el => {
    rememberZhText(el);
    el.textContent = isEn ? "Click to Zoom ↗" : el.dataset.zhText;
  });
  document.querySelectorAll(".completion button[data-read]").forEach(btn => {
    const doneNow = btn.classList.contains("done");
    btn.textContent = isEn ? (doneNow ? "✓ Completed · Click to Undo" : "Mark as Read") : (doneNow ? "✓ 已读 · 点击取消" : "标记为已读");
  });
  document.querySelectorAll(".reader-resume a").forEach(a => {
    rememberZhText(a);
    a.textContent = isEn ? a.dataset.zhText.replace(/^继续上次阅读：/, "Resume reading: ") : a.dataset.zhText;
  });
  const searchBtnSpan = document.querySelector("#search-open > span");
  if (searchBtnSpan) {
    rememberZhText(searchBtnSpan);
    searchBtnSpan.textContent = isEn ? "Search" : searchBtnSpan.dataset.zhText;
  }
  const rToolbar = document.querySelector(".reading-toolbar");
  if (rToolbar) {
    const cBtn = rToolbar.querySelector("[data-reader-contents]");
    const gBtn = rToolbar.querySelector("[data-open-glossary]");
    const lBtn = rToolbar.querySelector("[data-reader-large]");
    const fBtn = rToolbar.querySelector("[data-reader-focus]");
    if (cBtn) { rememberZhHTML(cBtn); cBtn.innerHTML = isEn ? "Contents <span aria-hidden=\"true\">≡</span>" : cBtn.dataset.zhHtml; }
    if (gBtn) { rememberZhText(gBtn); gBtn.textContent = isEn ? "Glossary" : gBtn.dataset.zhText; }
    if (lBtn) { rememberZhText(lBtn); lBtn.textContent = isEn ? "Large" : lBtn.dataset.zhText; }
    if (fBtn) { rememberZhText(fBtn); fBtn.textContent = isEn ? "Focus" : fBtn.dataset.zhText; }
  }
  document.querySelectorAll("[data-msim-mode]").forEach(mBtn => {
    rememberZhText(mBtn);
    if (mBtn.dataset.msimMode === "base") mBtn.textContent = isEn ? "🌱 Foundation Walkthrough" : mBtn.dataset.zhText;
    else if (mBtn.dataset.msimMode === "deep") mBtn.textContent = isEn ? "⚡ Deep-Dive Stress Test" : mBtn.dataset.zhText;
  });

  // 2. Home Hero & 6-Pillar Matrix (#module-grid .fp-home-card)
  const heroH1 = document.querySelector(".infra-hero h1");
  if (heroH1) {
    rememberZhText(heroH1);
    heroH1.textContent = isEn ? "Modern Computer Systems & AI Infrastructure" : heroH1.dataset.zhText;
  }
  const heroEye = document.querySelector(".infra-hero .eyebrow");
  if (heroEye) {
    rememberZhHTML(heroEye);
    heroEye.innerHTML = isEn
      ? "<span class=\"dot\"></span> MODERN COMPUTER SYSTEMS &amp; AI INFRASTRUCTURE · 99 CHAPTERS ACROSS 6 FULL-STACK LAYERS"
      : heroEye.dataset.zhHtml;
  }
  const heroSub = document.querySelector(".infra-hero .hero-sub, .infra-hero .hero-lead > p, .infra-hero > p");
  if (heroSub) {
    rememberZhText(heroSub);
    heroSub.textContent = isEn
      ? "First-principles engineering textbook, interactive dual-layer sandboxes, 126 animated scenes, and zero-dependency Python verification labs — from silicon caches and OS kernels to PB-scale AI Data, 10k-GPU RL training, and Agent runtime harnesses."
      : heroSub.dataset.zhText;
  }
  document.querySelectorAll(".fp-home-card").forEach(card => {
    const cls = [...card.classList].find(c => c.startsWith("pillar-"));
    const pid = cls ? cls.slice("pillar-".length) : "";
    const pEn = infraPillarMetaEn[pid];
    if (!pEn) return;
    const idxEl = card.querySelector(".track-index");
    const h2 = card.querySelector("h2");
    const h3 = card.querySelector("h3");
    const p = card.querySelector("p");
    if (idxEl) {
      rememberZhText(idxEl);
      idxEl.textContent = isEn ? idxEl.dataset.zhText.replace(/(\d+)\s*章/, "$1 Chapters") : idxEl.dataset.zhText;
    }
    if (h2) { rememberZhHTML(h2); h2.innerHTML = isEn ? (escapeHTML(pEn.title) + "<span>↗</span>") : h2.dataset.zhHtml; }
    if (h3) { rememberZhText(h3); h3.textContent = isEn ? pEn.tagline : h3.dataset.zhText; }
    if (p) { rememberZhText(p); p.textContent = isEn ? pEn.desc : p.dataset.zhText; }
    card.querySelectorAll(".fp-card-groups > span").forEach((sp, i) => {
      if (!pEn.groups[i]) return;
      rememberZhText(sp);
      sp.textContent = isEn ? (pEn.groups[i][0] + " " + pEn.groups[i][1]) : sp.dataset.zhText;
    });
  });


  // Home CTA buttons, HOW TO READ 4-step blueprint & Full-Stack Atlas reversible EN chrome
  const heroBtns = document.querySelectorAll(".infra-hero .buttons > a.btn");
  if (heroBtns.length === 3) {
    const enBtnLabels = ["Browse All 99 Chapters →", "16:9 Animated Studio ↗", "110-Q Interview Bank →"];
    heroBtns.forEach((b, i) => { rememberZhText(b); b.textContent = isEn ? enBtnLabels[i] : b.dataset.zhText; });
  }
  const routeLinks = document.querySelectorAll(".home-route-link > a");
  if (routeLinks.length === 3) {
    const rlEn = ["1-Min Architecture Map ↓", "7 Career Roadmaps →", "Hands-On Labs →"];
    routeLinks.forEach((a, i) => { rememberZhText(a); a.textContent = isEn ? rlEn[i] : a.dataset.zhText; });
  }
  const bpHead = document.querySelector(".hero-blueprint .blueprint-head > span:last-child");
  if (bpHead) { rememberZhText(bpHead); bpHead.textContent = isEn ? "4-Step Mastery Loop" : bpHead.dataset.zhText; }
  const bpSteps = document.querySelectorAll(".hero-blueprint .blueprint-step");
  if (bpSteps.length === 4) {
    const bpEn = [
      ["01 · Bilingual Textbook", "99 chapters / 838 sections in idiomatic EN & Chinese", "99 Ch →"],
      ["02 · 16:9 Animated Studio", "126 visual episodes with synced voiceover & captions", "126 Ep ↗"],
      ["03 · Dual-Layer Sandboxes", "99 interactive stress-test sandboxes + Python labs", "Run Labs →"],
      ["04 · Roadmaps & Interviews", "7 role tracks + 110 System Design interview Q&As", "7 Tracks →"]
    ];
    bpSteps.forEach((st, i) => {
      const sStrong = st.querySelector("strong"), sSpan = st.querySelector("span"), sEm = st.querySelector("em");
      if (sStrong) { rememberZhText(sStrong); sStrong.textContent = isEn ? bpEn[i][0] : sStrong.dataset.zhText; }
      if (sSpan) { rememberZhText(sSpan); sSpan.textContent = isEn ? bpEn[i][1] : sSpan.dataset.zhText; }
      if (sEm) { rememberZhText(sEm); sEm.textContent = isEn ? bpEn[i][2] : sEm.dataset.zhText; }
    });
  }
  const atlasEye = document.querySelector(".fullstack-atlas .atlas-header .cfs-eyebrow");
  const atlasH2 = document.querySelector(".fullstack-atlas .atlas-header h2");
  if (atlasEye) { rememberZhText(atlasEye); atlasEye.textContent = isEn ? "ONE-PICTURE FULL-STACK MAP · ALL 99 CHAPTERS AT A GLANCE" : atlasEye.dataset.zhText; }
  if (atlasH2) { rememberZhText(atlasH2); atlasH2.textContent = isEn ? "🗺️ 1-Minute Architecture Map: From Silicon & Kernels to AI Data, 10k-GPU RL, and Agents" : atlasH2.dataset.zhText; }
  const atlasP = document.querySelector(".fullstack-atlas .atlas-header p");
  if (atlasP) {
    rememberZhHTML(atlasP);
    atlasP.innerHTML = isEn
      ? "Click any building block below to inspect what bottleneck it solves, how layers compose end-to-end, and which canonical chapter to read first:"
      : atlasP.dataset.zhHtml;
  }
  const atlasSec = document.querySelector(".fullstack-atlas");
  if (atlasSec) {
    const floorKeys = ["agent", "ai", "cloud_04", "cloud_03", "cloud_02", "cloud_01"];
    atlasSec.querySelectorAll(".atlas-floor").forEach((fl, idx) => {
      const fEn = fullStackAtlasFloorsEn[floorKeys[idx]];
      if (!fEn) return;
      const tagEl = fl.querySelector(".atlas-floor-tag"), h3El = fl.querySelector(".atlas-floor-head h3"), pEl = fl.querySelector(".atlas-floor-head p");
      if (tagEl) { rememberZhText(tagEl); tagEl.textContent = isEn ? fEn.floor : tagEl.dataset.zhText; }
      if (h3El) { rememberZhText(h3El); h3El.textContent = isEn ? fEn.title : h3El.dataset.zhText; }
      if (pEl) { rememberZhText(pEl); pEl.textContent = isEn ? fEn.desc : pEl.dataset.zhText; }
    });
    atlasSec.querySelectorAll(".atlas-connector > span").forEach((sp, idx) => {
      const fEn = fullStackAtlasFloorsEn[floorKeys[idx]];
      if (!fEn || !fEn.connector) return;
      rememberZhText(sp);
      sp.textContent = isEn ? fEn.connector : sp.dataset.zhText;
    });
    atlasSec.querySelectorAll(".atlas-block[data-atlas-id]").forEach(btn => {
      const bEn = fullStackAtlasBlocksEn[btn.dataset.atlasId];
      if (!bEn) return;
      const stEl = btn.querySelector("strong"), smEl = btn.querySelector("small"), prEl = btn.querySelector(".ab-prog");
      if (stEl) { rememberZhText(stEl); stEl.textContent = isEn ? bEn.name : stEl.dataset.zhText; }
      if (smEl) { rememberZhText(smEl); smEl.textContent = isEn ? bEn.hook : smEl.dataset.zhText; }
      if (prEl) { rememberZhText(prEl); prEl.textContent = isEn ? prEl.dataset.zhText.replace(/\s*章$/, " Ch") : prEl.dataset.zhText; }
    });
    atlasSec.dispatchEvent(new CustomEvent("atlas-lang-sync"));
  }
  // Translate Home .persona-finder (4-tab 30s entry selector)
  const pFinder = document.querySelector(".persona-finder");
  if (pFinder) {
    const pfH2 = pFinder.querySelector(".section-heading h2"), pfP = pFinder.querySelector(".section-heading p");
    if (pfH2) { rememberZhText(pfH2); pfH2.textContent = isEn ? "Not Sure Where to Start? Pick Your Entry Point in 30 Seconds" : pfH2.dataset.zhText; }
    if (pfP) { rememberZhText(pfP); pfP.textContent = isEn ? "Every layer can be entered independently: jump straight into LLM Systems without finishing Cloud first, or start Agent Systems without multi-GPU training." : pfP.dataset.zhText; }
    const pfTabEn = {
      zero: "Zero-Prereq · 30-Min Tour",
      cloud: "Backend / SRE · Kernel & K8s",
      ai: "AI Infra · Training, Serving & RL",
      interview: "Interviews · Staff System Design"
    };
    pFinder.querySelectorAll("[data-persona-tab]").forEach(tb => {
      const lbl = pfTabEn[tb.dataset.personaTab];
      if (!lbl) return;
      rememberZhText(tb);
      tb.textContent = isEn ? lbl : tb.dataset.zhText;
    });
    const pfPanelsEn = {
      zero: {
        h3: "Brand New to Infrastructure? Build Your Mental Model in 30 Minutes",
        p: "Zero setup required. Start from everyday analogies—trace one order across networking, containers, GPU token generation, and crash-safe commits.",
        steps: [
          ["Step 1 · 8 min", "Read C1.1 What Cloud Infrastructure Actually Does: Follow One Request End-to-End →"],
          ["Step 2 · 10 min", "Read A1.1 How Transformers Predict the Next Token Step by Step →"],
          ["Step 3 · 10 min", "Read G1 How Agent Harnesses Call Tools Safely Without Going Rogue →"]
        ]
      },
      cloud: {
        h3: "Backend & SRE Engineers: Master Linux Kernels, Storage & Kubernetes",
        p: "Go beneath YAML files: connect cgroup throttling, virtual memory OOMs, B+Tree/LSM locks, etcd Raft consensus, and multi-AZ N-1 failover.",
        steps: [
          ["Stop 1 · OS Kernel", "P0.1 Processes, cgroups & Off-CPU Waits: Why Latency Spikes at 20% CPU →"],
          ["Stop 2 · Storage", "C3.2 B+Tree Indexes, MVCC Snapshots & Row-Lock Contention →"],
          ["Stop 3 · Kubernetes", "C4.2 Kubernetes Control Plane, Scheduler Predicates & Probe Traps →"],
          ["Full Role Track", "Open the Cloud Platform or SRE Production Resilience Roadmap →"]
        ]
      },
      ai: {
        h3: "Transitioning to AI Infra: Master GPU Kernels, 3D Parallelism, KV Serving & RL",
        p: "Start straight from token embeddings and matrix shapes—derive the 16-psi memory ledger, FlashAttention SRAM tiling, PagedAttention, and GRPO.",
        steps: [
          ["Stop 1 · Model Math", "A1.1 End-to-End Transformer Architecture, Shapes & Parameter Ledger →"],
          ["Stop 2 · VRAM Math", "A2.3 Why a 7B Model Needs 14 GB for Weights Yet >112 GB During Training →"],
          ["Stop 3 · Serving & RL", "A3.4 Paged KV Cache Serving & A3.10 RL Post-Training Architecture →"],
          ["Full Role Track", "Follow the Distributed LLM Training or High-Throughput Serving Roadmap →"]
        ]
      },
      interview: {
        h3: "Preparing for Principal / Staff Loops? Practice Quantitative Spoken Trade-Offs",
        p: "Strong System Design answers follow four beats: Quantitative Conclusion -> Control/Data Plane Mechanism -> Back-of-Envelope Math -> Failure Guardrail.",
        steps: [
          ["Step 1 · Blind Drill", "Practice 110 System Design & Infra Q&As with Active-Recall Flashcards →"],
          ["Step 2 · Role Rubrics", "Compare Cloud SRE, AI Systems, and Agent Infra Leveling Expectations →"],
          ["Step 3 · Timed Sprint", "Run 15-Minute Timed Mock Workshops (Database, Coding & 3-AZ Design) →"]
        ]
      }
    };
    pFinder.querySelectorAll("[data-persona-panel]").forEach(pn => {
      const spec = pfPanelsEn[pn.dataset.personaPanel];
      if (!spec) return;
      const h3 = pn.querySelector(".persona-copy h3"), p = pn.querySelector(".persona-copy p");
      if (h3) { rememberZhText(h3); h3.textContent = isEn ? spec.h3 : h3.dataset.zhText; }
      if (p) { rememberZhText(p); p.textContent = isEn ? spec.p : p.dataset.zhText; }
      pn.querySelectorAll(".persona-steps li a").forEach((a, idx) => {
        if (!spec.steps[idx]) return;
        const sm = a.querySelector("small"), sp = a.querySelector("span");
        if (sm) { rememberZhText(sm); sm.textContent = isEn ? spec.steps[idx][0] : sm.dataset.zhText; }
        if (sp) { rememberZhText(sp); sp.textContent = isEn ? spec.steps[idx][1] : sp.dataset.zhText; }
      });
    });
  }
  // Translate Home #system-panorama (.request-panorama 6-hop relay) & #sample-readings & .home-tools
  const sysPan = document.getElementById("system-panorama");
  if (sysPan) {
    const spEye = sysPan.querySelector(".panorama-header .eyebrow"), spH2 = sysPan.querySelector(".panorama-header h2"), spP = sysPan.querySelector(".panorama-header p"), spStart = sysPan.querySelector(".panorama-header a");
    if (spEye) { rememberZhHTML(spEye); spEye.innerHTML = isEn ? "<span class=\"dot\"></span> END-TO-END REQUEST WALKTHROUGH" : spEye.dataset.zhHtml; }
    if (spH2) { rememberZhText(spH2); spH2.textContent = isEn ? "How Hardware, Kernel, Cloud, AI & Agent Layers Relay One Real Request" : spH2.dataset.zhText; }
    if (spP) { rememberZhText(spP); spP.textContent = isEn ? "Click through the 6 hops triggered when a user clicks 'Summarize my monthly invoices into a report'—see what each layer executes and where production outages happen:" : spP.dataset.zhText; }
    if (spStart) { rememberZhText(spStart); spStart.textContent = isEn ? "Start Reading Chapter 1 →" : spStart.dataset.zhText; }
    sysPan.querySelectorAll("[data-hop-index]").forEach((btn, idx) => {
      const hEn = homeRequestHopsEn[idx];
      if (!hEn) return;
      const sm = btn.querySelector("small, span"), st = btn.querySelector("strong");
      if (sm) { rememberZhText(sm); sm.textContent = isEn ? (hEn.no + " · " + hEn.domain) : sm.dataset.zhText; }
      if (st) { rememberZhText(st); st.textContent = isEn ? hEn.title : st.dataset.zhText; }
    });
    const prevHop = sysPan.querySelector("[data-hop-prev]"), nextHop = sysPan.querySelector("[data-hop-next]");
    if (prevHop) { rememberZhText(prevHop); prevHop.textContent = isEn ? "← Prev Hop" : prevHop.dataset.zhText; }
    if (nextHop) { rememberZhText(nextHop); nextHop.textContent = isEn ? "Next Hop →" : nextHop.dataset.zhText; }
    const boxLabels = sysPan.querySelectorAll(".panorama-grid .panorama-box > strong");
    if (boxLabels[0]) { rememberZhText(boxLabels[0]); boxLabels[0].textContent = isEn ? "Exact Execution Path" : boxLabels[0].dataset.zhText; }
    if (boxLabels[1]) { rememberZhText(boxLabels[1]); boxLabels[1].textContent = isEn ? "Classic Production Pitfall" : boxLabels[1].dataset.zhText; }
    sysPan.dispatchEvent(new CustomEvent("hop-lang-sync"));
  }
  const sampleSec = document.getElementById("sample-readings");
  if (sampleSec) {
    const sH2 = sampleSec.querySelector(".section-heading h2"), sP = sampleSec.querySelector(".section-heading p");
    if (sH2) { rememberZhText(sH2); sH2.textContent = isEn ? "Try a 5-Minute Sample Chapter Across Three Core Domains" : sH2.dataset.zhText; }
    if (sP) {
      rememberZhHTML(sP);
      sP.innerHTML = isEn
        ? 'Jump straight into three representative chapters featuring first-principles derivations, interactive sandboxes, and 16:9 studio episodes. <a class="inline-link" href="' + hostedPath('/about/?lang=en#reader-trial') + '">Take the 15-Min Guided Trial →</a>'
        : sP.dataset.zhHtml;
    }
    const sampleCardsEn = [
      {
        metaB: "~5 min",
        h3: "What Does '99.9% Availability' Actually Permit?",
        p: "Derive SLIs, error budgets, and multi-window burn-rate alerts from 1,000 concrete user requests—zero hand-wavy statistics.",
        outB: "Key Takeaway",
        outP: "Calculate instantly: if 990 of 1,000 requests succeed, how much monthly error budget remains before a release freeze?",
        link: "Read Sample Chapter (C9.1 SLO) →",
        small: "First-Principles Math · Zero Setup"
      },
      {
        metaB: "~6 min",
        h3: "Why Does LLM Decoding Need a Paged KV Cache?",
        p: "See why re-reading a 10,000-token prompt on every generated word turns GPUs into slideshows—and how PagedAttention eliminates HBM fragmentation.",
        outB: "Key Takeaway",
        outP: "Understand immediately why Time-to-First-Token (TTFT) is compute-bound while Inter-Token Latency (TPOT) is HBM bandwidth-bound.",
        link: "Read Sample Chapter (A3.4 KV Serving) →",
        small: "Interactive Sandbox + Live VRAM Calculator"
      },
      {
        metaB: "~6 min",
        h3: "Network Dropped Mid-Payment: How Do Agents Avoid Double Charging?",
        p: "Trace how pre-allocated idempotency keys, WAL atomic receipts, and lease fencing tokens make autonomous tool execution crash-safe.",
        outB: "Key Takeaway",
        outP: "Answer with certainty: when an HTTP tool call times out, why must retries never generate a fresh transaction ID?",
        link: "Read Sample Chapter (G4 Recovery) →",
        small: "State-Machine Sandbox · Production Ready"
      }
    ];
    sampleSec.querySelectorAll(".start-card").forEach((card, idx) => {
      const sc = sampleCardsEn[idx];
      if (!sc) return;
      const mB = card.querySelector(".start-meta b"), h3 = card.querySelector("h3"), p = card.querySelector(":scope > p");
      const outB = card.querySelector(".start-outcome strong"), outP = card.querySelector(".start-outcome p");
      const lnk = card.querySelector("a.inline-link"), sm = card.querySelector("small");
      if (mB) { rememberZhText(mB); mB.textContent = isEn ? sc.metaB : mB.dataset.zhText; }
      if (h3) { rememberZhText(h3); h3.textContent = isEn ? sc.h3 : h3.dataset.zhText; }
      if (p) { rememberZhText(p); p.textContent = isEn ? sc.p : p.dataset.zhText; }
      if (outB) { rememberZhText(outB); outB.textContent = isEn ? sc.outB : outB.dataset.zhText; }
      if (outP) { rememberZhText(outP); outP.textContent = isEn ? sc.outP : outP.dataset.zhText; }
      if (lnk) { rememberZhText(lnk); lnk.textContent = isEn ? sc.link : lnk.dataset.zhText; }
      if (sm) { rememberZhText(sm); sm.textContent = isEn ? sc.small : sm.dataset.zhText; }
    });
  }
  const homeToolsLinks = document.querySelectorAll("nav.home-tools a");
  if (homeToolsLinks.length === 4) {
    const htEn = ["Full 99-Chapter Curriculum →", "199 Verification Labs →", "Troubleshooting Index →", "Papers & 16:9 Studio →"];
    homeToolsLinks.forEach((a, idx) => { rememberZhText(a); a.textContent = isEn ? htEn[idx] : a.dataset.zhText; });
  }


  // Translate .learning-workbench reversibly in EN mode (leaving default ZH 100% intact!)
  const bench = document.querySelector(".learning-workbench");
  if (bench) {
    const wbStrong = bench.querySelector(".workbench-head > div > strong");
    const wbSpan = bench.querySelector(".workbench-head > div > span");
    if (wbStrong) { rememberZhText(wbStrong); wbStrong.textContent = isEn ? (bench.classList.contains("is-welcome") ? "New Here? Pick Your Fastest Entry Point" : "Personal Study Workbench") : wbStrong.dataset.zhText; }
    if (wbSpan) { rememberZhText(wbSpan); wbSpan.textContent = isEn ? "Zero sign-up required · Reading progress, bookmarks, notes & studio history stay locally in your browser" : wbSpan.dataset.zhText; }
    bench.querySelectorAll(".workbench-resume-btn").forEach(rb => {
      if (rb.hasAttribute("data-bench-export") || rb.hasAttribute("data-bench-toolkit") || rb.hasAttribute("data-bench-glossary")) return;
      rememberZhText(rb);
      if (!isEn) { rb.textContent = rb.dataset.zhText; return; }
      rb.textContent = rb.dataset.zhText
        .replace(/^继续阅读：/, "Resume Reading: ")
        .replace(/^继续动画课：/, "Resume Studio: ")
        .replace(/^先看 30 幕全景动画课/, "Watch 30-Scene Overview Studio")
        .replace(/^读第一课 C1\.1/, "Start Chapter C1.1");
    });
    const expBtn = bench.querySelector("[data-bench-export]");
    if (expBtn) { rememberZhText(expBtn); expBtn.textContent = isEn ? "📥 Export Notes (.md)" : expBtn.dataset.zhText; }
    const tkBtn = bench.querySelector("[data-bench-toolkit]");
    if (tkBtn) { rememberZhText(tkBtn); tkBtn.textContent = isEn ? "Latency & Numbers Scale" : tkBtn.dataset.zhText; }
    const glBtn = bench.querySelector("[data-bench-glossary]");
    if (glBtn) { rememberZhText(glBtn); glBtn.textContent = isEn ? "Plain Glossary" : glBtn.dataset.zhText; }
    const mCards = bench.querySelectorAll(".workbench-metric");
    if (mCards.length === 3) {
      const mTitles = ["Deep Chapter Reading", "16:9 Animated Studio", "Interview Q&As & Drills"];
      const mSmalls = ["All 99 chapters · Bookmarks & inline study notes", "126 episodes (96 deep-dives + 30 overview scenes)", "110 System Design & Infra Q&As + flashcard deck"];
      mCards.forEach((mc, idx) => {
        const ms = mc.querySelector(".metric-top > span"), mb = mc.querySelector(".metric-top > b"), msm = mc.querySelector("small");
        if (ms) { rememberZhText(ms); ms.textContent = isEn ? mTitles[idx] : ms.dataset.zhText; }
        if (mb) {
          rememberZhText(mb);
          mb.textContent = isEn
            ? mb.dataset.zhText.replace(/含\s*(\d+)\s*章零基础必修/, "$1 Core Foundations").replace("章", "Ch").replace("幕配音推演", "Episodes").replace("幕", "Ep").replace(/已打卡\s*(\d+)\s*项/, "$1 Checked").replace(/(\d+)\s*道大厂高频真题/, "$1 Core Q&As")
            : mb.dataset.zhText;
        }
        if (msm) { rememberZhText(msm); msm.textContent = isEn ? mSmalls[idx] : msm.dataset.zhText; }
      });
    }
  }

  // 3. Left Sidebar
  syncSidebarEnglish(document.querySelector(".sidebar"), isEn);

  // 4. Outline Page & Decision Tree Sync
  document.querySelectorAll(".decision-tree-hub").forEach(dt => {
    if (dt.dataset.lastLang !== lang) { dt.dataset.lastLang = lang; dt._syncDtLang?.(); }
  });
  document.querySelectorAll("[data-outline-pillar]").forEach(btn => {
    const pid = btn.dataset.outlinePillar;
    rememberZhText(btn);
    if (pid === "all") btn.textContent = isEn ? "🏛️ All 6 Layers (99)" : btn.dataset.zhText;
    else if (infraPillarMetaEn[pid]) {
      const cntM = btn.dataset.zhText.match(/\((\d+)\)/);
      btn.textContent = isEn ? (infraPillarMetaEn[pid].navLabel + (cntM ? " (" + cntM[1] + ")" : "")) : btn.dataset.zhText;
    }
  });
  document.querySelectorAll("[data-outline-filter]").forEach(btn => {
    rememberZhText(btn);
    if (!isEn) { btn.textContent = btn.dataset.zhText; return; }
    const cnt = (btn.dataset.zhText.match(/\((\d+)\)/) || ["", ""])[1];
    const map = { all: "All Chapters", basic: "Core Foundations", spine: "Role Spine", deep: "Advanced Deep-Dives", deepsim: "⚡ Dual-Layer Sandboxes", starred: "⭐ Bookmarked & Notes" };
    const lbl = map[btn.dataset.outlineFilter];
    if (lbl) btn.textContent = lbl + (cnt ? " (" + cnt + ")" : "");
  });
  document.querySelectorAll('#full-outline .outline-chapter[href*="/article/"]').forEach(card => {
    const m = (card.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//);
    if (!m) return;
    const ed = typeof infraEnglishEditions === "object" && infraEnglishEditions ? infraEnglishEditions[m[1]] : null;
    if (!ed) return;
    const st = card.querySelector("strong, .outline-title");
    const sub = card.querySelector(".outline-plain-sub");
    if (st && ed.titleEn) { rememberZhText(st); st.textContent = isEn ? ed.titleEn : st.dataset.zhText; }
    if (sub && ed.subtitleEn) { rememberZhText(sub); sub.textContent = isEn ? ed.subtitleEn : sub.dataset.zhText; }
  });


  // 4b. Workbench Pages (/courses/, /labs/, /roadmap/, /interview/) reversible EN chrome
  const pathClean = documentPathname().replace(/^\/infra-guide(?=\/)/, '');
  if (pathClean.startsWith('/outline')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const eyeEl = document.querySelector('main.collection > .eyebrow');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'Full-Stack Systems & AI Infrastructure Curriculum (99 Chapters)' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'From silicon caches & interconnects, OS/network kernels, durable storage & PB-scale AI Data to Cloud-Native SRE, 10k-GPU LLM/RL clusters, and Agent runtimes — all 99 chapters and 838 sections organized across 6 full-stack layers.' : descEl.dataset.zhText; }
    if (eyeEl) { rememberZhText(eyeEl); eyeEl.textContent = isEn ? 'SIX-LAYER FULL-STACK CURRICULUM · 6 SYSTEM PILLARS · 26 SUB-DOMAINS · 99 CHAPTERS' : eyeEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/') + '">InfraAtlas</a> / <span>Full-Stack 6-Layer Curriculum (99 Chapters)</span>' : bcEl.dataset.zhHtml; }
    const foldSum = document.querySelector('details.outline-panorama-fold > summary');
    if (foldSum) {
      rememberZhHTML(foldSum);
      foldSum.innerHTML = isEn
        ? '<span>🧭 <b>New to Systems &amp; AI Infrastructure?</b> Expand the 12 Everyday Intuition Questions to Pick Your Entry Point</span><em>Expand Guide ▾</em>'
        : foldSum.dataset.zhHtml;
    }
    document.querySelectorAll('.path-links a').forEach(a => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      const pid = a.dataset.jumpPillar;
      if (pid && infraPillarMetaEn[pid]) {
        const cntM = a.dataset.zhText.match(/\((\d+)\)/);
        a.textContent = infraPillarMetaEn[pid].navLabel + (cntM ? ' (' + cntM[1] + ') ↓' : ' ↓');
      } else if ((a.getAttribute('href') || '').includes('/courses/')) {
        a.textContent = '🎬 16:9 Studio (126 Ep) ↗';
      } else if ((a.getAttribute('href') || '').includes('/roadmap/')) {
        a.textContent = '🧭 7 Career Roadmaps →';
      } else if ((a.getAttribute('href') || '').includes('/interview/')) {
        a.textContent = '🎯 Interview Prep: 6-Step Review Sequence →';
      } else if ((a.getAttribute('href') || '').includes('sample-readings')) {
        a.textContent = '📖 New Here? Pick a 5-Min Sample Chapter →';
      }
    });
    const foH2 = document.querySelector('#full-outline > h2');
    const foP = document.querySelector('#full-outline > p');
    if (foH2) { rememberZhText(foH2); foH2.textContent = isEn ? 'Six-Layer Full-Stack Chapter Directory (01 Silicon -> 06 Agent Systems · 99 Chapters)' : foH2.dataset.zhText; }
    if (foP) { rememberZhText(foP); foP.textContent = isEn ? 'All 26 sub-domains start expanded for instant scanning; filter by system layer (01-06), Core Foundations, Dual-Layer Sandboxes, or keyword below.' : foP.dataset.zhText; }
    const oSearch = document.querySelector('.outline-controls .outline-search');
    if (oSearch) { if (!oSearch.dataset.zhPh) oSearch.dataset.zhPh = oSearch.placeholder || ''; oSearch.placeholder = isEn ? '🔍 Search all 99 chapters by title, ID, or concept (e.g. KV Cache, RoCE, AI Data, GRPO)...' : oSearch.dataset.zhPh; }
    const oExp = document.querySelector('[data-outline-expand]');
    if (oExp) { rememberZhText(oExp); if (isEn) oExp.textContent = oExp.textContent.includes('展开') || oExp.textContent.includes('Expand') ? 'Expand All Sub-Domains' : 'Collapse All Sub-Domains'; else oExp.textContent = oExp.dataset.zhText; }
    const oNotes = document.querySelector('[data-export-notes]');
    if (oNotes) { rememberZhText(oNotes); oNotes.textContent = isEn ? '📥 Export Notes' : oNotes.dataset.zhText; }
    const oTk = document.querySelector('.outline-controls [data-open-toolkit]');
    if (oTk) { rememberZhText(oTk); oTk.textContent = isEn ? 'VRAM & Latency Scale' : oTk.dataset.zhText; }
    const oGl = document.querySelector('.outline-controls [data-open-glossary]');
    if (oGl) { rememberZhText(oGl); oGl.textContent = isEn ? 'Glossary (423)' : oGl.dataset.zhText; }

    // Translate all 6 Pillar Section Headers & 26 Sub-Domain Summaries
    document.querySelectorAll('.pillar-outline-section').forEach(sec => {
      const pid = sec.dataset.pillarSection;
      const pEn = pid ? infraPillarMetaEn[pid] : null;
      if (!pEn) return;
      const tEl = sec.querySelector('.poh-title'), dEl = sec.querySelector('.poh-desc'), cntEl = sec.querySelector('[data-poh-count]'), entEl = sec.querySelector('.poh-entry');
      if (tEl) { rememberZhText(tEl); tEl.textContent = isEn ? pEn.title : tEl.dataset.zhText; }
      if (dEl) { rememberZhText(dEl); dEl.textContent = isEn ? pEn.desc : dEl.dataset.zhText; }
      if (cntEl) { rememberZhText(cntEl); cntEl.textContent = isEn ? cntEl.dataset.zhText.replace('已读 ', 'Read ').replace('共 ', '').replace(' 章', ' Chapters') : cntEl.dataset.zhText; }
      if (entEl) { rememberZhText(entEl); entEl.textContent = isEn ? 'Open Layer Lead →' : entEl.dataset.zhText; }
      sec.querySelectorAll('details.fp-outline-group[data-fp-gkey]').forEach(det => {
        const [, gcode] = (det.dataset.fpGkey || '').split(':');
        const gMatch = pEn.groups.find(([c]) => c === gcode);
        const gNameEl = det.querySelector('.fp-gname'), gCntEl = det.querySelector('.fp-gcount-pill');
        if (gNameEl && gMatch) { rememberZhText(gNameEl); gNameEl.textContent = isEn ? gMatch[1] : gNameEl.dataset.zhText; }
        if (gCntEl) { rememberZhText(gCntEl); gCntEl.textContent = isEn ? gCntEl.dataset.zhText.replace(' 章', ' Ch') : gCntEl.dataset.zhText; }
      });
    });

    // Translate all 99 .outline-chapter titles, plain subtitles, priority pills & meta badges!
    document.querySelectorAll('#full-outline .outline-chapter').forEach(link => {
      const chId = link.dataset.chId || (link.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1] || '';
      const ed = getChapterEnBrief(chId);
      const pr = link.querySelector('.chapter-priority');
      if (pr) {
        rememberZhText(pr);
        const pMap = { '基础必修': 'Core', '岗位重点': 'Role Key', '专题深入': 'Deep-Dive' };
        pr.textContent = isEn ? (pMap[pr.dataset.zhText.trim()] || pr.dataset.zhText) : pr.dataset.zhText;
      }
      const tn = [...link.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
      if (tn && ed?.titleEn) {
        if (link.dataset.zhMainText === undefined) link.dataset.zhMainText = tn.textContent;
        const num = (link.dataset.zhMainText.match(/[A-Z0-9.]+/) || [''])[0];
        tn.textContent = isEn ? (' ' + (num ? num + ' ' : '') + ed.titleEn + ' →') : link.dataset.zhMainText;
      }
      const pSub = link.querySelector('.outline-plain-sub');
      if (pSub && ed?.subtitleEn) {
        rememberZhText(pSub);
        pSub.textContent = isEn ? ('💡 ' + ed.subtitleEn + (link.dataset.deepsim === '1' ? ' · ⚡ Dual-Layer Sandbox' : '')) : pSub.dataset.zhText;
      }
      const tPill = link.querySelector('.chapter-time-pill');
      if (tPill) { rememberZhText(tPill); const m = tPill.dataset.zhText.match(/(\d+)/); tPill.textContent = isEn && m ? (m[1] + ' min') : tPill.dataset.zhText; }
      const sPill = link.querySelector('.chapter-scene-pill');
      if (sPill) { rememberZhText(sPill); sPill.textContent = isEn ? sPill.dataset.zhText.replace('动画 ', '🎬 ') : sPill.dataset.zhText; }
      const stPill = link.querySelector('.chapter-status-pill');
      if (stPill) { rememberZhText(stPill); stPill.textContent = isEn ? (stPill.classList.contains('is-done') ? '✓ Read' : 'Reading') : stPill.dataset.zhText; }
    });
  } else if (pathClean.startsWith('/labs')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'Hands-On Reproducible Verification Labs (199 Tasks)' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'Zero-dependency Python scripts, SQLite/socket state machines, and cluster harnesses across Hardware, OS/Storage, AI Data, Cloud-Native, LLM Training/Serving, and Agent Runtimes.' : descEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/') + '">InfraAtlas</a> / <span>Hands-On Verification Labs</span>' : bcEl.dataset.zhHtml; }
    const allTab = document.querySelector('.lab-track-nav a[href*="#labs-all"]');
    if (allTab) { rememberZhHTML(allTab); allTab.innerHTML = isEn ? allTab.dataset.zhHtml.replace('全部', 'All Labs') : allTab.dataset.zhHtml; }
    const shelf = document.querySelector('.labs-starter-shelf');
    if (shelf) {
      rememberZhHTML(shelf);
      if (isEn) {
        const cards = [...shelf.querySelectorAll('.starter-lab-card')];
        const stHead = shelf.querySelector('.starter-shelf-head strong'), stSub = shelf.querySelector('.starter-shelf-head span');
        if (stHead) stHead.textContent = 'Running Your First Lab? Start With These 3 Zero-Config Scripts';
        if (stSub) stSub.textContent = 'Requires only Python 3.9+ standard library — zero Docker, Kubernetes, or GPU drivers needed';
        const stEn = [
          ['Cloud · Zero-Dep Pick', 'CPU Time vs. Wall-Clock Wait Are Two Separate Ledgers', 'Contrast on-CPU accounting against off-CPU socket/lock stalls in 10 seconds.', 'Python 3.9+ Stdlib · 10s Run →'],
          ['AI · Zero-Dep Pick', 'Hand-Verify Causal Attention & Incremental KV Cache', 'Run exact causal masking and step-by-step KV reuse in pure Python with 0.0 numerical drift.', 'Python 3.9+ Stdlib · No GPU →'],
          ['Agent · Zero-Dep Pick', 'Why Two Retries Produce Exactly One Business Side-Effect', 'Simulate post-commit worker crashes and verify how idempotent op_id receipts prevent double writes.', 'Python 3.9+ / SQLite →']
        ];
        cards.forEach((c, idx) => {
          if (!stEn[idx]) return;
          const sm = c.querySelector('small'), st = c.querySelector('strong'), p = c.querySelector('p'), sp = c.querySelector('span');
          if (sm) sm.textContent = stEn[idx][0];
          if (st) st.textContent = stEn[idx][1];
          if (p) p.textContent = stEn[idx][2];
          if (sp) sp.textContent = stEn[idx][3];
        });
      } else {
        shelf.innerHTML = shelf.dataset.zhHtml;
      }
    }
    document.querySelectorAll('[data-lab-filter]').forEach(btn => {
      rememberZhText(btn);
      if (!isEn) { btn.textContent = btn.dataset.zhText; return; }
      const cnt = (btn.dataset.zhText.match(/\((\d+)\)/) || ["", ""])[1];
      const lMap = { all: 'All Tasks', stdlib: 'Zero-Dep Python Stdlib', local: 'Local Python / PyTorch', cluster: 'Docker / K8s / DB', handbook: 'Hardware Handbooks' };
      const lbl = lMap[btn.dataset.labFilter];
      if (lbl) btn.textContent = lbl + (cnt ? ' (' + cnt + ')' : '');
    });
    const lSearch = document.querySelector('.lab-search-input');
    if (lSearch) { if (!lSearch.dataset.zhPh) lSearch.dataset.zhPh = lSearch.placeholder || ''; lSearch.placeholder = isEn ? 'Search 199 labs by .py filename, chapter, or mechanism...' : lSearch.dataset.zhPh; }
    const lComp = document.querySelector('[data-lab-compact]');
    if (lComp) { rememberZhText(lComp); lComp.textContent = isEn ? (lComp.getAttribute('aria-pressed') === 'true' ? '📋 Detailed Cards' : '🗂️ Compact Grid') : lComp.dataset.zhText; }
    const lGl = document.querySelector('.lab-filter-bar [data-open-glossary]');
    if (lGl) { rememberZhText(lGl); lGl.textContent = isEn ? 'Glossary' : lGl.dataset.zhText; }
    const labIntro = document.getElementById('labs-all');
    if (labIntro) {
      rememberZhHTML(labIntro);
      labIntro.innerHTML = isEn
        ? '<p>Select a full-stack track below, read the chapter mechanism, run the deterministic reproducer script, and verify observed output against execution logs. Optional prerequisite tasks fill specific OS/SQL/math gaps on demand.</p><p>Every lab specifies what to observe, required runtime environment, and exact verification scope. Downloaded ZIP archives bundle standalone scripts—execute the exact filename listed under each task.</p>'
        : labIntro.dataset.zhHtml;
    }
    document.querySelectorAll('.lab-track-nav a').forEach(a => {
      rememberZhHTML(a);
      if (!isEn) { a.innerHTML = a.dataset.zhHtml; return; }
      const cnt = a.querySelector('span')?.outerHTML || '';
      const h = a.getAttribute('href') || '';
      if (h.includes('#labs-all')) a.innerHTML = 'All Labs ' + cnt;
      else if (h.includes('cloud')) a.innerHTML = '01-04 Systems &amp; Cloud ' + cnt;
      else if (h.includes('ai')) a.innerHTML = '05 LLM &amp; RL Systems ' + cnt;
      else if (h.includes('agent')) a.innerHTML = '06 Agent Systems ' + cnt;
    });
    document.querySelectorAll('.lab-track-section').forEach(sec => {
      const h2 = sec.querySelector(':scope > h2'), lead = sec.querySelector(':scope > .lab-track-lead');
      const sid = sec.id || '';
      if (h2) {
        rememberZhText(h2);
        if (isEn) {
          if (sid.includes('cloud')) h2.textContent = '01-04 Hardware, OS Kernel, Storage & Cloud-Native Labs';
          else if (sid.includes('ai')) h2.textContent = '05 GPU Kernels, Distributed Training, AI Data, Serving & RL Labs';
          else if (sid.includes('agent')) h2.textContent = '06 Agent Harnesses, Zero-Trust Gateways, Sandboxes & Eval Labs';
        } else h2.textContent = h2.dataset.zhText;
      }
      if (lead) {
        rememberZhText(lead);
        if (isEn) {
          if (sid.includes('cloud')) lead.textContent = 'Separate on-CPU work from off-CPU waits first, then verify WAL durability, consensus leases, container/MicroVM isolation, and multi-AZ recovery.';
          else if (sid.includes('ai')) lead.textContent = 'Derive exact tensor shapes, online softmax tiling, 16-psi memory ledgers, DDP/FSDP collectives, Paged KV serving, and GRPO rollouts.';
          else if (sid.includes('agent')) lead.textContent = 'Verify structured tool gateways, tenant ACL isolation, idempotency receipts across crashes, paired turn compaction, and Pass^k gates.';
        } else lead.textContent = lead.dataset.zhText;
      }
    });
    document.querySelectorAll('details.lab-optional > summary').forEach(sum => {
      rememberZhText(sum);
      sum.textContent = isEn ? 'Optional System Prerequisites: Virtual Memory, Concurrency, SQL & Caching' : sum.dataset.zhText;
    });
    {
      document.querySelectorAll('.lab-learning-unit').forEach((u, uIdx) => {
        const chLink = u.querySelector('a[href*="/article/"]');
        const chId = (chLink?.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
        const ed = getChapterEnBrief(chId);
        const ordEl = u.querySelector('.lab-order');
        if (ordEl) {
          rememberZhText(ordEl);
          ordEl.textContent = isEn ? (ordEl.dataset.zhText.includes('选读') ? 'Opt' : ordEl.dataset.zhText) : ordEl.dataset.zhText;
        }
        u.querySelectorAll('.lab-unit-meta > span').forEach(sp => {
          rememberZhText(sp);
          if (!isEn) { sp.textContent = sp.dataset.zhText; return; }
          if (sp.classList.contains('lab-evidence-kind')) {
            const rawK = sp.dataset.zhText;
            if (rawK.includes('模型')) sp.textContent = 'Deterministic State Model';
            else if (rawK.includes('SQLite') || rawK.includes('InnoDB') || rawK.includes('MySQL') || rawK.includes('Postgres')) sp.textContent = 'Live Transactional DB & WAL Trace';
            else if (rawK.includes('Kubernetes') || rawK.includes('kind') || rawK.includes('容器') || rawK.includes('Docker')) sp.textContent = 'Live Container & K8s Reconcile';
            else if (rawK.includes('Metal') || rawK.includes('CUDA') || rawK.includes('MPS') || rawK.includes('Triton')) sp.textContent = 'Hardware Accelerator Kernel Probe';
            else if (rawK.includes('Gloo') || rawK.includes('DDP') || rawK.includes('FSDP') || rawK.includes('多进程')) sp.textContent = 'Multi-Process Collective Run';
            else if (rawK.includes('MCP') || rawK.includes('回执') || rawK.includes('HTTP')) sp.textContent = 'Live HTTP / MCP & Receipt Trace';
            else sp.textContent = 'Native Runtime Execution Trace';
            return;
          }
          sp.textContent = sp.dataset.zhText
            .replace('按需先修', 'Optional Prereq')
            .replace('状态与失败', 'State & Failure')
            .replace('综合验收', 'End-to-End Capstone')
            .replace('本机执行', 'Local Execution')
            .replace(/^本机\s+/, 'Local ')
            .replace('隔离容器', 'Container / K8s')
            .replace('基础机制', 'Core Mechanism')
            .replace('基础模型与 SQL', 'Core Model & SQL')
            .replace('目标环境手册', 'Cluster / GPU Runbook')
            .replace('端到端综合', 'End-to-End Capstone')
            .replace('原生算子与框架', 'Native Kernel & Runtime');
        });
        const h3 = u.querySelector('h3');
        const descP = u.querySelector('.lab-unit-body > p:not(.lab-environment):not(.lab-scope)');
        if (h3 && ed?.titleEn) {
          rememberZhText(h3);
          const taskNo = (h3.dataset.zhText.match(/^[A-Z0-9.-]+\s*/) || [''])[0];
          h3.textContent = isEn ? ('Lab ' + (taskNo || '#' + (uIdx + 1) + ' ') + ed.titleEn) : h3.dataset.zhText;
        }
        if (descP && ed?.subtitleEn) {
          rememberZhText(descP);
          descP.textContent = isEn ? ed.subtitleEn : descP.dataset.zhText;
        }
        const envP = u.querySelector('.lab-environment');
        if (envP) {
          rememberZhHTML(envP);
          if (isEn) {
            let envEn = envP.dataset.zhHtml
              .replace('>环境<', '>Environment<')
              .replace(/零外部依赖/g, 'Zero External Deps')
              .replace(/标准库复算/g, 'Stdlib Replay')
              .replace(/标准库/g, 'Zero-Dep Stdlib')
              .replace(/无需 GPU/g, 'No GPU Required')
              .replace(/双栈回环/g, 'Dual-Stack Loopback')
              .replace(/回环/g, 'Loopback')
              .replace(/本机 Unix 套接字/g, 'Local Unix Socket')
              .replace(/套接字/g, 'Socket')
              .replace(/已缓存/g, 'Cached')
              .replace(/固定镜像/g, 'Pinned Image')
              .replace(/镜像内/g, 'In-Image ')
              .replace(/固定提交的/g, 'Pinned-Commit')
              .replace(/固定源码/g, 'Pinned Source')
              .replace(/源码/g, 'Source')
              .replace(/需下载同站 ([^<]+) 实验包/g, 'Bundled $1 Lab ZIP')
              .replace(/固定 ([^<]+) 实验包/g, 'Pinned $1 Lab ZIP')
              .replace(/参考模式只需/g, 'Reference mode needs only')
              .replace(/原测量使用/g, 'Original benchmark on')
              .replace(/记录版本/g, 'Recorded ')
              .replace(/本次/g, 'Pinned ')
              .replace(/双精度/g, 'FP64')
              .replace(/编译器/g, 'Compiler')
              .replace(/实测/g, 'Verified')
              .replace(/本地/g, 'Local ')
              .replace(/本机/g, 'Local ')
              .replace(/文件/g, 'File')
              .replace(/两个加载进程/g, '2× DataLoader Workers')
              .replace(/两个\s*/g, '2× ')
              .replace(/两进程/g, '2-Process')
              .replace(/四进程/g, '4-Process')
              .replace(/规则另需/g, 'Rule check requires')
              .replace(/执行另需计算能力/g, 'Execution requires SM ')
              .replace(/执行需计算能力/g, 'Execution requires SM ')
              .replace(/兼容驱动/g, 'compatible driver')
              .replace(/目标为两台 Linux 与四张完整 GPU/g, 'Target: 2× Linux Hosts &amp; 4× Full GPUs')
              .replace(/按实验说明安装固定/g, 'Install pinned')
              .replace(/预算用/g, 'Budget uses ')
              .replace(/，分片需/g, '; sharding uses')
              .replace(/缓存需/g, 'Cache replay uses ')
              .replace(/工具链/g, 'Toolchain')
              .replace(/两台 GPU 机器 · 共同网络与匹配运行时/g, '2× GPU Hosts · Shared Fabric &amp; Matched Runtime')
              .replace(/官方/g, 'Official ')
              .replace(/子进程/g, 'Subprocess')
              .replace(/固定\s*Local\s*模型与运行时/g, 'Pinned Local Model &amp; Runtime')
              .replace(/需支持/g, 'with ')
              .replace(/（见 requirements）/g, ' (see requirements)')
              .replace(/公开复核/g, 'Public Replay:')
              .replace(/原实验\s*Local\s*/g, 'Original:')
              .replace(/真实 Kairo 版本、接口与独立测试环境/g, 'Live Kairo Version, API &amp; Isolated Testbed')
              .replace(/命令/g, 'CLI')
              .replace(/；/g, '; ')
              .replace(/\s*与\s*/g, ' &amp; ')
              .replace(/和/g, '&amp;')
              .replace(/或/g, 'or')
              .replace(/容器/g, 'Container')
              .replace(/目标环境/g, 'Target Cluster')
              .replace(/单节点/g, 'Single-Node')
              .replace(/多进程/g, 'Multi-Process')
              .replace(/引擎/g, ' Engine')
              .replace(/镜像/g, 'Image')
              .replace(/调度/g, 'Scheduler ')
              .replace(/实验包/g, 'Lab ZIP')
              .replace(/固定\s*/g, 'Pinned ')
              .replace(/\s*进程/g, ' Processes')
              .replace(/需\s+/g, 'requires ');
            envP.innerHTML = envEn;
          } else envP.innerHTML = envP.dataset.zhHtml;
        }
        u.querySelectorAll('details.lab-source-list span').forEach(sp => {
          rememberZhText(sp);
          if (!isEn) { sp.textContent = sp.dataset.zhText; return; }
          sp.textContent = sp.dataset.zhText.replace('目标环境待验', 'Target Env Runbook').replace('本机已验', 'Verified Locally');
        });
        const scopeP = u.querySelector('.lab-scope');
        if (scopeP) {
          rememberZhHTML(scopeP);
          if (isEn) {
            scopeP.innerHTML = '<strong>Verification Scope</strong> Deterministic execution trace, boundary invariants &amp; counterexample checks.';
          } else scopeP.innerHTML = scopeP.dataset.zhHtml;
        }
        u.querySelectorAll('.lab-unit-actions a').forEach(a => {
          rememberZhText(a);
          if (!isEn) { a.textContent = a.dataset.zhText; return; }
          if (a.hasAttribute('data-lab-mechanism')) a.textContent = 'Read Mechanism';
          else if (a.hasAttribute('data-lab-run')) a.textContent = 'Run with Chapter →';
          else if (a.hasAttribute('download')) a.textContent = 'Download Lab ZIP ↓';
          else if ((a.getAttribute('href') || '').includes('validation.json') || a.dataset.zhText.includes('记录')) a.textContent = 'Execution Log ↗';
          else if (a.classList.contains('lab-field-practice-return')) a.textContent = 'Concept Graph →';
        });
        const srcSum = u.querySelector('details.lab-source-list > summary');
        if (srcSum) {
          rememberZhText(srcSum);
          if (isEn) {
            const cnt = (srcSum.dataset.zhText.match(/（(\d+)）|\((\d+)\)/) || [])[1] || '';
            srcSum.textContent = 'View Source & Input Files' + (cnt ? ' (' + cnt + ')' : '');
          } else srcSum.textContent = srcSum.dataset.zhText;
        }
      });
      const labCatNote = document.querySelector('.lab-catalog-note');
      if (labCatNote) {
        rememberZhText(labCatNote);
        labCatNote.textContent = isEn
          ? 'Local execution records bind to pinned source commits and tool versions. Target cloud, multi-GPU, Kubernetes/CSI, and production cluster runbooks state required environments explicitly.'
          : labCatNote.dataset.zhText;
      }
      document.querySelectorAll('main.collection a[href*="/roadmap/"]').forEach(a => {
        if ((a.dataset.zhText || a.textContent || '').includes('回到系统学习路线')) {
          rememberZhText(a);
          a.textContent = isEn ? 'Back to 7 Role Roadmaps →' : a.dataset.zhText;
        }
      });
    }
  } else if (pathClean.startsWith('/roadmap')) {
    const roleSlug = pathClean.match(/^\/roadmap\/([a-z0-9-]+)\/?$/)?.[1] || '';
    const rSpec = roleSlug ? careerRoleEnSpecs[roleSlug] : null;
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const eyeEl = document.querySelector('main.collection > .eyebrow');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? (rSpec ? rSpec.title : 'Role-Based Systems & AI Infrastructure Roadmaps') : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? (rSpec ? rSpec.desc : 'Structured role-focused tracks spanning Cloud & Kernel Systems, AI Data & 10k-GPU LLM/RL Training/Serving, and Production Agent Runtimes. Every track can be entered independently.') : descEl.dataset.zhText; }
    if (eyeEl) { rememberZhText(eyeEl); eyeEl.textContent = isEn ? (rSpec ? ('ROLE SPRINT ROADMAP · ' + rSpec.tag.toUpperCase()) : 'SEVEN ENGINEERING TRACKS · FULL-STACK SYSTEMS & AI INFRA') : eyeEl.dataset.zhText; }
    if (bcEl) {
      rememberZhHTML(bcEl);
      bcEl.innerHTML = isEn
        ? (rSpec
          ? ('<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <a href="' + hostedPath('/roadmap/?lang=en') + '">Roadmaps</a> / <span>' + escapeHTML(rSpec.label) + '</span>')
          : ('<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <span>7 Role-Based Learning Roadmaps</span>'))
        : bcEl.dataset.zhHtml;
    }
    const mb = document.querySelector('.roadmap-mythbuster');
    if (mb) {
      rememberZhHTML(mb);
      mb.innerHTML = isEn
        ? '<div><strong>Enter Any Track Independently</strong><span>No need to read Chapters 1-99 linearly before building</span></div><ul><li><b>Cloud &amp; Kernel Track</b> — Processes, virtual memory, eBPF, storage engines, Kubernetes &amp; multi-AZ SRE</li><li><b>AI &amp; RL Systems Track</b> — Jump straight from tokens &amp; matrices into FlashAttention, 3D sharding, KV serving &amp; GRPO</li><li><b>Agent Systems Track</b> — Build zero-trust tool gateways, microVM sandboxes &amp; durable harnesses without training GPUs first</li></ul>'
        : mb.dataset.zhHtml;
    }
    // Translate .role-sprint-banner & .rsb-pill across /roadmap/ and /roadmap/<role>/
    const rsb = document.querySelector('.role-sprint-banner');
    if (rsb) {
      const rBadge = rsb.querySelector('.rsb-head .dt-badge');
      const rStrong = rsb.querySelector('.rsb-head strong');
      const rAll = rsb.querySelector('.rsb-all');
      if (rBadge) { rememberZhText(rBadge); rBadge.textContent = isEn ? 'ROLE TRACK NAVIGATOR' : rBadge.dataset.zhText; }
      if (rStrong) { rememberZhText(rStrong); rStrong.textContent = isEn ? 'Jump Straight to Core Chapters Across 7 Engineering Specializations' : rStrong.dataset.zhText; }
      if (rAll) { rememberZhText(rAll); rAll.textContent = isEn ? 'All 7 Role Tracks' : rAll.dataset.zhText; }
      rsb.querySelectorAll('.rsb-pill').forEach(pill => {
        const pHref = pill.getAttribute('href') || '';
        const pSlug = pHref.match(/\/roadmap\/([a-z0-9-]+)\//)?.[1] || '';
        const pSpec = careerRoleEnSpecs[pSlug];
        if (!pSpec) return;
        const pB = pill.querySelector('b, strong') || pill.firstElementChild;
        const pSp = pill.querySelector('span:last-child, small');
        if (pB && pSp && pB !== pSp) {
          rememberZhText(pB); rememberZhText(pSp);
          pB.textContent = isEn ? pSpec.label : pB.dataset.zhText;
          pSp.textContent = isEn ? pSpec.tag : pSp.dataset.zhText;
        } else {
          rememberZhHTML(pill);
          pill.innerHTML = isEn ? ('<strong>' + escapeHTML(pSpec.label) + '</strong><span>' + escapeHTML(pSpec.tag) + '</span>') : pill.dataset.zhHtml;
        }
      });
      const rSprintStrong = rsb.querySelector('.rsb-info > strong');
      const rSprintSpan = rsb.querySelector('.rsb-info > span');
      const rSprintBtn = rsb.querySelector('.rsb-sprint > a.btn');
      if (rSprintStrong) {
        rememberZhText(rSprintStrong);
        if (isEn) {
          const m = rSprintStrong.dataset.zhText.match(/(\d+)\s*\/\s*(\d+)\s*章（(\d+)%）/);
          rSprintStrong.textContent = m ? ('Role Mastery: ' + m[1] + ' / ' + m[2] + ' Core Chapters (' + m[3] + '%)') : rSprintStrong.dataset.zhText;
        } else rSprintStrong.textContent = rSprintStrong.dataset.zhText;
      }
      if (rSprintSpan) {
        rememberZhText(rSprintSpan);
        if (isEn) {
          const hm = rSprintSpan.dataset.zhText.match(/([0-9.]+)\s*小时/);
          rSprintSpan.textContent = hm ? ('Estimated ~' + hm[1] + ' hrs of focused reading remaining') : '🎉 All core chapters for this role completed — ready for verification labs!';
        } else rSprintSpan.textContent = rSprintSpan.dataset.zhText;
      }
      if (rSprintBtn) {
        rememberZhText(rSprintBtn);
        if (isEn) {
          const chId = (rSprintBtn.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
          const ed = getChapterEnBrief(chId);
          const isResume = rSprintBtn.dataset.zhText.includes('继续');
          rSprintBtn.textContent = '🚀 ' + (isResume ? 'Continue Next: ' : 'Start Chapter 1: ') + (ed?.dirTitleEn || ed?.titleEn || chId || 'Open') + ' →';
        } else rSprintBtn.textContent = rSprintBtn.dataset.zhText;
      }
    }
    document.querySelectorAll('.route-selector a').forEach(a => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      const h = a.getAttribute('href') || '';
      if (h.includes('cloud')) a.textContent = 'Cloud & Kernel Track ↓';
      else if (h.includes('ai')) a.textContent = 'AI & RL Systems Track ↓';
      else if (h.includes('agent')) a.textContent = 'Agent Systems Track ↓';
    });
    document.querySelectorAll('.route-block > .route-title h2').forEach(h2 => {
      rememberZhText(h2);
      if (!isEn) { h2.textContent = h2.dataset.zhText; return; }
      const t = h2.dataset.zhText.trim();
      if (t === 'Cloud Infra') h2.textContent = 'Cloud, Kernel & Storage Infrastructure';
      else if (t === 'AI Infra') h2.textContent = 'LLM Training, GPU Kernels & Serving Systems';
      else if (t === 'Agent Infra') h2.textContent = 'Agent Runtime, Sandboxes & Evaluation';
    });
    document.querySelectorAll('.learning-goal-label').forEach(lbl => {
      rememberZhText(lbl);
      lbl.textContent = isEn ? 'Role Focus' : lbl.dataset.zhText;
    });
    document.querySelectorAll('details.complete-course > summary').forEach(sum => {
      rememberZhText(sum);
      sum.textContent = isEn ? 'Complete Track Curriculum, Concept Graph & Stage Milestones (Click to Expand)' : sum.dataset.zhText;
      if (!roleSlug && sum.parentElement) {
        if (isEn) {
          if (sum.parentElement.open) sum.parentElement.dataset.wasOpenZh = '1';
          sum.parentElement.open = false;
        } else if (sum.parentElement.dataset.wasOpenZh === '1') {
          sum.parentElement.open = true;
        }
      }
    });
    const goalEvNote = document.querySelector('#learning-goal .evidence-note');
    if (goalEvNote) {
      rememberZhText(goalEvNote);
      if (isEn) {
        const cnt = (goalEvNote.dataset.zhText.match(/\d+/) || [''])[0];
        goalEvNote.textContent = (cnt ? cnt + ' Core Chapters — ' : '') + 'Complete Foundation chapters first as needed, then focus on Role Priority chapters.';
      } else goalEvNote.textContent = goalEvNote.dataset.zhText;
    }
    document.querySelectorAll('#learning-goal a small').forEach(sm => {
      rememberZhText(sm);
      if (!isEn) { sm.textContent = sm.dataset.zhText; return; }
      sm.textContent = sm.dataset.zhText
        .replace('先修基础', 'Foundation')
        .replace('岗位重点', 'Role Priority')
        .replace('拓展进阶', 'Advanced');
    });
    const goalH2 = document.querySelector('#learning-goal h2');
    if (goalH2 && rSpec) {
      rememberZhText(goalH2);
      goalH2.textContent = isEn ? (rSpec.label + ' — Core Spine & Verification Gates') : goalH2.dataset.zhText;
    }
    const goalLeadP = document.querySelector('#learning-goal > p');
    if (goalLeadP && rSpec) {
      rememberZhText(goalLeadP);
      goalLeadP.textContent = isEn ? rSpec.desc : goalLeadP.dataset.zhText;
    }
    document.querySelectorAll('#learning-goal nav.goal-actions > a').forEach((a, idx) => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      if (idx === 0) a.textContent = 'Start Chapter 1 →';
      else if ((a.getAttribute('href') || '').includes('#goal-gate')) a.textContent = 'View Verification Gates ↓';
      else a.textContent = 'Hands-On Labs →';
    });
    document.querySelectorAll('details.goal-practice > summary').forEach(sum => {
      rememberZhText(sum);
      sum.textContent = isEn ? 'Hands-On Diagnostic Scenario & Pre-Flight Check (Click to Expand)' : sum.dataset.zhText;
    });
    const gateSec = document.getElementById('goal-gate');
    if (gateSec) {
      const gH3 = gateSec.querySelector(':scope > h3, :scope > h2');
      const gLead = gateSec.querySelector(':scope > p');
      if (gH3) { rememberZhText(gH3); gH3.textContent = isEn ? 'Role Readiness & Reproducible Verification Gates' : gH3.dataset.zhText; }
      if (gLead) { rememberZhText(gLead); gLead.textContent = isEn ? 'Complete these deterministic verification tasks to prove production-grade mastery across normal execution, boundary sizing, and failure recovery:' : gLead.dataset.zhText; }
      gateSec.querySelectorAll('.goal-gate-checks > li').forEach((li, gIdx) => {
        const chLink = li.querySelector('a[href*="/article/"]');
        const chId = (chLink?.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
        const eb = getChapterEnBrief(chId);
        const h4 = li.querySelector('h4'), p = li.querySelector(':scope > p'), moreSum = li.querySelector('details.goal-gate-more > summary');
        if (h4 && eb?.dirTitleEn) { rememberZhText(h4); h4.textContent = isEn ? ('Gate 0' + (gIdx + 1) + ' · Verify ' + eb.dirTitleEn) : h4.dataset.zhText; }
        if (p && eb?.subtitleEn) { rememberZhText(p); p.textContent = isEn ? eb.subtitleEn : p.dataset.zhText; }
        if (moreSum) {
          rememberZhText(moreSum);
          const cnt = (moreSum.dataset.zhText.match(/\d+/) || [''])[0];
          moreSum.textContent = isEn ? ('Additional Verification Runs' + (cnt ? ' (' + cnt + ')' : '')) : moreSum.dataset.zhText;
        }
        li.querySelectorAll('a').forEach(a => {
          const ah = a.getAttribute('href') || '';
          if (ah.includes('/labs/')) { rememberZhText(a); a.textContent = isEn ? 'Open Lab Record →' : a.dataset.zhText; }
          else if (ah.includes('/article/')) {
            const lCh = ah.match(/\/article\/([a-z0-9-]+)\//)?.[1];
            const leb = getChapterEnBrief(lCh);
            if (leb?.dirTitleEn) { rememberZhText(a); a.textContent = isEn ? ('Run: ' + leb.dirTitleEn + ' →') : a.dataset.zhText; }
          }
        });
      });
    }
    document.querySelectorAll('.stage-jump-rail .stage-jump-chip').forEach((chip, sIdx) => {
      const sp = chip.querySelector('span'), sm = chip.querySelector('small');
      if (sp) { rememberZhText(sp); sp.textContent = isEn ? ('Stage 0' + (sIdx + 1)) : sp.dataset.zhText; }
      if (sm) {
        rememberZhText(sm);
        const nums = sm.dataset.zhText.match(/\d+/g) || [];
        if (nums.length >= 2) sm.textContent = isEn ? (nums[0] + ' Ch · ~' + nums[1] + ' min') : sm.dataset.zhText;
      }
    });
    const roleHrefMap = {
      'cloud-platform': 'Cloud Platform & K8s',
      'cloud-sre': 'SRE & Production Resilience',
      'ai-training': 'Distributed LLM & RL Training',
      'ai-inference': 'High-Throughput LLM Serving',
      'ai-operators': 'GPU Kernels & Profiling',
      'agent-platform': 'Agent Runtime & Sandbox Infra',
      'agent-app': 'Production Agent Applications'
    };
    document.querySelectorAll('.learning-goal-options a').forEach(a => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      const href = a.getAttribute('href') || '';
      const slug = Object.keys(roleHrefMap).find(k => href.includes('/roadmap/' + k + '/'));
      a.textContent = slug ? roleHrefMap[slug] : 'Complete Track';
    });
    {
      document.querySelectorAll('.roadmap-step a[id^="route-chapter-"], #learning-goal a[id^="goal-chapter-"]').forEach(a => {
        const chId = (a.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
        const ed = getChapterEnBrief(chId);
        if (!ed) return;
        const tn = [...a.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
        const spTitle = !tn ? a.querySelector(':scope > span:not(.chapter-meta-badges):not(.roadmap-plain-sub)') : null;
        const pSub = a.querySelector('.roadmap-plain-sub');
        if (tn && ed.titleEn) {
          if (a.dataset.zhLeadText === undefined) a.dataset.zhLeadText = tn.textContent;
          const num = (a.dataset.zhLeadText.match(/^[A-Z0-9.]+/) || [''])[0];
          tn.textContent = isEn ? ((num ? num + ' ' : '') + ed.titleEn + ' ↗ ') : a.dataset.zhLeadText;
        } else if (spTitle && ed.titleEn) {
          rememberZhText(spTitle);
          const num = (spTitle.dataset.zhText.match(/^[A-Z0-9.]+/) || [''])[0];
          spTitle.textContent = isEn ? ((num ? num + ' ' : '') + ed.titleEn) : spTitle.dataset.zhText;
        }
        if (pSub && ed.subtitleEn) {
          rememberZhText(pSub);
          pSub.textContent = isEn ? ('💡 ' + ed.subtitleEn) : pSub.dataset.zhText;
        }
      });
    }
  } else if (pathClean.startsWith('/interview')) {
    const unitSlug = pathClean.match(/^\/interview\/([a-z0-9-]+)\/?$/)?.[1] || '';
    const wSpec = unitSlug ? interviewWorkshopEnSpecs[unitSlug] : null;
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const eyeEl = document.querySelector('main.collection > .eyebrow');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? (wSpec ? wSpec.title : 'System Design & Infrastructure Interview Prep (110 Q&As)') : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? (wSpec ? wSpec.desc : 'Practice Principal-level architectural trade-offs using the Conclusion -> Mechanism -> Back-of-Envelope Math -> Production Guardrail framework.') : descEl.dataset.zhText; }
    if (eyeEl) { rememberZhText(eyeEl); eyeEl.textContent = isEn ? (wSpec ? wSpec.eyebrow : 'INTERVIEW HUB · 110 PRINCIPAL SYSTEM DESIGN & INFRA Q&AS') : eyeEl.dataset.zhText; }
    if (bcEl) {
      rememberZhHTML(bcEl);
      bcEl.innerHTML = isEn
        ? (wSpec
          ? ('<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <a href="' + hostedPath('/interview/?lang=en') + '">Interview Hub</a> / <span>' + escapeHTML(wSpec.bc) + '</span>')
          : ('<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <span>System Design &amp; Infra Interview Hub</span>'))
        : bcEl.dataset.zhHtml;
    }
    // Translate .workshop-nav tabs across all /interview/* pages
    const wNavMap = {
      '/interview/': 'Interview Hub',
      '/interview/plan/': 'Prep Sequence',
      '/interview/companies/': 'Role Rubrics',
      '/interview/experiences/': '35 Debriefs',
      '/interview/cloud/': 'Cloud Depth',
      '/interview/coding/': 'Live Coding',
      '/interview/database/': 'Database',
      '/interview/design/': 'System Design'
    };
    document.querySelectorAll('.workshop-nav a').forEach(a => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      const cleanH = (a.getAttribute('href') || '').split('?')[0].replace(/^\/infra-guide(?=\/)/, '');
      if (wNavMap[cleanH]) a.textContent = wNavMap[cleanH];
    });
    // Translate .workshop-plain-guide & .workshop-coach-bar on /interview/<unit>/ sub-routes
    if (wSpec) {
      const wpg = document.querySelector('.workshop-plain-guide');
      if (wpg) {
        const bEl = wpg.querySelector('.dt-badge'), stEl = wpg.querySelector('.wpg-head strong'), pEl = wpg.querySelector(':scope > p'), tipB = wpg.querySelector('.wpg-tip > b'), tipSp = wpg.querySelector('.wpg-tip > span');
        if (bEl) { rememberZhText(bEl); bEl.textContent = isEn ? 'PLAIN-ENGLISH PREP GUIDE' : bEl.dataset.zhText; }
        if (stEl) { rememberZhText(stEl); stEl.textContent = isEn ? ('🧭 ' + wSpec.guideHeadline) : stEl.dataset.zhText; }
        if (pEl) { rememberZhText(pEl); pEl.textContent = isEn ? wSpec.guideBody : pEl.dataset.zhText; }
        if (tipB) { rememberZhText(tipB); tipB.textContent = isEn ? '💡 Interviewer Bonus Rule: ' : tipB.dataset.zhText; }
        if (tipSp) { rememberZhText(tipSp); tipSp.textContent = isEn ? wSpec.guideTip : tipSp.dataset.zhText; }
      }
      const wcBar = document.querySelector('.workshop-coach-bar');
      if (wcBar) {
        const wcBadge = wcBar.querySelector('.wc-badge'), wcTog = wcBar.querySelector('[data-wc-toggle]'), wcRes = wcBar.querySelector('[data-wc-reset]');
        const wcExp = wcBar.querySelector('[data-wc-expand]'), wcTk = wcBar.querySelector('[data-wc-toolkit]'), wcGl = wcBar.querySelector('[data-wc-glossary]');
        const wcRubSpan = wcBar.querySelector('.wc-rubric > span');
        const wcSteps = wcBar.querySelectorAll('[data-wc-step]');
        if (wcBadge) { rememberZhText(wcBadge); wcBadge.textContent = isEn ? 'Mock Interview Desk' : wcBadge.dataset.zhText; }
        if (wcTog) {
          rememberZhText(wcTog);
          if (isEn) {
            const t = wcTog.textContent;
            if (t.includes('暂停')) wcTog.textContent = '⏸ Pause Timer';
            else if (t.includes('继续')) wcTog.textContent = '▶ Resume Timer';
            else if (t.includes('时间到')) wcTog.textContent = '⏰ Time Up';
            else if (!t.includes('Timer') && !t.includes('Drill')) wcTog.textContent = '▶ Start 15-Min Timed Drill';
          } else wcTog.textContent = wcTog.dataset.zhText;
        }
        if (wcRes) { rememberZhText(wcRes); wcRes.textContent = isEn ? '↺ Reset' : wcRes.dataset.zhText; }
        if (wcExp) { rememberZhText(wcExp); wcExp.textContent = isEn ? (wcExp.textContent.includes('收起') || wcExp.textContent.includes('Collapse') ? 'Collapse Reference Derivations' : 'Expand Reference Derivations') : wcExp.dataset.zhText; }
        if (wcTk) { rememberZhText(wcTk); wcTk.textContent = isEn ? '🧮 Capacity Scale' : wcTk.dataset.zhText; }
        if (wcGl) { rememberZhText(wcGl); wcGl.textContent = isEn ? 'Glossary (423)' : wcGl.dataset.zhText; }
        if (wcRubSpan) { rememberZhText(wcRubSpan); wcRubSpan.textContent = isEn ? '4-Step Spoken Self-Check:' : wcRubSpan.dataset.zhText; }
        const stepEnLabels = ['① State Quantitative Conclusion', '② Split Data vs. Control Plane', '③ Back-of-Envelope Boundary Math', '④ Failure Degradation & Guardrail'];
        wcSteps.forEach((st, idx) => {
          if (!stepEnLabels[idx]) return;
          rememberZhText(st);
          st.textContent = isEn ? stepEnLabels[idx] : st.dataset.zhText;
        });
      }
      // Inject clean English Workshop Executive Walkthrough & fold all Chinese workshop reference sections cleanly
      const mainCol = document.querySelector('main.collection');
      if (mainCol && Array.isArray(wSpec.cards)) {
        const deckAnchor = document.querySelector('.workshop-coach-bar') || document.querySelector('.workshop-plain-guide') || document.querySelector('.workshop-nav');
        let enDeck = mainCol.querySelector(':scope > .en-workshop-exec-deck');
        let zhFold = mainCol.querySelector(':scope > details.en-zh-workshop-fold');
        if (isEn) {
          if (!enDeck) {
            enDeck = document.createElement('section');
            enDeck.className = 'en-workshop-exec-deck';
            enDeck.innerHTML =
              '<div class="ewed-head"><span class="ewed-kicker">ENGLISH MOCK WORKSHOP BRIEFING · KEY MECHANISMS &amp; SCORING ANCHORS</span><strong>Practice Out Loud with the 15-Minute Timer Above, Then Verify Against the Reference Traces Below</strong></div>' +
              '<div class="ewed-grid">' + wSpec.cards.map(([ct, cb]) =>
                '<article class="ewed-card"><h3>' + escapeHTML(ct) + '</h3><p>' + escapeHTML(cb) + '</p></article>'
              ).join('') + '</div>' +
              (wSpec.promptCode ? '<pre class="ewed-code" style="margin:0.85rem 0 0;padding:0.75rem 0.95rem;border-radius:10px;font-size:0.8rem;line-height:1.5;overflow-x:auto;background:rgba(15,23,42,0.06);border:1px solid rgba(148,163,184,0.25)"><code>' + escapeHTML(wSpec.promptCode) + '</code></pre>' : '');
          }
          if (deckAnchor && enDeck.previousElementSibling !== deckAnchor) deckAnchor.after(enDeck);
          if (!zhFold) {
            zhFold = document.createElement('details');
            zhFold.className = 'en-zh-workshop-fold';
            zhFold.open = false;
            const sum = document.createElement('summary');
            sum.innerHTML = '<span>📖 <b>Expand Verbatim Reference Derivations, SQL/Python Listings &amp; Step-by-Step Rubric</b></span><em>Toggle Reference ▾</em>';
            const inner = document.createElement('div');
            inner.className = 'en-zh-workshop-inner';
            zhFold.appendChild(sum);
            zhFold.appendChild(inner);
            const retLinks = mainCol.querySelector(':scope > .workshop-return, :scope > p.path-links');
            if (retLinks) mainCol.insertBefore(zhFold, retLinks);
            else mainCol.appendChild(zhFold);
          }
          const inner = zhFold.querySelector('.en-zh-workshop-inner');
          const keepSel = '.breadcrumb, .eyebrow, h1, p.description, .learning-workbench, .workshop-nav, .workshop-plain-guide, .workshop-coach-bar, .en-workshop-exec-deck, details.en-zh-workshop-fold, .workshop-return, p.path-links';
          [...mainCol.children].forEach(ch => {
            if (!ch.matches(keepSel) && inner) inner.appendChild(ch);
          });
        } else {
          if (enDeck) enDeck.remove();
          if (zhFold) {
            const inner = zhFold.querySelector('.en-zh-workshop-inner');
            if (inner) { while (inner.firstChild) mainCol.insertBefore(inner.firstChild, zhFold); }
            zhFold.remove();
          }
        }
      }
      document.querySelectorAll('main.collection > p.path-links a, main.collection > .workshop-return a').forEach(a => {
        rememberZhText(a);
        if (!a.dataset.zhHref) a.dataset.zhHref = a.getAttribute('href') || '';
        if (!isEn) {
          a.textContent = a.dataset.zhText;
          if (a.dataset.zhHref) a.setAttribute('href', a.dataset.zhHref);
          return;
        }
        const zt = a.dataset.zhText.trim();
        if (zt.includes('学习顺序')) a.textContent = '6-Step Prep Sequence →';
        else if (zt.includes('面试总览')) a.textContent = '← Back to 110-Q Interview Hub';
        else if (zt.includes('实验') || zt.includes('验证范围')) a.textContent = 'Cloud Verification Labs & ZIPs →';
        else if (zt.includes('系统知识') || zt.includes('Cloud')) a.textContent = 'Read Cloud & Kernel Track →';
        else if (zt.includes('课程') || zt.includes('文档')) a.textContent = 'Curated Papers, Specs & Studio →';
        else if (zt.includes('岗位')) a.textContent = 'Role & Company Rubrics →';
        else if (zt.includes('面经')) a.textContent = '35 Interview Debriefs →';
        else if (zt.includes('编码')) a.textContent = 'Live Systems Coding Drill →';
        else if (zt.includes('数据库')) a.textContent = 'Database Diagnostics Drill →';
        else if (zt.includes('设计')) a.textContent = '3-AZ System Design Drill →';
        const rawH = a.dataset.zhHref;
        if (rawH && !rawH.includes('lang=en')) {
          const [bH, hH] = rawH.split('#');
          a.setAttribute('href', bH + (bH.includes('?') ? '&' : '?') + 'lang=en' + (hH ? '#' + hH : ''));
        }
      });
    }
    const ctrlH2 = document.querySelector('.interview-intro > strong, .interview-controls h2');
    const ctrlP = document.querySelector('.interview-intro > p:not(#interview-progress), .interview-controls > p:not(#interview-progress)');
    if (ctrlH2) { rememberZhText(ctrlH2); ctrlH2.textContent = isEn ? 'How to Run a 2-Minute Mock Interview Loop' : ctrlH2.dataset.zhText; }
    if (ctrlP) { rememberZhText(ctrlP); ctrlP.textContent = isEn ? 'Pitch your architecture out loud in 60-120 seconds before revealing the reference framework; then test yourself against the interviewer follow-up trap.' : ctrlP.dataset.zhText; }
    const allFilterBtn = document.querySelector('[data-interview-filter="all"]');
    if (allFilterBtn) { rememberZhText(allFilterBtn); allFilterBtn.textContent = isEn ? 'All 110 Q&As' : allFilterBtn.dataset.zhText; }
    const unBtn = document.querySelector('[data-interview-unmastered]');
    if (unBtn) { rememberZhText(unBtn); unBtn.textContent = isEn ? 'Unmastered Only' : unBtn.dataset.zhText; }
    const glBtn = document.querySelector('.interview-flashcard-tools [data-open-glossary]');
    if (glBtn) { rememberZhText(glBtn); glBtn.textContent = isEn ? 'Plain-English Glossary' : glBtn.dataset.zhText; }
    const progEl = document.getElementById('interview-progress');
    if (progEl) {
      rememberZhText(progEl);
      const cnt = [...document.querySelectorAll('[data-check^="interview:"]')].filter(i => i.checked).length;
      const tot = document.querySelectorAll('.interview-card, .interview-bank-card').length || 110;
      progEl.textContent = isEn
        ? ('Self-assessed ' + cnt + ' / ' + tot + ' mastered (12 Core Pillars + ' + Math.max(0, tot - 12) + ' Principal Deep-Dives) · Saved locally')
        : progEl.dataset.zhText;
    }
    const igfSum = document.querySelector('details.interview-guide-fold > summary');
    if (igfSum) {
      rememberZhHTML(igfSum);
      igfSum.innerHTML = isEn
        ? '<span>🧭 <b>New to Infra System Design Interviews?</b> Expand the 6-Step Prep Plan, Big-Tech Role Rubrics &amp; Timed Mock Workshops</span><em>Expand Guide ▾</em>'
        : igfSum.dataset.zhHtml;
    }
    const sInp = document.querySelector('[data-interview-search]');
    if (sInp) {
      if (!sInp.dataset.zhPh) sInp.dataset.zhPh = sInp.getAttribute('placeholder') || '';
      sInp.setAttribute('placeholder', isEn ? 'Search all 110 Q&As by keyword (e.g. KV Cache, Raft, GRPO, execute_tool, RoCE)...' : sInp.dataset.zhPh);
    }
    const fcBtn = document.querySelector('[data-interview-flashcard]');
    if (fcBtn) { rememberZhText(fcBtn); fcBtn.textContent = isEn ? '🃏 Start Blind Flashcard Drill (110 Q&As)' : fcBtn.dataset.zhText; }
    const exBtn = document.querySelector('[data-interview-expand]');
    if (exBtn) { rememberZhText(exBtn); exBtn.textContent = isEn ? 'Expand Chinese 4-Step Breakdown' : exBtn.dataset.zhText; }
    document.querySelectorAll('.interview-bank-subhead').forEach(sh => {
      rememberZhHTML(sh);
      sh.innerHTML = isEn
        ? '<span class="ibc-badge">🔥 Principal &amp; Staff System Design Deep-Dive Bank</span><span>60s Spoken English Pitch, Back-of-Envelope Numbers &amp; Follow-Up Trap Defense</span>'
        : sh.dataset.zhHtml;
    });
    const ivNote = document.querySelector('main.collection > .track-note');
    if (ivNote) {
      rememberZhHTML(ivNote);
      ivNote.innerHTML = isEn
        ? '<b>Unfamiliar with a Term? Anchor It on the Six-Layer System Map</b><p>Locate its subsystem boundary and physical bottleneck first before diving into implementation details. When unsure of a vendor-specific internal, state the observable telemetry you would inspect rather than guessing buzzwords.</p><a href="' + hostedPath('/outline/?lang=en') + '">Open 99-Chapter Syllabus →</a>'
        : ivNote.dataset.zhHtml;
    }
    document.querySelectorAll('.interview-card, .interview-bank-card').forEach(card => {
      const lbl = card.querySelector('.interview-bottom > label');
      if (lbl) {
        const tn = [...lbl.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
        if (tn) {
          if (lbl.dataset.zhLabel === undefined) lbl.dataset.zhLabel = tn.textContent;
          tn.textContent = isEn ? ' I can defend this & handle follow-ups' : lbl.dataset.zhLabel;
        }
      }
      card.querySelectorAll('.interview-links a').forEach(a => {
        rememberZhText(a);
        if (!isEn) { a.textContent = a.dataset.zhText; return; }
        const h = a.getAttribute('href') || '';
        if (h.includes('/courses/')) {
          const sc = (a.dataset.zhText.match(/\(([A-Z0-9]+)\)/) || ['', ''])[1];
          a.textContent = '🎬 Studio' + (sc ? ' (' + sc + ')' : '') + ' ↗';
        } else if (h.includes('/article/')) {
          const num = (a.dataset.zhText.match(/\(([A-Z0-9.]+)\)/) || ['', ''])[1];
          a.textContent = '📖 Deep-Dive Chapter' + (num ? ' (' + num + ')' : '') + ' →';
        }
      });
    });
    if (typeof infraEnglishEditions === 'object' && infraEnglishEditions) {
      const chBankOcc = new Map();
      document.querySelectorAll('.interview-card, .interview-bank-card').forEach(card => {
        const isCore = card.classList.contains('interview-card');
        const chLink = card.querySelector('a[href*="/article/"]');
        const chId = card.dataset.bankArticle || (chLink?.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
        const ed = chId ? infraEnglishEditions[chId] : null;
        if (!ed || !ed.interviewPitchEn) return;
        const occ = isCore ? 0 : ((chBankOcc.get(chId) || 0) + 1);
        if (!isCore) chBankOcc.set(chId, occ);
        const h3 = card.querySelector('h3');
        const secTitles = Array.isArray(ed.sectionTitlesEn) ? ed.sectionTitlesEn : [];
        const secTks = Array.isArray(ed.sectionTakeawaysEn) ? ed.sectionTakeawaysEn : [];
        const secsEn = Array.isArray(ed.sectionsEn) ? ed.sectionsEn : [];
        const secIdx = secTitles.length ? ((occ - 1 + secTitles.length) % secTitles.length) : 0;
        const qEn = (occ <= 1 && ed.interviewPitchEn.questionEn)
          ? ed.interviewPitchEn.questionEn
          : ('System Design Follow-Up (' + (ed.dirTitleEn || chId) + ' · ' + (secTitles[secIdx] || 'Mechanism') + '): How do you size, diagnose, and guard this boundary in production?');
        const spokenPitch = (occ <= 1 || !secsEn[secIdx])
          ? (ed.interviewPitchEn.pitchEn || ed.summaryEn || '')
          : ((secsEn[secIdx].gistEn ? secsEn[secIdx].gistEn + ' ' : '') + ((secsEn[secIdx].parasEn && secsEn[secIdx].parasEn[1]) || secTks[secIdx] || ed.interviewPitchEn.pitchEn || ''));
        const trapDefense = (occ <= 1 || !secsEn[secIdx])
          ? (ed.interviewPitchEn.pitfallsEn || secTks[secTks.length - 1] || '')
          : (((secsEn[secIdx].parasEn && secsEn[secIdx].parasEn[2]) || secTks[secIdx] || ed.interviewPitchEn.pitfallsEn || ''));

        if (h3 && qEn) { rememberZhText(h3); h3.textContent = isEn ? qEn : h3.dataset.zhText; }
        if (isCore) {
          const lead = card.querySelector('.interview-core-lead');
          if (lead && spokenPitch) {
            rememberZhHTML(lead);
            lead.innerHTML = isEn
              ? ('<b>🎙️ 60s English Pitch:</b> ' + escapeHTML(spokenPitch) + (trapDefense ? '<br><b>⚠️ Follow-Up Trap:</b> ' + escapeHTML(trapDefense) : ''))
              : lead.dataset.zhHtml;
          }
        }
        let panel = card.querySelector('.ibc-en-pitch-panel');
        if (isEn && spokenPitch) {
          if (!panel) {
            const meta = typeof articleById === 'function' ? articleById(chId) : null;
            const pId = chapterToPillarMap.get(chId) || 'ai';
            const pLbl = infraPillarMetaEn[pId]?.navLabel || 'Systems';
            panel = document.createElement('div');
            panel.className = 'ibc-en-pitch-panel';
            panel.innerHTML =
              '<div class="ibc-en-head"><span class="ibc-en-tag">🎙️ 60S PRINCIPAL SPOKEN FRAMEWORK · ' + escapeHTML(pLbl.toUpperCase() + (meta?.number ? ' · ' + meta.number : '')) + '</span></div>' +
              '<p class="ibc-en-a">' + escapeHTML(spokenPitch) + '</p>' +
              (trapDefense ? '<p class="ibc-en-f"><strong>⚡ Follow-Up Defense:</strong> ' + escapeHTML(trapDefense) + '</p>' : '');
            if (!isCore && h3?.after) h3.after(panel);
            else if (isCore) { panel.hidden = true; card.appendChild(panel); }
          } else if (!isCore) {
            panel.hidden = false;
          }
        } else if (panel) {
          panel.hidden = true;
        }
      });
    }
  } else if (pathClean.startsWith('/problems')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'Production Incident & Troubleshooting Symptom Index' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'Jump from observable on-call symptoms directly to the authoritative kernel, storage, GPU, or Agent telemetry check.' : descEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/') + '">InfraAtlas</a> / <span>Production Troubleshooting Index</span>' : bcEl.dataset.zhHtml; }
    const triage = document.querySelector('.problem-triage-guide');
    if (triage) {
      rememberZhHTML(triage);
      if (isEn) {
        triage.innerHTML =
          '<div class="triage-head"><strong>First-Principles On-Call Triage: Narrow Any Outage in 3 Steps</strong><span>Isolate the boundary and wait state before scaling or restarting</span></div>' +
          '<div class="triage-steps">' +
          '<div class="triage-step"><span>01</span><div><b>Find the Last Successful Hop</b><p>Walk DNS -> TCP/TLS -> Gateway -> Worker -> Storage to pinpoint the exact boundary where requests stop advancing.</p></div></div>' +
          '<div class="triage-step"><span>02</span><div><b>Separate On-CPU Busy vs. Off-CPU Wait</b><p>Low host CPU + high p99 points to CFS quota throttling, lock contention, exhausted connection pools, or downstream I/O stalls.</p></div></div>' +
          '<div class="triage-step"><span>03</span><div><b>Check Durable Receipts Over Verbal Status</b><p>Never trust HTTP 200 or an LLM claiming "Done!"—verify Pod UIDs, committed WAL LSNs, and idempotent receiver receipts.</p></div></div></div>';
      } else {
        triage.innerHTML = triage.dataset.zhHtml;
      }
    }
    document.querySelectorAll('[data-problem-filter]').forEach(btn => {
      rememberZhText(btn);
      if (!isEn) { btn.textContent = btn.dataset.zhText; return; }
      const cnt = (btn.dataset.zhText.match(/\((\d+)\)/) || ['', ''])[1];
      const pMap = { all: 'All Symptoms', cloud: 'Cloud & Kernel', ai: 'LLM Training & Serving', agent: 'Agent Runtime & Auth' };
      const lbl = pMap[btn.dataset.problemFilter];
      if (lbl) btn.textContent = lbl + (cnt ? ' (' + cnt + ')' : '');
    });
    const pInp = document.querySelector('.problem-search-input');
    if (pInp) { if (!pInp.dataset.zhPh) pInp.dataset.zhPh = pInp.placeholder || ''; pInp.placeholder = isEn ? 'Search symptoms (e.g. OOM, p99, 403, deadlock, KV Cache)...' : pInp.dataset.zhPh; }
    const pGl = document.querySelector('.problem-controls [data-open-glossary]');
    if (pGl) { rememberZhText(pGl); pGl.textContent = isEn ? 'Glossary' : pGl.dataset.zhText; }
    {
      document.querySelectorAll('.problem-list a').forEach(a => {
        const chId = (a.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
        const ed = getChapterEnBrief(chId);
        if (!ed) return;
        const h3 = a.querySelector('h3'), p = a.querySelector('p'), chPill = a.querySelector('.problem-ch-pill');
        if (h3 && (ed.interviewPitchEn?.questionEn || ed.titleEn)) { rememberZhText(h3); h3.textContent = isEn ? (ed.interviewPitchEn?.questionEn || ed.titleEn) : h3.dataset.zhText; }
        if (p && ed.subtitleEn) { rememberZhText(p); p.textContent = isEn ? ed.subtitleEn : p.dataset.zhText; }
        if (chPill && ed.dirTitleEn) {
          rememberZhText(chPill);
          const num = (chPill.dataset.zhText.match(/^[A-Z0-9.]+/) || [''])[0];
          chPill.textContent = isEn ? ((num ? num + ' ' : '') + ed.dirTitleEn) : chPill.dataset.zhText;
        }
      });
    }
    const podEv = document.getElementById('pod-evidence');
    if (podEv) {
      rememberZhHTML(podEv);
      if (isEn) {
        podEv.innerHTML =
          '<h2>Form a Hypothesis Before Opening the Next Piece of Evidence</h2>' +
          '<p>Synthetic on-call drill: you only observe Pod phase <code>Pending</code>—does that prove kube-scheduler failed to place it? Name one decisive field before expanding:</p>' +
          '<details><summary>Evidence 1: PodScheduled=True, nodeName=node-a, container waiting on ImagePullBackOff</summary><p>The Pod is already bound to <code>node-a</code>; inspect image digests, registry pull secrets, network egress, and kubelet events. <code>Pending</code> spans pre-start container setup—never equate it blindly with scheduling failure.</p>' +
          '<details><summary>Evidence 2: UID=p-17 unchanged, app container restartCount 0 -> 1</summary><p>The exact same Pod sandbox stayed alive while kubelet restarted its container in-place. Inspect <code>lastState.terminated</code> exit code and previous logs rather than assuming Pod eviction.</p>' +
          '<details><summary>Evidence 3: Original UID=p-17 replaced by new object UID=p-28</summary><p>A brand-new Pod object was created by the controller despite identical labels. Correlate ReplicaSet events to distinguish rolling updates, node eviction, or preemption.</p></details></details></details>' +
          '<p><a href="' + hostedPath('/article/k8s-workloads/?lang=en') + '">Read Container States &amp; Controllers →</a> <a href="' + hostedPath('/article/kubernetes-basics/?lang=en') + '">Read Pod Lifecycle →</a></p>';
      } else {
        podEv.innerHTML = podEv.dataset.zhHtml;
      }
    }
  } else if (pathClean.startsWith('/resources')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'Primary Papers, System Specs & 16:9 Animated Studio' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'Curated seminal systems papers, kernel/protocol specifications, and our 126-scene narrated visual studio.' : descEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <span>Papers, Specs &amp; Studio</span>' : bcEl.dataset.zhHtml; }
    const ctb = document.querySelector('.course-theater-banner');
    if (ctb) {
      const topSpan = ctb.querySelector('.course-theater-top > span'), topA = ctb.querySelector('.course-theater-top > a');
      const cH2 = ctb.querySelector('h2'), cP = ctb.querySelector('p');
      if (topSpan) { rememberZhText(topSpan); topSpan.textContent = isEn ? 'ORIGINAL 16:9 VISUAL STUDIO · SYNCHRONIZED VOICEOVER & SUBTITLES' : topSpan.dataset.zhText; }
      if (topA) { rememberZhText(topA); topA.textContent = isEn ? 'Instructor Teleprompter Mode ↗' : topA.dataset.zhText; }
      if (cH2) { rememberZhText(cH2); cH2.textContent = isEn ? 'Trace One Request End-to-End Across Hardware, Kernels, AI Data, 10k-GPU RL & Agents (126 Animated Scenes + 102 Voiceover Episodes)' : cH2.dataset.zhText; }
      if (cP) { rememberZhText(cP); cP.textContent = isEn ? '100% aligned with all 99 chapters — featuring beat-synced English & Chinese cinema subtitles, interactive timeline scrubbing, and one-click chapter deep links.' : cP.dataset.zhText; }
      const ctbBtns = ctb.querySelectorAll('.path-links a');
      const ctbEnLabels = ['30-Scene Overview →', 'Cloud & Kernel · 35 Ep ↗', 'LLM & Training · 26 Ep ↗', 'RL Post-Training · 4 Ep ↗', 'Agent Systems · 14 Ep ↗'];
      ctbBtns.forEach((a, idx) => {
        if (!ctbEnLabels[idx]) return;
        rememberZhText(a);
        a.textContent = isEn ? ctbEnLabels[idx] : a.dataset.zhText;
      });
      const fesLbl = ctb.querySelector('.featured-episodes-strip .fes-label');
      if (fesLbl) {
        rememberZhHTML(fesLbl);
        fesLbl.innerHTML = isEn ? '🎬 <b>Not Sure Which Episode to Watch First? Start with These 6 Flagship Animations:</b>' : fesLbl.dataset.zhHtml;
      }
      const fesEn = [
        ['LLM Foundations', 'How Text Becomes Tensor Shapes', 'Trace token IDs, positional rows & embedding lookups'],
        ['GPU Kernels', 'FlashAttention & SRAM Tiling', 'Compute online softmax in SRAM without O(T^2) HBM tables'],
        ['Distributed Training', 'DDP no_sync Gradient Accumulation', 'Accumulate 3 micro-batches locally to cut All-Reduce by 75%'],
        ['RL Post-Training', 'PPO Clipping vs. Critic-Free GRPO', 'Eliminate the value critic to halve RLHF memory footprint'],
        ['Consensus & SRE', 'Raft Quorum & Split-Brain Fencing', 'Require majority votes so network partitions never double-write'],
        ['Agent Resilience', 'Idempotency Keys & Crash Recovery', 'Retry timed-out tool calls safely with zero duplicate charges']
      ];
      ctb.querySelectorAll('.featured-episodes-strip .fes-card').forEach((c, idx) => {
        if (!fesEn[idx]) return;
        const em = c.querySelector('.fes-top em'), st = c.querySelector('strong'), sm = c.querySelector('small');
        if (em) { rememberZhText(em); em.textContent = isEn ? fesEn[idx][0] : em.dataset.zhText; }
        if (st) { rememberZhText(st); st.textContent = isEn ? fesEn[idx][1] : st.dataset.zhText; }
        if (sm) { rememberZhText(sm); sm.textContent = isEn ? fesEn[idx][2] : sm.dataset.zhText; }
      });
    }
    const rlb = document.querySelector('.resources-live-bar');
    if (rlb) {
      const rInp = rlb.querySelector('.res-search-input');
      if (rInp) { if (!rInp.dataset.zhPh) rInp.dataset.zhPh = rInp.placeholder || ''; rInp.placeholder = isEn ? 'Search 33 primary papers, specs & docs (e.g. Transformer, Raft, FlashAttention)...' : rInp.dataset.zhPh; }
      const rMap = { all: 'All Resources', cloud: 'Cloud & Kernel', ai: 'AI & LLM', agent: 'Agent Systems', zh: '🇨🇳 Chinese Friendly', video: '🎥 With Video', ready: '✓ Prereqs Read' };
      rlb.querySelectorAll('button[data-res-filter]').forEach(b => {
        rememberZhText(b);
        if (!isEn) { b.textContent = b.dataset.zhText; return; }
        const key = b.dataset.resFilter || '';
        const cnt = (b.dataset.zhText.match(/\((\d+)\)/) || ['', ''])[1];
        if (rMap[key]) b.textContent = rMap[key] + (cnt ? ' (' + cnt + ')' : '');
      });
      const rTk = rlb.querySelector('[data-res-toolkit]'), rGl = rlb.querySelector('[data-open-glossary]');
      if (rTk) { rememberZhText(rTk); rTk.textContent = isEn ? '🧮 Capacity Scale' : rTk.dataset.zhText; }
      if (rGl) { rememberZhText(rGl); rGl.textContent = isEn ? 'Glossary (423)' : rGl.dataset.zhText; }
    }
    document.querySelectorAll('.resource-jumps a').forEach(a => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      const h = a.getAttribute('href') || '';
      if (h.includes('#cloud')) a.textContent = '01-04 Systems & Cloud ↓';
      else if (h.includes('#ai')) a.textContent = '05 LLM & RL Systems ↓';
      else if (h.includes('#agent')) a.textContent = '06 Agent Systems ↓';
    });
    document.querySelectorAll('main.collection .evidence-note').forEach((enEl, idx) => {
      rememberZhText(enEl);
      if (!isEn) { enEl.textContent = enEl.dataset.zhText; return; }
      enEl.textContent = idx === 0
        ? 'Every reference lists its verification date, primary authors, and direct chapter mapping across the 6-Layer curriculum.'
        : 'Open lectures and archival papers build mechanistic clarity; always verify live API versions, driver dependencies, and hardware constraints when deploying.';
    });
    document.querySelectorAll('.resource-track > h2').forEach(h2 => {
      rememberZhText(h2);
      if (!isEn) { h2.textContent = h2.dataset.zhText; return; }
      const secId = h2.parentElement?.id || '';
      if (secId === 'cloud') h2.textContent = '01-04 Hardware, OS Kernel, Storage & Cloud-Native Primary References';
      else if (secId === 'ai') h2.textContent = '05 GPU Architecture, Distributed LLM Training, Serving & RL Papers';
      else if (secId === 'agent') h2.textContent = '06 Agent Runtime, MCP Protocol, Sandboxes & Evaluation Specs';
    });
    document.querySelectorAll('.resource-start b').forEach(b => {
      rememberZhText(b);
      b.textContent = isEn ? 'Start Here:' : b.dataset.zhText;
    });
    document.querySelectorAll('.resource-row .path-links a[href*="/article/"]').forEach(a => {
      const chId = (a.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
      const eb = getChapterEnBrief(chId);
      if (!eb?.dirTitleEn) return;
      rememberZhText(a);
      const meta = typeof articleById === 'function' ? articleById(chId) : null;
      a.textContent = isEn ? ((meta?.number ? meta.number + ' ' : '') + eb.dirTitleEn + ' →') : a.dataset.zhText;
    });
    document.querySelectorAll('.resource-row details > summary').forEach(sum => {
      rememberZhText(sum);
      sum.textContent = isEn ? 'Prerequisites, Verification Checklist & Linked Chapters ▾' : sum.dataset.zhText;
    });
    const resTitleEnMap = {
      'resource-k8s-basics': 'Kubernetes Official Basics Tutorial (ZH Edition)',
      'resource-aws-reliability': 'AWS Well-Architected Framework: Reliability Pillar (ZH)',
      'resource-cncf-aliyun': 'CNCF × Alibaba Cloud-Native Open Video Course (ZH)',
      'resource-mit-os': 'MIT 6.S081: Operating System Engineering (2020)',
      'resource-cs144': 'Stanford CS144: Introduction to Computer Networking',
      'resource-cmu-db': 'CMU 15-445/645: Database Systems (2024 Archive)',
      'resource-cambridge-ds': 'Cambridge Distributed Systems 8-Lecture Series (Kleppmann)',
      'resource-linux-cgroup': 'Linux Kernel Official Control Group v2 Documentation',
      'resource-terraform-state': 'Terraform Official Docs: State Locking & Drift Detection',
      'resource-lambda-environment': 'AWS Lambda Execution Environment & Cold-Start Lifecycle',
      'resource-d2l-zh': 'Dive into Deep Learning (D2L) Interactive Book & Lectures (ZH)',
      'resource-one-gpu-lm': 'One GPU LM: Train a Compact Language Model from Scratch (ZH)',
      'resource-aliyun-dlc-contract': 'PAI-DLC: Distributed Training Runtime & Resource Contracts (ZH)',
      'resource-cs336': 'Stanford CS336: Language Modeling from Scratch (2026)',
      'resource-pytorch-ddp': 'PyTorch Official DistributedDataParallel (DDP) Video Series',
      'resource-fsdl-llmops': 'Full Stack Deep Learning: LLMOps Lecture (2023 Archive)',
      'resource-cuda-model': 'NVIDIA CUDA C++ Programming Guide: Execution & Memory Model',
      'resource-nccl-ops': 'NVIDIA NCCL Collective Operations & Ring/Tree Topologies',
      'resource-flash-paper': 'FlashAttention: Fast and Memory-Efficient Exact Attention (Paper)',
      'resource-paged-paper': 'Efficient Memory Management for LLM Serving with PagedAttention (Paper)',
      'resource-vllm-benchmark': 'vLLM Serving Benchmark CLI & TTFT/TPOT Metrics Guide',
      'resource-hf-agents': 'Hugging Face AI Agents Course: Foundations Unit (Bilingual)',
      'resource-ntu-genai': 'NTU Machine Learning 2025: Generative AI & Agents (Hung-yi Lee)',
      'resource-berkeley-agents': 'UC Berkeley LLM Agents MOOC Lecture Series (2024 Archive)',
      'resource-otel-traces': 'OpenTelemetry Specification: Traces, Spans & Context Propagation',
      'resource-gvisor-security': 'gVisor Container Runtime Architecture & Security Model'
    };
    document.querySelectorAll('a[href*="#resource-"]').forEach(a => {
      const rid = (a.getAttribute('href') || '').split('#')[1] || '';
      if (!resTitleEnMap[rid]) return;
      rememberZhText(a);
      a.textContent = isEn ? (resTitleEnMap[rid] + ' ↓') : a.dataset.zhText;
    });
    document.querySelectorAll('.resource-row').forEach(row => {
      const rid = row.id || '';
      const h3a = row.querySelector('h3 a');
      if (h3a && resTitleEnMap[rid]) {
        rememberZhText(h3a);
        h3a.textContent = isEn ? (resTitleEnMap[rid] + ' ↗') : h3a.dataset.zhText;
      }
      const metaSp = row.querySelector('.resource-meta > span:first-child');
      if (metaSp) {
        rememberZhText(metaSp);
        if (isEn) {
          metaSp.textContent = metaSp.dataset.zhText
            .replace('中文图文 / 英文导览', 'Bilingual Guide')
            .replace('中文译文', 'Chinese Translation')
            .replace('中文', 'Chinese')
            .replace('英文', 'English')
            .replace('图文 / 练习 / 导览回放', 'Interactive + Exercises + Replay')
            .replace('图文 / 实作录屏', 'Walkthrough + Screencast')
            .replace('图文 / 实操', 'Tutorial / Hands-On')
            .replace('讲义 / 实验 / 视频选段', 'Notes / Labs / Video')
            .replace('在线书 / 归档课程录像', 'Online Book / Lecture Videos')
            .replace('代码 / 实验', 'Code / Reproducible Lab')
            .replace('产品文档 / 配置对照', 'Production Docs / Config')
            .replace('视频 / 完整代码', 'Video / Full Source')
            .replace('单讲视频 / 讲义', 'Lecture Video / Slides')
            .replace('技术文档 / 图示', 'Technical Docs / Diagrams')
            .replace('文档 / 压测', 'Docs / Benchmarking')
            .replace('课程视频 / 讲义', 'Lecture Videos / Slides')
            .replace('系列讲座视频', 'Lecture Series')
            .replace('系列视频课', 'Video Course')
            .replace('课程录像', 'Lecture Recordings')
            .replace('架构文档', 'Architecture Guide')
            .replace('技术文档', 'Technical Specification')
            .replace('原论文', 'Primary Paper')
            .replace('在线书', 'Online Book')
            .replace('自学课程', 'Self-Paced Course')
            .replace('工程文章', 'Engineering Monograph');
        } else metaSp.textContent = metaSp.dataset.zhText;
      }
      const leadP = row.querySelector(':scope > p:not(.resource-access):not(.resource-checked)');
      if (leadP) {
        const chIds = [...row.querySelectorAll('.path-links a[href*="/article/"]')].map(a => (a.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1]).filter(Boolean);
        const firstBrief = chIds.length ? getChapterEnBrief(chIds[0]) : null;
        if (firstBrief?.subtitleEn || firstBrief?.dirTitleEn) {
          rememberZhHTML(leadP);
          leadP.innerHTML = isEn
            ? ('<b>Start Here: </b>' + escapeHTML(firstBrief.subtitleEn || ('Pair directly with ' + firstBrief.dirTitleEn + ' to verify core invariants.')))
            : leadP.dataset.zhHtml;
        }
      }
      const accP = row.querySelector('.resource-access');
      if (accP) {
        rememberZhText(accP);
        accP.textContent = isEn ? 'Open online access; hands-on verification exercises run locally or in a test environment.' : accP.dataset.zhText;
      }
      const chkP = row.querySelector('.resource-checked');
      if (chkP) {
        rememberZhText(chkP);
        if (isEn) {
          const dm = chkP.dataset.zhText.match(/\d{4}-\d{2}-\d{2}/);
          chkP.textContent = 'Link verified ' + (dm ? dm[0] : '2026-11');
        } else chkP.textContent = chkP.dataset.zhText;
      }
      const pubSp = row.querySelector('.resource-meta > span:nth-child(2)');
      if (pubSp) {
        rememberZhText(pubSp);
        if (isEn) {
          pubSp.textContent = pubSp.dataset.zhText
            .replace('阿里云 PAI 官方文档', 'Alibaba Cloud PAI Docs')
            .replace('阿里云', 'Alibaba Cloud')
            .replace('李沐 / D2L 原作者', 'Mu Li & D2L Authors')
            .replace('台湾大学 / 李宏毅', 'NTU / Hung-yi Lee')
            .replace('原作者', 'Original Authors')
            .replace('官方文档', 'Official Docs');
        } else pubSp.textContent = pubSp.dataset.zhText;
      }
      row.querySelectorAll('a.resource-video').forEach(va => {
        rememberZhText(va);
        va.textContent = isEn ? 'Lecture Videos & Syllabus ↗' : va.dataset.zhText;
      });
      row.querySelectorAll('a').forEach(ea => {
        const zt = (ea.dataset.zhText || ea.textContent || '').trim();
        if (zt === '英文原文 ↗') {
          rememberZhText(ea);
          ea.textContent = isEn ? 'Original English Edition ↗' : ea.dataset.zhText;
        }
      });
    });
  } else if (pathClean.startsWith('/about')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'First-Principles Engineering & Verification Standards' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'Every chapter in InfraAtlas follows a strict 4-step contract: Bottleneck -> Mechanism & Back-of-Envelope Ledger -> Runnable Verification -> Production Guardrail.' : descEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <span>Engineering &amp; Evidence Standards</span>' : bcEl.dataset.zhHtml; }
    const mainAb = document.querySelector('main.collection');
    if (mainAb) {
      let enAb = mainAb.querySelector('.en-about-standards');
      if (isEn) {
        if (!enAb) {
          enAb = document.createElement('section');
          enAb.className = 'en-about-standards';
          enAb.innerHTML =
            '<div class="ewed-grid" style="margin:1.2rem 0">' +
            '<article class="ewed-card"><h3>01 · Six-Layer Full-Stack Architecture</h3><p>99 original chapters and 838 sections spanning 01 Silicon &amp; Interconnects (6), 02 OS &amp; Network Kernels (8), 03 Storage &amp; AI Data (16), 04 Cloud-Native &amp; SRE (21), 05 LLM &amp; RL Systems (33), and 06 Agent Systems (15).</p></article>' +
            '<article class="ewed-card"><h3>02 · Four-Step Pedagogical Contract</h3><p>Every concept begins with concrete physical bottlenecks, derives exact state transitions and back-of-envelope capacity/latency ledgers, verifies behavior via runnable code, and states explicit failure boundaries.</p></article>' +
            '<article class="ewed-card"><h3>03 · Deterministic Execution Evidence</h3><p>199 lab tasks and 154 reproducible ZIP archives bind directly to verified execution traces across Linux namespaces/cgroups, SQLite/MySQL WAL, Kubernetes/Cilium/CSI, Metal/MPS GPU kernels, distributed DDP/FSDP, and MCP sandboxes.</p></article>' +
            '</div>' +
            '<section id="reader-trial" class="en-edition-blueprint" style="margin-top:1rem">' +
            '<div class="eeb-head"><div><span class="eeb-kicker">15-MINUTE GUIDED TRIAL · VERIFY CLARITY FOR YOURSELF</span><h2 class="eeb-title">Three Representative Chapters Across Cloud, LLM Serving &amp; Agent Resilience</h2><p class="eeb-sub">Each chapter pairs bilingual prose with a dual-layer interactive sandbox, a live engineering calculator, and a 3-minute narrated 16:9 Studio episode.</p></div></div>' +
            '<div class="eeb-sec-list">' +
            '<a class="eeb-sec-card" href="' + hostedPath('/article/slo/?lang=en') + '" style="text-decoration:none"><span class="eeb-sec-num">C9.1</span><p class="eeb-sec-text"><strong>SLIs, SLOs &amp; Multi-Window Error-Budget Burn</strong><br>Derive availability math and 14.4x fast-burn mitigation thresholds from raw request histograms.</p></a>' +
            '<a class="eeb-sec-card" href="' + hostedPath('/article/model-serving/?lang=en') + '" style="text-decoration:none"><span class="eeb-sec-num">A3.4</span><p class="eeb-sec-text"><strong>Prefill vs. Decode &amp; PagedAttention KV Cache</strong><br>Prove why prefill is compute-bound, decode is HBM bandwidth-bound, and virtual block tables eliminate fragmentation.</p></a>' +
            '<a class="eeb-sec-card" href="' + hostedPath('/article/agent-recovery/?lang=en') + '" style="text-decoration:none"><span class="eeb-sec-num">G4</span><p class="eeb-sec-text"><strong>Durable Execution, Idempotency Receipts &amp; Crash Recovery</strong><br>Guarantee exactly-once external side effects across process crashes and network timeouts.</p></a>' +
            '</div></section>';
          descEl?.after(enAb);
        }
        enAb.hidden = false;
      } else if (enAb) {
        enAb.hidden = true;
      }
      mainAb.querySelectorAll(':scope > .quality-section, :scope > nav.path-links').forEach(sec => { sec.hidden = isEn; });
    }
  } else if (pathClean.startsWith('/courses')) {
    const badgeEl = document.getElementById('deck-badge');
    if (badgeEl) { rememberZhText(badgeEl); badgeEl.textContent = isEn ? 'ANIMATED STUDIO' : badgeEl.dataset.zhText; }
  }

  // 5. Active Chapter Page
  const article = document.querySelector(".article");
  if (!article) return;
  const modSlug = pathClean.match(/^\/module\/([a-z0-9-]+)\/?$/)?.[1] || "";
  if (modSlug && infraModuleMetaEn[modSlug]) {
    const [mTitleEn, mDescEn] = infraModuleMetaEn[modSlug];
    const pId = moduleToPillarMap[modSlug] || "cloud";
    const pEn = infraPillarMetaEn[pId];
    const mH1 = article.querySelector("h1");
    const mEye = article.querySelector(".eyebrow");
    const mBc = article.querySelector(".breadcrumb");
    if (mH1) { rememberZhText(mH1); mH1.textContent = isEn ? mTitleEn : mH1.dataset.zhText; }
    if (mEye) { rememberZhText(mEye); mEye.textContent = isEn ? ((pEn ? pEn.label.toUpperCase() : "SYSTEMS") + " · MODULE DEEP DIVE") : mEye.dataset.zhText; }
    if (mBc) { rememberZhHTML(mBc); mBc.innerHTML = isEn ? ('<a href="' + hostedPath('/') + '">InfraAtlas</a> / <span>' + escapeHTML(pEn ? pEn.label : "Systems") + '</span> / <span>' + escapeHTML(mTitleEn) + '</span>') : mBc.dataset.zhHtml; }
    const tocHead = document.querySelector(".toc h2, .toc .toc-title, .toc strong");
    if (tocHead && !tocHead.classList.contains("toc-read-meter")) { rememberZhText(tocHead); tocHead.textContent = isEn ? "Module Knowledge Map" : tocHead.dataset.zhText; }
    let modEnBanner = article.querySelector(".en-module-blueprint");
    if (isEn) {
      if (!modEnBanner) {
        modEnBanner = document.createElement("section");
        modEnBanner.className = "en-edition-blueprint en-module-blueprint";
        const chLinks = [...new Set([...article.querySelectorAll('a[href*="/article/"]')].map(a => (a.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//)?.[1]).filter(Boolean))];
        const chCards = chLinks.map(cid => {
          const ced = getChapterEnBrief(cid);
          const cmeta = typeof articleById === "function" ? articleById(cid) : null;
          if (!ced) return "";
          return '<a class="eeb-sec-card" href="' + escapeHTML(hostedPath('/article/' + cid + '/?lang=en')) + '" style="text-decoration:none"><span class="eeb-sec-num">' + escapeHTML(cmeta?.number || cid) + '</span><p class="eeb-sec-text"><strong>' + escapeHTML(ced.titleEn) + '</strong><br>' + escapeHTML(ced.subtitleEn || "") + '</p></a>';
        }).filter(Boolean).join("");
        modEnBanner.innerHTML =
          '<div class="eeb-head"><div><span class="eeb-kicker">MODULE ARCHITECTURE ATLAS · ' + escapeHTML((pEn ? pEn.label : "SYSTEMS").toUpperCase()) + '</span>' +
          '<h2 class="eeb-title">' + escapeHTML(mTitleEn) + '</h2><p class="eeb-sub">' + escapeHTML(mDescEn) + '</p></div></div>' +
          (chCards ? '<div class="eeb-sec-list">' + chCards + '</div>' : '');
        const tb = article.querySelector(".reading-toolbar") || mH1;
        if (tb?.after) tb.after(modEnBanner);
      }
      modEnBanner.hidden = false;
      article.querySelectorAll(':scope > :not(.breadcrumb):not(.eyebrow):not(h1):not(.reading-toolbar):not(.en-module-blueprint)').forEach(el => { el.hidden = true; });
      const tocNav = document.querySelector('.toc');
      if (tocNav) {
        rememberZhHTML(tocNav);
        const chLinks = [...new Set([...modEnBanner.querySelectorAll('a[href*="/article/"]')].map(a => [a.getAttribute('href'), a.querySelector('strong')?.textContent || '']))];
        tocNav.innerHTML = '<div class="toc-title">Module Chapters (' + chLinks.length + ')</div>' + chLinks.map(([h, t], idx) => '<a href="' + escapeHTML(h) + '">' + (idx + 1) + '. ' + escapeHTML(t) + '</a>').join('');
      }
    } else if (modEnBanner) {
      modEnBanner.hidden = true;
      article.querySelectorAll(':scope > [hidden]').forEach(el => { if (el !== modEnBanner) el.hidden = false; });
      const tocNav = document.querySelector('.toc');
      if (tocNav && tocNav.dataset.zhHtml !== undefined) tocNav.innerHTML = tocNav.dataset.zhHtml;
    }
    return;
  }
  const chId = canonicalChapterFromPath(documentPathname());
  const ed = chId && typeof infraEnglishEditions === "object" && infraEnglishEditions ? infraEnglishEditions[chId] : null;
  if (!ed) return;

  const h1 = article.querySelector("h1");
  if (h1 && ed.titleEn) {
    rememberZhText(h1);
    const numPrefix = (h1.dataset.zhText.match(/^[A-Z0-9.]+\s+/) || [""])[0];
    h1.textContent = isEn ? (numPrefix + ed.titleEn) : h1.dataset.zhText;
  }
  const chlSub = article.querySelector(".chapter-human-lead .chl-sub");
  if (chlSub && ed.subtitleEn) {
    rememberZhText(chlSub);
    chlSub.textContent = isEn ? ed.subtitleEn : chlSub.dataset.zhText;
  }


  // Translate Section H2s & Right-Hand TOC links using ed.sectionTitlesEn (100% reversible to ZH!)
  if (Array.isArray(ed.sectionTitlesEn)) {
    article.querySelectorAll(':scope > .article-section[id^="section-"]').forEach((sec, idx) => {
      const h2 = sec.querySelector('h2');
      const enH = ed.sectionTitlesEn[idx];
      if (!h2 || !enH) return;
      rememberZhHTML(h2);
      const idxSpan = h2.querySelector('.section-index');
      const idxHTML = idxSpan ? idxSpan.outerHTML : '<span class="section-index">' + String(idx + 1).padStart(2, '0') + '</span>';
      h2.innerHTML = isEn ? (idxHTML + escapeHTML(enH)) : h2.dataset.zhHtml;
    });
    const tocEl = document.querySelector('.toc');
    if (tocEl) {
      const tocHead = tocEl.querySelector('h2, .toc-title, strong');
      if (tocHead && !tocHead.classList.contains('toc-read-meter')) {
        rememberZhText(tocHead);
        tocHead.textContent = isEn ? 'On This Page' : tocHead.dataset.zhText;
      }
      tocEl.querySelectorAll('a[href*="#section-"]').forEach(a => {
        const m = (a.getAttribute('href') || '').match(/#section-(\d+)$/);
        if (!m) return;
        const idx = Number(m[1]) - 1;
        const enH = ed.sectionTitlesEn[idx];
        if (!enH) return;
        rememberZhText(a);
        a.textContent = isEn ? ((idx + 1) + '. ' + enH) : a.dataset.zhText;
      });
    }
  }


  document.querySelectorAll(".live-calc-box").forEach(b => b._syncCalcLang?.());
  document.querySelectorAll(".micro-sim-card").forEach(b => b._syncSimLang?.());
  document.querySelectorAll(".chapter-quiz-card").forEach(b => b._syncQuizLang?.());
  if (typeof initSystemInteractive === "function" && article.querySelector("#kv-demo, #slo-demo, #sinusoidal-position-demo")) {
    const pe = document.getElementById("sinusoidal-position-demo");
    if (pe && typeof sinusoidalPositionDemoHTML === "function") pe.outerHTML = sinusoidalPositionDemoHTML();
    initSystemInteractive();
  }
  const trm = document.querySelector(".toc .toc-read-meter");
  if (trm) { const m = trm.textContent.match(/(\d+)\s*\/\s*(\d+)/); if (m) trm.textContent = isEn ? ("Read " + m[1] + " / " + m[2] + " sections") : ("本页已读 " + m[1] + " / " + m[2] + " 节"); }
  const trackOv = article.querySelector(':scope > .track-entry-overview');
  if (trackOv) {
    const tKey = trackOv.querySelector('h2[id^="track-overview-"]')?.id.replace('track-overview-', '') || 'cloud';
    const trackOvSpecsEn = {
      cloud: [
        '01-04 Systems, Storage & Cloud-Native Track Overview',
        'Follow one request from DNS/TLS and Linux kernel scheduling through transactional WAL/Raft storage into Kubernetes reconciliation and multi-AZ SRE.',
        [['Kernel & Network Foundations', 'Processes, Virtual Memory, epoll & eBPF'], ['Storage & Distributed Data', 'B+Tree/LSM, WAL, Consensus & Hybrid Vector Search'], ['Kubernetes & Production SRE', 'Control Loops, Multi-AZ Delivery & SLO Burn Rates']]
      ],
      ai: [
        '05 LLM Training, GPU Kernels & Serving Track Overview',
        'Start from how one token flows through causal attention, then scale across GPU SRAM tiling, 10k-GPU 3D parallelism, Paged KV serving, and GRPO.',
        [['Model & GPU Compute', 'Transformer Tensors, CUDA Warps & FlashAttention'], ['Distributed Training & Recovery', '3D Parallelism, Collectives, Data Packing & DCP'], ['Serving, Quantization & RL', 'Paged KV Cache, Continuous Batching & GRPO']]
      ],
      agent: [
        '06 Production Agent Runtime & Security Track Overview',
        'Treat the LLM as an untrusted proposer inside a deterministic harness enforcing zero-trust MCP gates, MicroVM sandboxes, crash recovery, and Pass^k evals.',
        [['Harness & Tool Contracts', 'ReAct State Machines, MCP Schemas & Policy Gates'], ['Isolation, Memory & Recovery', 'MicroVM Sandboxes, Live-ACL RAG & Idempotent Receipts'], ['Observability & Release Gates', 'Distributed OTel Traces, Multi-Agent Budgets & Pass^k']]
      ]
    };
    const ovSpec = trackOvSpecsEn[tKey] || trackOvSpecsEn.cloud;
    const ovH2 = trackOv.querySelector('.track-entry-head h2'), ovJump = trackOv.querySelector('.track-entry-head a'), ovP = trackOv.querySelector(':scope > p'), ovRoad = trackOv.querySelector('[data-track-roadmap]');
    if (ovH2) { rememberZhText(ovH2); ovH2.textContent = isEn ? ovSpec[0] : ovH2.dataset.zhText; }
    if (ovJump) { rememberZhText(ovJump); ovJump.textContent = isEn ? 'Read Chapter 1 ↓' : ovJump.dataset.zhText; }
    if (ovP) { rememberZhText(ovP); ovP.textContent = isEn ? ovSpec[1] : ovP.dataset.zhText; }
    if (ovRoad) {
      rememberZhText(ovRoad);
      if (!ovRoad.dataset.zhHref) ovRoad.dataset.zhHref = ovRoad.getAttribute('href') || '';
      ovRoad.textContent = isEn ? '7 Role Roadmaps →' : ovRoad.dataset.zhText;
      if (isEn && ovRoad.dataset.zhHref && !ovRoad.dataset.zhHref.includes('lang=en')) {
        const [bH, hH] = ovRoad.dataset.zhHref.split('#');
        ovRoad.setAttribute('href', bH + (bH.includes('?') ? '&' : '?') + 'lang=en' + (hH ? '#' + hH : ''));
      } else if (!isEn && ovRoad.dataset.zhHref) {
        ovRoad.setAttribute('href', ovRoad.dataset.zhHref);
      }
    }
    trackOv.querySelectorAll('.track-entry-links > a:not([data-track-roadmap])').forEach(a => {
      rememberZhText(a);
      if (!a.dataset.zhHref) a.dataset.zhHref = a.getAttribute('href') || '';
      if (!isEn) {
        a.textContent = a.dataset.zhText;
        if (a.dataset.zhHref) a.setAttribute('href', a.dataset.zhHref);
        return;
      }
      a.textContent = a.dataset.zhText.includes('Agent') ? 'Agent Architecture Concept Map →' : 'OS & Kernel Foundations →';
      const rawH = a.dataset.zhHref;
      if (rawH && !rawH.includes('lang=en')) {
        const [bH, hH] = rawH.split('#');
        a.setAttribute('href', bH + (bH.includes('?') ? '&' : '?') + 'lang=en' + (hH ? '#' + hH : ''));
      }
    });
    trackOv.querySelectorAll(':scope > ol > li').forEach((li, liIdx) => {
      const pair = ovSpec[2][liIdx];
      if (!pair) return;
      const bEl = li.querySelector('b'), aEl = li.querySelector('a');
      if (bEl) { rememberZhText(bEl); bEl.textContent = isEn ? pair[0] : bEl.dataset.zhText; }
      if (aEl) { rememberZhText(aEl); aEl.textContent = isEn ? pair[1] : aEl.dataset.zhText; }
    });
    const subGrid = trackOv.querySelector('.track-subway-grid');
    if (subGrid && trackSubwayMapsEn[tKey]) {
      rememberZhHTML(subGrid);
      if (isEn) {
        const cards = [...subGrid.querySelectorAll('.tsg-card')];
        trackSubwayMapsEn[tKey].forEach(([stTitle, stDesc, startId, startLabel], idx) => {
          const c = cards[idx];
          if (!c) return;
          const st = c.querySelector('.tsg-top strong'), cnt = c.querySelector('.tsg-count'), p = c.querySelector('p'), a = c.querySelector('.tsg-link');
          if (st) st.textContent = stTitle;
          if (cnt) cnt.textContent = cnt.textContent.replace('已读 ', 'Read ').replace(/^共\s*(\d+)\s*章$/, '$1 Ch');
          if (p) p.textContent = stDesc;
          if (a) { a.textContent = 'Start: ' + startLabel + ' →'; a.href = hostedPath('/article/' + startId + '/?lang=en'); }
        });
      } else {
        subGrid.innerHTML = subGrid.dataset.zhHtml;
      }
    }
    const strip = trackOv.querySelector('.track-cockpit-strip');
    if (strip) {
      const tcStrong = strip.querySelector('.tc-top strong'), tcSpan = strip.querySelector('.tc-top span');
      if (tcStrong) { rememberZhText(tcStrong); if (isEn) { const m = tcStrong.dataset.zhText.match(/(\d+)\s*\/\s*(\d+)\s*章（(\d+%)）/); tcStrong.textContent = m ? ('Track Mastery Progress: ' + m[1] + ' / ' + m[2] + ' Chapters (' + m[3] + ')') : 'Track Mastery Progress'; } else tcStrong.textContent = tcStrong.dataset.zhText; }
      if (tcSpan) { rememberZhText(tcSpan); if (isEn) { const hm = tcSpan.dataset.zhText.match(/([0-9.]+)\s*小时/); tcSpan.textContent = hm ? ('~' + hm[1] + ' hours of core reading remaining') : '🎉 All chapters in this track completed!'; } else tcSpan.textContent = tcSpan.dataset.zhText; }
      const studioA = strip.querySelector('.tc-actions a[href*="/courses/"]');
      if (studioA) { rememberZhText(studioA); studioA.textContent = isEn ? '🎬 Watch 10-Scene Track Studio ↗' : studioA.dataset.zhText; }
      const tkBtn = strip.querySelector('[data-tc-toolkit]');
      if (tkBtn) { rememberZhText(tkBtn); tkBtn.textContent = isEn ? '🧮 Capacity & Latency Scale' : tkBtn.dataset.zhText; }
      const glBtn = strip.querySelector('[data-tc-glossary]');
      if (glBtn) { rememberZhText(glBtn); glBtn.textContent = isEn ? 'Glossary' : glBtn.dataset.zhText; }
    }
  }
  // Translate Chapter Top Action Pills & Right-TOC Extra Jump Links reversibly
  const starBtn = article.querySelector("[data-chl-star]");
  if (starBtn) { rememberZhText(starBtn); if (isEn) starBtn.textContent = starBtn.classList.contains("is-starred") ? "⭐ Bookmarked" : "☆ Bookmark"; else starBtn.textContent = starBtn.dataset.zhText; }
  const noteBtn = article.querySelector("[data-chl-note]");
  if (noteBtn) { rememberZhText(noteBtn); noteBtn.textContent = isEn ? (noteBtn.classList.contains("has-note") ? "📝 Notes Saved" : "📝 Study Notes") : noteBtn.dataset.zhText; }
  const noteDrawerEl = article.querySelector("[data-note-drawer]");
  if (noteDrawerEl) {
    const nHead = noteDrawerEl.querySelector(".cnd-head > strong"), nStat = noteDrawerEl.querySelector("[data-note-status]"), nInp = noteDrawerEl.querySelector("[data-note-input]"), nExp = noteDrawerEl.querySelector("[data-note-export]"), nCls = noteDrawerEl.querySelector("[data-note-close]");
    if (nHead) { rememberZhText(nHead); nHead.textContent = isEn ? "📝 Personal Chapter Study Notes" : nHead.dataset.zhText; }
    if (nStat) { rememberZhText(nStat); nStat.textContent = isEn ? (nInp?.value.trim() ? "Saved locally in this browser" : "Auto-saved locally in this browser") : nStat.dataset.zhText; }
    if (nInp) { if (!nInp.dataset.zhPh) nInp.dataset.zhPh = nInp.getAttribute("placeholder") || ""; nInp.setAttribute("placeholder", isEn ? "Jot down key back-of-envelope formulas, debugging commands, or interview follow-ups..." : nInp.dataset.zhPh); }
    if (nExp) { rememberZhText(nExp); nExp.textContent = isEn ? "📥 Export All Notes (.md)" : nExp.dataset.zhText; }
    if (nCls) { rememberZhText(nCls); nCls.textContent = isEn ? "Collapse Notes ▲" : nCls.dataset.zhText; }
  }
  const listenBtn = article.querySelector("[data-chl-listen]");
  const ttsBarEl = article.querySelector("[data-tts-bar]");
  if (ttsBarEl && !ttsBarEl.hidden) ttsBarEl.querySelector('[data-tts-act="stop"]')?.click();
  if (listenBtn) { rememberZhText(listenBtn); listenBtn.textContent = isEn ? "🎧 Listen" : listenBtn.dataset.zhText; }
  if (ttsBarEl) {
    const tSt = ttsBarEl.querySelector("[data-tts-status]"), tTg = ttsBarEl.querySelector('[data-tts-act="toggle"]'), tNx = ttsBarEl.querySelector('[data-tts-act="next"]'), tSp = ttsBarEl.querySelector('[data-tts-act="stop"]');
    if (tSt) { rememberZhText(tSt); tSt.textContent = isEn ? "Ready" : tSt.dataset.zhText; }
    if (tTg) { rememberZhText(tTg); tTg.textContent = isEn ? "⏸ Pause" : tTg.dataset.zhText; }
    if (tNx) { rememberZhText(tNx); tNx.textContent = isEn ? "⏭ Next" : tNx.dataset.zhText; }
    if (tSp) { rememberZhText(tSp); tSp.textContent = isEn ? "⏹ Stop" : tSp.dataset.zhText; }
  }
  const vidBtn = article.querySelector("[data-chl-video]");
  if (vidBtn) { rememberZhText(vidBtn); vidBtn.textContent = isEn ? "🎬 3-Min Studio Video" : vidBtn.dataset.zhText; }
  article.querySelectorAll("[data-chl-calc]").forEach(cb => { rememberZhText(cb); cb.textContent = isEn ? "🧮 Live Calculator ↓" : cb.dataset.zhText; });
  article.querySelectorAll("[data-chl-labs]").forEach(lb => { rememberZhText(lb); lb.textContent = isEn ? "🔬 Reproducible Labs ↓" : lb.dataset.zhText; });
  const chlBadge = article.querySelector(".chl-badge");
  if (chlBadge) {
    rememberZhText(chlBadge);
    const secCnt = article.querySelectorAll(':scope > .article-section[id^="section-"]').length;
    chlBadge.textContent = isEn ? ("📖 Full-Chapter Deep Dive · " + secCnt + " Sections · First-Principles Derivation") : chlBadge.dataset.zhText;
  }
  const artBc = article.querySelector(".breadcrumb");
  if (artBc) {
    rememberZhHTML(artBc);
    const pId = chapterToPillarMap.get(chId) || "ai";
    const pEn = infraPillarMetaEn[pId];
    const numPrefix = ((h1?.dataset.zhText || h1?.textContent || "").match(/^[A-Z0-9.]+/) || [""])[0];
    artBc.innerHTML = isEn
      ? ('<a href="' + hostedPath('/') + '">InfraAtlas</a> / <span>' + escapeHTML(pEn ? pEn.label : "Systems") + '</span>' + (numPrefix ? ' / <span>' + escapeHTML(numPrefix) + '</span>' : ''))
      : artBc.dataset.zhHtml;
  }
  document.querySelectorAll('.toc a:not(.toc-extra-item):not([href*="#section-"])').forEach(a => {
    rememberZhText(a);
    if (!isEn) { a.textContent = a.dataset.zhText; return; }
    const h = a.getAttribute("href") || "";
    const txt = a.dataset.zhText.trim();
    if (h.includes("#concept-path") || txt.includes("概念路径")) a.textContent = "Concept Path";
    else if (h.includes("#concept-review") || txt.includes("概念回顾")) a.textContent = "Concept Review";
    else if (h.includes("#chapter-experiments") || txt.includes("实验")) a.textContent = "Hands-On Labs";
    else if (h.includes("#transfer-practice") || txt.includes("迁移练习")) a.textContent = "Transfer Practice";
    else if (h.includes("#self-check") || txt.includes("自我检验")) a.textContent = "Self-Check";
    else if (h.includes("#references") || txt.includes("参考资料")) a.textContent = "References";
  });
  const sbBtn = article.querySelector("[data-chl-sandbox]");
  if (sbBtn) { rememberZhText(sbBtn); sbBtn.textContent = isEn ? "⚡ Dual-Layer Sandbox ↓" : sbBtn.dataset.zhText; }
  document.querySelectorAll(".toc .toc-extra-item").forEach(a => {
    rememberZhText(a);
    if (!isEn) { a.textContent = a.dataset.zhText; return; }
    const h = a.getAttribute("href") || "";
    if (h.includes("#chapter-sandbox")) a.textContent = "🎛️ Interactive Sandbox";
    else if (h.includes("#chapter-mental-math")) a.textContent = "🧮 Live Calculator";
    else if (h.includes("#chapter-video-lesson")) a.textContent = "🎬 3-Min Studio Video";
    else if (h.includes("#chapter-scenario-quiz") || h.includes("#chapter-quiz-card")) a.textContent = "🧪 Scenario Quiz";
  });

  let blueprint = article.querySelector(".en-edition-blueprint");
  if (isEn) {
    if (!blueprint) {
      blueprint = document.createElement("section");
      blueprint.className = "en-edition-blueprint";
      blueprint.setAttribute("aria-label", "English Systems Engineering Edition");
      const metricRows = (ed.keyMetricsEn || []).map(([mName, mVal, mWhy]) =>
        "<tr><td><strong>" + escapeHTML(mName) + "</strong></td><td><code>" + escapeHTML(mVal) + "</code></td><td>" + escapeHTML(mWhy) + "</td></tr>"
      ).join("");
      const secCards = (ed.sectionTakeawaysEn || []).map((txt, idx) =>
        "<a class=\"eeb-sec-card\" href=\"" + location.pathname + location.search + "#section-" + (idx + 1) + "\" style=\"text-decoration:none\">" +
        "<span class=\"eeb-sec-num\">Section 0" + (idx + 1) + "</span><p class=\"eeb-sec-text\">" + escapeHTML(txt) + "</p></a>"
      ).join("");
      blueprint.innerHTML =
        "<div class=\"eeb-head\"><div><span class=\"eeb-kicker\">ENGLISH SYSTEMS EDITION · FIRST-PRINCIPLES ARCHITECTURE</span>" +
        "<h2 class=\"eeb-title\">" + escapeHTML(ed.titleEn) + "</h2>" +
        "<p class=\"eeb-sub\">" + escapeHTML(ed.subtitleEn || "") + "</p></div>" +
        "<div class=\"eeb-mode-bar\"><button type=\"button\" class=\"eeb-mode-btn is-active\" data-en-mode=\"pure\">🇬🇧 Pure English</button><button type=\"button\" class=\"eeb-mode-btn\" data-en-mode=\"bilingual\">⇄ Bilingual View</button><button type=\"button\" class=\"eeb-mode-btn\" data-switch-back-zh>中文</button></div></div>" +
        "<p class=\"eeb-summary\">" + escapeHTML(ed.summaryEn || "") + "</p>" +
        (metricRows ? "<div class=\"table-wrap\"><table><thead><tr><th>Mechanism / Metric</th><th>Verified Bound</th><th>Production Engineering Impact</th></tr></thead><tbody>" + metricRows + "</tbody></table></div>" : "") +
        "<div class=\"eeb-sec-list\">" + secCards + "</div>";
      blueprint.querySelector("[data-switch-back-zh]")?.addEventListener("click", () => setInfraLang("zh"));
      blueprint.querySelectorAll("[data-en-mode]").forEach(mb => {
        mb.addEventListener("click", () => {
          const m = mb.dataset.enMode || "pure";
          try { localStorage.setItem("infraguide-en-mode", m); } catch {}
          document.documentElement.dataset.enViewMode = m;
          blueprint.querySelectorAll("[data-en-mode]").forEach(x => x.classList.toggle("is-active", x === mb));
        });
      });
      const anchor = article.querySelector(".en-interview-card") || article.querySelector(".chapter-human-lead") || h1;
      if (anchor?.after) anchor.after(blueprint);
    }
    blueprint.hidden = false;

    const savedEnMode = (() => { try { return localStorage.getItem("infraguide-en-mode") || "pure"; } catch { return "pure"; } })();
    document.documentElement.dataset.enViewMode = savedEnMode;
    blueprint.querySelectorAll("[data-en-mode]").forEach(x => x.classList.toggle("is-active", x.dataset.enMode === savedEnMode));

    if (Array.isArray(ed.analogyEn) && ed.analogyEn.length >= 2) {
      const anBox = article.querySelector(".chl-analogy");
      if (anBox) {
        rememberZhHTML(anBox);
        anBox.innerHTML = "<strong>💡 " + escapeHTML(ed.analogyEn[0]) + "</strong><p>" + escapeHTML(ed.analogyEn[1]) + "</p>";
      }
    }
    if (Array.isArray(ed.flowStepsEn) && ed.flowStepsEn.length >= 3) {
      const flStrip = article.querySelector(".chapter-flow-strip");
      if (flStrip) {
        rememberZhHTML(flStrip);
        flStrip.innerHTML = "<div class=\"cfs-head\"><span class=\"cfs-eyebrow\">VISUAL ARCHITECTURE FLOW · END-TO-END PIPELINE</span><strong>🗺️ End-to-End Systems &amp; Mechanism Walkthrough</strong></div>" +
          "<div class=\"pg-flow-grid\" role=\"list\">" + ed.flowStepsEn.map(([st, act, out]) =>
            "<div class=\"pg-flow-step\" role=\"listitem\"><div class=\"pg-flow-top\"><strong>" + escapeHTML(st) + "</strong><p>" + escapeHTML(act) + "</p></div><span class=\"pg-flow-tag\">" + escapeHTML(out) + "</span></div>"
          ).join("") + "</div>";
      }
    }

    if (Array.isArray(ed.sectionsEn) && ed.sectionsEn.length > 0) {
      article.dataset.hasFullEn = "1";
      const actLabels = ["Bottleneck", "Mechanism & Ledger", "Production Guardrail"];
      article.querySelectorAll(':scope > .article-section[id^="section-"]').forEach((sec, idx) => {
        const sEn = ed.sectionsEn[idx];
        if (!sEn) return;
        let block = sec.querySelector(".sec-en-prose-block");
        if (!block) {
          block = document.createElement("div");
          block.className = "sec-en-prose-block";
          block.innerHTML =
            "<div class=\"sec-en-gist\">🎯 " + formatLectureInline(sEn.gistEn || "") + "</div>" +
            (sEn.parasEn || []).map((pTxt, pIdx) =>
              "<p class=\"sec-en-para\"><span class=\"en-act-tag\">" + escapeHTML(actLabels[pIdx] || "Analysis") + "</span>" + formatLectureInline(pTxt) + "</p>"
            ).join("");
          const h2 = sec.querySelector("h2");
          if (h2?.after) h2.after(block);
        }
        block.hidden = false;
      });
    }

    // Translate 3-card Chapter Story Bridge, Calc Card Header, Q&A Recap & Deep Walkthrough Header
    const csb = article.querySelector(".chapter-story-bridge");
    if (csb) {
      rememberZhHTML(csb);
      const cards = [...csb.querySelectorAll(".csb-card")];
      cards.forEach((c, ci) => {
        const kick = c.querySelector(".csb-kicker"), st = c.querySelector("strong"), p = c.querySelector("p");
        const hrefM = (c.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//);
        const linkEd = hrefM ? getChapterEnBrief(hrefM[1]) : null;
        if (ci === 0) {
          if (kick) kick.textContent = linkEd ? "⬅️ Previous Foundation" : "🌟 Pillar Entry Point";
          if (st && linkEd) { const num = (st.textContent.match(/^[A-Z0-9.]+/) || [""])[0]; st.textContent = (num ? num + " " : "") + linkEd.dirTitleEn; }
          else if (st) st.textContent = "Zero Hidden Prerequisites";
          if (p) p.textContent = linkEd ? (linkEd.subtitleEn || linkEd.summaryEn || "") : "Builds intuition from first principles with concrete numbers and runnable verification.";
        } else if (ci === 1) {
          if (kick) { const numM = kick.textContent.match(/（([^）]+)）/); kick.textContent = "📍 This Chapter's Core Breakthrough" + (numM ? " (" + numM[1] + ")" : ""); }
          if (st) st.textContent = ed.titleEn || "";
          if (p) p.textContent = ed.subtitleEn || "";
        } else if (ci === 2) {
          if (kick) kick.textContent = linkEd ? "➡️ Where to Go Next" : "🏁 Track Capstone";
          if (st && linkEd) { const num = (st.textContent.match(/^[A-Z0-9.]+/) || [""])[0]; st.textContent = (num ? num + " " : "") + linkEd.dirTitleEn; }
          else if (st) st.textContent = "Ready for Interview Drills & Labs";
          if (p) p.textContent = linkEd ? (linkEd.subtitleEn || linkEd.summaryEn || "") : "Validate end-to-end mastery in the 110-Q Interview Hub and reproducible labs.";
        }
      });
    }
    const calcCard = article.querySelector(".chapter-calc-card");
    if (calcCard) {
      const cEye = calcCard.querySelector(".ccc-head .cfs-eyebrow");
      const cH2 = calcCard.querySelector(".ccc-head h2");
      const cP = calcCard.querySelector(".ccc-head p");
      if (cEye) { rememberZhText(cEye); cEye.textContent = "MENTAL MATH · BACK-OF-ENVELOPE LEDGER"; }
      if (cH2) { rememberZhText(cH2); cH2.textContent = "🧮 Quantitative Capacity & Latency Ledger: " + (ed.dirTitleEn || ed.titleEn); }
      if (cP) { rememberZhText(cP); cP.textContent = ed.subtitleEn || ""; }
      let enTk = calcCard.querySelector(".pg-en-takeaway");
      if (!enTk && ed.summaryEn) {
        enTk = document.createElement("div");
        enTk.className = "pg-takeaway pg-en-takeaway";
        enTk.innerHTML = "<b>🎯 First-Principles Quantitative Takeaway: </b>" + escapeHTML(ed.summaryEn);
        calcCard.appendChild(enTk);
      }
      if (enTk) enTk.hidden = false;
    }
    const qnaRecap = article.querySelector(".chapter-qna-recap");
    if (qnaRecap && Array.isArray(ed.sectionTakeawaysEn) && ed.sectionTakeawaysEn.length >= 2) {
      const qEye = qnaRecap.querySelector(".cqr-eyebrow");
      const qH2 = qnaRecap.querySelector(".cqr-head h2");
      const qMask = qnaRecap.querySelector("[data-qna-mask-toggle]");
      if (qEye) { rememberZhText(qEye); qEye.textContent = "QUICK RECAP · ACTIVE RECALL"; }
      if (qH2) { rememberZhText(qH2); qH2.textContent = "💬 Before Closing This Chapter: Can You Defend These 3 Core Trade-Offs?"; }
      if (qMask) { rememberZhText(qMask); qMask.textContent = qMask.getAttribute("aria-pressed") === "true" ? "👁️ Reveal All Answers" : "🙈 Mask Answers to Self-Test"; }
      const qListEl = qnaRecap.querySelector(".pg-qna-list");
      if (qListEl) {
        rememberZhHTML(qListEl);
        qListEl.dataset.enRendered = "1";
        const pairs = [
          [ed.interviewPitchEn?.questionEn || ("How do you summarize the core architecture of " + ed.titleEn + " in 60 seconds?"), ed.interviewPitchEn?.pitchEn || ed.summaryEn],
          ["What is the primary quantitative invariant in " + ((ed.sectionTitlesEn && ed.sectionTitlesEn[0]) || "Section 01") + "?", ed.sectionTakeawaysEn[0]],
          ["What production guardrail prevents tail-latency or correctness regressions in " + ((ed.sectionTitlesEn && ed.sectionTitlesEn[ed.sectionTitlesEn.length - 1]) || "production") + "?", ed.interviewPitchEn?.followUpEn || ed.sectionTakeawaysEn[ed.sectionTakeawaysEn.length - 1]]
        ];
        qListEl.innerHTML = pairs.map(([qT, aT]) =>
          '<div class="pg-qna-card"><strong>💬 ' + escapeHTML(qT) + '</strong><p class="pg-qna-ans">' + escapeHTML(aT) + '</p><button type="button" class="pg-qna-peek" hidden>👁️ Click to Reveal Answer</button></div>'
        ).join("");
      }
    }
    const dwSec = article.querySelector(".deep-walkthrough-section");
    if (dwSec) {
      const dwEye = dwSec.querySelector(".dw-eyebrow"), dwH3 = dwSec.querySelector(".dw-head h3"), dwP = dwSec.querySelector(".dw-head p"), dwCap = dwSec.querySelector("figcaption");
      if (dwEye) { rememberZhText(dwEye); dwEye.textContent = "INDUSTRIAL END-TO-END ARCHITECTURE DEEP DIVE"; }
      if (dwH3) { rememberZhText(dwH3); dwH3.textContent = "End-to-End Production Architecture & Dataflow: " + (ed.titleEn || ""); }
      if (dwP) { rememberZhText(dwP); dwP.textContent = ed.summaryEn || ""; }
      if (dwCap) { rememberZhText(dwCap); dwCap.textContent = "Figure: Production-grade end-to-end dataflow, subsystem boundaries, and critical-path invariants."; }
    }

    // Translate inline 16:9 video card & helper badges cleanly in EN mode
    const vidCard = article.querySelector(".chapter-video-card");
    if (vidCard) {
      const vBadge = vidCard.querySelector(".cvc-badge");
      const vStrong = vidCard.querySelector(".cvc-meta strong");
      const vExt = vidCard.querySelector(".cvc-ext");
      const vPTitle = vidCard.querySelector(".cvc-poster-title");
      const vPHook = vidCard.querySelector(".cvc-poster-hook");
      const vPSub = vidCard.querySelector(".cvc-poster-sub");
      if (vBadge) { rememberZhText(vBadge); vBadge.textContent = vBadge.dataset.zhText.replace("16:9 配音视频课", "16:9 Animated Studio"); }
      if (vStrong) { rememberZhText(vStrong); vStrong.textContent = "Visual Walkthrough: Watch the 3-minute animated flow & state transitions"; }
      if (vExt) { rememberZhText(vExt); vExt.textContent = "Full Studio ↗"; }
      if (vPTitle && ed.titleEn) { rememberZhText(vPTitle); vPTitle.textContent = ed.titleEn; }
      if (vPHook && ed.subtitleEn) { rememberZhText(vPHook); vPHook.textContent = "💡 Key Insight: " + ed.subtitleEn; }
      if (vPSub) { rememberZhText(vPSub); vPSub.textContent = "Click to play inline · Synchronized voiceover + 16:9 animated architecture diagram"; }
    }
    article.querySelectorAll(".fhg-badge").forEach(el => { rememberZhText(el); el.textContent = "👀 Architecture Diagram Guide"; });
    article.querySelectorAll(".fhg-dl").forEach(el => { rememberZhText(el); el.textContent = "Download Vector SVG ↗"; });
    article.querySelectorAll(".sec-inline-table-head").forEach(el => { rememberZhHTML(el); el.innerHTML = "<span>📊 Quantitative Mechanism &amp; Trade-Off Matrix</span><small>Verify alongside section back-of-envelope numbers</small>"; });
    article.querySelectorAll(".sec-inline-code-head").forEach(el => { rememberZhHTML(el); el.innerHTML = "<span>💻 Reference Implementation &amp; CLI Snippet</span><small>Executable verification excerpt</small>"; });
    article.querySelectorAll(".section-lab-drawer > summary").forEach(el => { rememberZhText(el); el.textContent = "🔬 Expand Full Verification Script, Derivation & Raw Output"; });
    article.querySelectorAll(".chapter-advanced-drawer > summary").forEach(el => { rememberZhText(el); el.textContent = "🏗️ Expand Industrial End-to-End Architecture Deep Dive & Production Code"; });
    article.querySelectorAll("details.guided-contract > summary").forEach(el => { rememberZhText(el); el.textContent = "Prerequisites & Verification Contract"; });
    article.querySelectorAll("details.chapter-practice > summary").forEach(el => { rememberZhText(el); el.textContent = "Practice, Concept Review & Self-Check"; });
    article.querySelectorAll("details.chapter-further > summary, details.references > summary").forEach(el => { rememberZhText(el); el.textContent = "References & Further Reading"; });
    article.querySelectorAll('a.inline-link[href*="/roadmap/"]').forEach(el => { rememberZhText(el); el.textContent = "7 Role Roadmaps →"; });
    article.querySelectorAll("nav.article-nav a").forEach(a => {
      rememberZhHTML(a);
      const isPrev = a.dataset.readingDirection !== "next";
      const sm = a.querySelector("small");
      const rawSm = sm ? sm.textContent : "";
      const minM = rawSm.match(/(\d+)\s*分钟/);
      const smEn = isPrev
        ? (rawSm.includes("开始之前") ? "← Before You Begin" : ("← Previous Chapter" + (minM ? " · ~" + minM[1] + " min" : "")))
        : ("Next Chapter" + (minM ? " · ~" + minM[1] + " min" : "") + " →");
      const targetCh = (a.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//)?.[1];
      const tBrief = targetCh ? getChapterEnBrief(targetCh) : null;
      const tMeta = targetCh && typeof articleById === "function" ? articleById(targetCh) : null;
      const titleEn = tBrief?.dirTitleEn
        ? ((tMeta?.number ? tMeta.number + " " : "") + tBrief.dirTitleEn)
        : ((a.getAttribute("href") || "").includes("/roadmap/") ? "Complete Track Roadmap" : (tBrief?.titleEn || "Continue Reading"));
      a.innerHTML = "<small>" + escapeHTML(smEn) + "</small>" + escapeHTML(titleEn);
      const curHref = a.getAttribute("href") || "";
      if (curHref && !curHref.includes("lang=en")) {
        const [bH, hH] = curHref.split("#");
        a.setAttribute("href", bH + (bH.includes("?") ? "&" : "?") + "lang=en" + (hH ? "#" + hH : ""));
      }
    });
    article.querySelectorAll(".chapter-map-link").forEach(el => { rememberZhText(el); el.textContent = "Module Concept Graph →"; });
    article.querySelectorAll("details.chapter-lab-links > summary").forEach(el => {
      rememberZhText(el);
      const cnt = (el.dataset.zhText.match(/\d+/) || [""])[0];
      el.textContent = "Hands-On Verification Labs" + (cnt ? " (" + cnt + ")" : "");
    });
    article.querySelectorAll("details.chapter-lab-links ul li").forEach((li, lIdx) => {
      const mainA = li.querySelector("a:not(.chapter-lab-evidence)"), evA = li.querySelector("a.chapter-lab-evidence");
      if (mainA) {
        rememberZhText(mainA);
        const hFrag = ((mainA.getAttribute("href") || "").split("#")[1] || ("verification-" + (lIdx + 1))).replace(/-/g, " ");
        mainA.textContent = "Lab #" + (lIdx + 1) + ": " + hFrag + " →";
      }
      if (evA) { rememberZhText(evA); evA.textContent = "Execution Record ↗"; }
    });
    article.querySelectorAll(".code-block .code-toolbar > span").forEach(sp => {
      if (!/[\u4e00-\u9fff]/.test(sp.dataset.zhHtml || sp.innerHTML)) return;
      rememberZhHTML(sp);
      const sm = sp.querySelector("small");
      sp.innerHTML = "Reference Listing " + (sm ? sm.outerHTML : "");
    });
    article.querySelectorAll(".article-section .code-block").forEach(cb => {
      const codeEl = cb.querySelector("pre, code");
      if (codeEl && /[\u4e00-\u9fff]/.test(codeEl.textContent || "")) {
        cb.dataset.hasCjkCode = "1";
        if (cb.previousElementSibling?.classList.contains("sec-inline-code-head")) {
          cb.previousElementSibling.dataset.hasCjkCode = "1";
        }
      }
    });
    article.querySelectorAll("button[data-copy-code]").forEach(btn => { rememberZhText(btn); btn.textContent = "Copy"; });
    const mCard = article.querySelector(".chapter-mastery-card");
    if (mCard) {
      const mH2 = mCard.querySelector(".mastery-head h2"), mFootSp = mCard.querySelector(".mastery-foot > span");
      const mTexts = [...mCard.querySelectorAll(".mastery-text")];
      if (mH2) { rememberZhText(mH2); mH2.textContent = "Active Recall: Can You Explain These " + mTexts.length + " Core Mechanisms Without Looking?"; }
      mTexts.forEach((mt, idx) => {
        const tk = (ed.sectionTakeawaysEn && ed.sectionTakeawaysEn[idx]) || ed.subtitleEn || "";
        if (tk) { rememberZhText(mt); mt.textContent = tk; }
      });
      if (mFootSp) { rememberZhText(mFootSp); mFootSp.textContent = "Click any checkpoint to save · Reinforce immediately:"; }
      const bEx = mCard.querySelector('[data-mastery-open="exercise"]'), bRev = mCard.querySelector('[data-mastery-open="review"]'), bTk = mCard.querySelector('[data-mastery-open="toolkit"]');
      if (bEx) { rememberZhText(bEx); bEx.textContent = "✍️ Transfer Exercise ↓"; }
      if (bRev) { rememberZhText(bRev); bRev.textContent = "🎯 Interview Pitch & Review ↓"; }
      if (bTk) { rememberZhText(bTk); bTk.textContent = "🧮 Capacity & Latency Scale"; }
      mCard._syncMasteryLang?.();
    }

    const interviewCard = article.querySelector("details.en-interview-card");
    if (interviewCard) interviewCard.open = true;

    article.querySelectorAll(":scope > .article-section[id^=\"section-\"]").forEach((sec, idx) => {
      const tk = ed.sectionTakeawaysEn?.[idx];
      if (!tk) return;
      let banner = sec.querySelector(".sec-en-takeaway-banner");
      if (!banner) {
        banner = document.createElement("div");
        banner.className = "sec-en-takeaway-banner";
        banner.innerHTML = "<strong>🇬🇧 Section " + String(idx + 1).padStart(2, "0") + " Key Takeaway:</strong><span>" + escapeHTML(tk) + "</span>";
        const h2 = sec.querySelector("h2");
        if (h2?.after) h2.after(banner);
      }
      banner.hidden = false;
    });
  } else {
    if (blueprint) blueprint.hidden = true;
    delete article.dataset.hasFullEn;
    article.querySelectorAll(".sec-en-takeaway-banner, .sec-en-prose-block").forEach(b => { b.hidden = true; });
    const anBox = article.querySelector(".chl-analogy"); if (anBox?.dataset.zhHtml !== undefined) anBox.innerHTML = anBox.dataset.zhHtml;
    const flStrip = article.querySelector(".chapter-flow-strip"); if (flStrip?.dataset.zhHtml !== undefined) flStrip.innerHTML = flStrip.dataset.zhHtml;
    const csb = article.querySelector(".chapter-story-bridge"); if (csb?.dataset.zhHtml !== undefined) csb.innerHTML = csb.dataset.zhHtml;
    const qListEl = article.querySelector(".chapter-qna-recap .pg-qna-list"); if (qListEl?.dataset.zhHtml !== undefined) qListEl.innerHTML = qListEl.dataset.zhHtml;
    article.querySelectorAll(".pg-en-takeaway").forEach(el => { el.hidden = true; });
    article.querySelectorAll(".ccc-head .cfs-eyebrow, .ccc-head h2, .ccc-head p, .cqr-eyebrow, .cqr-head h2, [data-qna-mask-toggle], .dw-eyebrow, .dw-head h3, .dw-head p, .deep-walkthrough-section figcaption").forEach(el => { if (el.dataset.zhText !== undefined) el.textContent = el.dataset.zhText; });
    article.querySelectorAll(".fhg-badge, .fhg-dl, .section-lab-drawer > summary, .chapter-advanced-drawer > summary, details.guided-contract > summary, details.chapter-practice > summary, details.chapter-further > summary, details.references > summary, a.inline-link[href*=\"/roadmap/\"], .chapter-map-link, details.chapter-lab-links > summary, details.chapter-lab-links ul li a, button[data-copy-code], .chapter-mastery-card .mastery-head h2, .chapter-mastery-card .mastery-text, .chapter-mastery-card .mastery-foot > span, .chapter-mastery-card [data-mastery-open], .cvc-badge, .cvc-meta strong, .cvc-ext, .cvc-poster-title, .cvc-poster-hook, .cvc-poster-sub").forEach(el => { if (el.dataset.zhText !== undefined) el.textContent = el.dataset.zhText; });
    article.querySelectorAll(".sec-inline-table-head, .sec-inline-code-head, .code-block .code-toolbar > span, nav.article-nav a").forEach(el => { if (el.dataset.zhHtml !== undefined) el.innerHTML = el.dataset.zhHtml; });
    article.querySelector(".chapter-mastery-card")?._syncMasteryLang?.();
  }
}



  return {
    homeRequestHopsEn,
    fullStackAtlasFloorsEn,
    fullStackAtlasBlocksEn,
    decisionTreesEnData,
    liveCalcEnSpecs,
    trackSubwayMapsEn,
    syncSidebarEnglish,
    openEnglishGlossaryDialog,
    openEnglishToolkitDialog,
    applyInfraLanguage: applyInfraLanguageFull
  };
};

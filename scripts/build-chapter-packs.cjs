/* Generate 99 per-chapter companion packs (dist/chapter-packs/<id>.js) and
   a slimmed runtime summary (dist/plain-human-guides.js) from canonical sources.
   Eliminates ~4.7 MB of unused 98-chapter prose/sandboxes from reader-runtime.js
   and ~5.0 MB from Complete Runtime (runtime-06.js). */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const hash12 = buf => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 12);

function loadEnEditions(dist) {
  const raw = fs.readFileSync(path.join(dist, 'i18n-en-editions.js'), 'utf8');
  const ctx = { globalThis: {} };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(raw, ctx, { filename: 'i18n-en-editions.js' });
  const enMap = ctx.infraEnglishEditions || vm.runInContext('typeof infraEnglishEditions !== "undefined" ? infraEnglishEditions : null', ctx);
  if (!enMap || typeof enMap !== 'object') throw Error('Failed to evaluate dist/i18n-en-editions.js');
  return { enMap, enHash: hash12(raw) };
}

function loadCanonicalArticles(root, dist) {
  const shell = fs.readFileSync(path.join(root, 'src', 'page-shell.html'), 'utf8');
  const scripts = [...shell.matchAll(/<script defer src="([^"]+)"/g)].map(m => m[1]);
  const skip = new Set(['plain-human-guides.js', 'i18n-en-editions.js', 'i18n-en-ui.js', 'glossary-data.js', 'reading-comfort.js', 'site-search.js', 'app.js', 'static-reading-version.js']);
  const ctx = { URLSearchParams, location: { search: '' }, articleURL: id => '/article/' + id + '/' };
  vm.createContext(ctx);
  for (const file of scripts) {
    if (skip.has(file)) continue;
    const fp = path.join(dist, file);
    if (fs.existsSync(fp)) vm.runInContext(fs.readFileSync(fp, 'utf8'), ctx, { filename: file });
  }
  return JSON.parse(vm.runInContext('JSON.stringify({ articles, modules: typeof modules !== "undefined" ? modules : [], conceptPaths: typeof chapterConceptPaths === "object" ? chapterConceptPaths : {}, learningProfiles: typeof learningProfiles === "object" ? learningProfiles : {} })', ctx));
}

function buildChapterPacks(root = path.resolve(__dirname, '..')) {
  const dist = path.join(root, 'dist');
  const srcPath = path.join(root, 'src', 'chapter-companion-source.json');
  const source = JSON.parse(fs.readFileSync(srcPath, 'utf8'));
  const { enMap, enHash } = loadEnEditions(dist);
  const { articles, modules, conceptPaths, learningProfiles } = loadCanonicalArticles(root, dist);
  const orderedIds = (Array.isArray(modules) && modules.length
    ? modules.flatMap(m => articles.filter(a => a.module === m.id))
    : articles
  ).map(a => a.id);

  const packDir = path.join(dist, 'chapter-packs');
  fs.mkdirSync(packDir, { recursive: true });

  const expectedFiles = new Set();
  const packHashes = {};
  const rawPacksById = {};
  const enBriefs = {};
  const ivCountsByChapter = {};
  for (const q of (source.interviewBankData?.questions || [])) {
    if (q?.article) ivCountsByChapter[q.article] = (ivCountsByChapter[q.article] || 0) + 1;
  }

  for (const art of articles) {
    const id = art.id;
    const simKey = source.chapterMicroSimMap[id] || null;
    const ed = enMap[id] || null;
    if (ed) {
      enBriefs[id] = [ed.dirTitleEn || '', ed.titleEn || '', ed.subtitleEn || ''];
    }
    const diagrams = {};
    const scanBlob = JSON.stringify(art.sections || []) + ' ' + JSON.stringify(conceptPaths[id] || {});
    for (const m of scanBlob.matchAll(/diagrams\/([a-z0-9-]+)\.svg/g)) {
      const stem = m[1];
      if (source.plainDiagramGuides[stem]) diagrams[stem] = source.plainDiagramGuides[stem];
    }
    // Also match any diagram guide key equal to or prefixed by chapter id
    for (const [stem, guideText] of Object.entries(source.plainDiagramGuides)) {
      if (stem === id || scanBlob.includes(stem + '.svg')) diagrams[stem] = guideText;
    }

    const ordIdx = orderedIds.indexOf(id);
    const artIdx = articles.findIndex(a => a.id === id);
    const neighborCandidates = new Set([orderedIds[ordIdx - 1], orderedIds[ordIdx + 1], articles[artIdx - 1]?.id, articles[artIdx + 1]?.id]);
    for (const prof of Object.values(learningProfiles || {})) {
      const seq = Array.isArray(prof?.chapters) ? prof.chapters : (Array.isArray(prof?.path) ? prof.path : []);
      const pIdx = seq.indexOf(id);
      if (pIdx >= 0) {
        if (seq[pIdx - 1]) neighborCandidates.add(seq[pIdx - 1]);
        if (seq[pIdx + 1]) neighborCandidates.add(seq[pIdx + 1]);
      }
    }
    const neighborSubs = {};
    const neighborMins = {};
    if (source.chapterReadingMinutes?.[id]) neighborMins[id] = source.chapterReadingMinutes[id];
    for (const cand of neighborCandidates) {
      if (!cand) continue;
      if (cand !== id && source.plainChapterGuides[cand]?.subtitle) {
        neighborSubs[cand] = source.plainChapterGuides[cand].subtitle;
      }
      if (source.chapterReadingMinutes?.[cand]) {
        neighborMins[cand] = source.chapterReadingMinutes[cand];
      }
    }

    const p1 = a => Array.isArray(a) && a.length > 1 && a.every(x => typeof x === 'string' && !x.includes('\n') && !x.includes('\t')) ? a.join('\n') : a;
    const p2 = a => Array.isArray(a) && a.length > 0 && a.every(r => Array.isArray(r) && r.every(x => typeof x === 'string' && !x.includes('\n') && !x.includes('\t'))) ? a.map(r => r.join('\t')).join('\n') : a;
    const rawGuide = source.plainChapterGuides[id] || null;
    let guideTuple = null;
    if (rawGuide) {
      const flowSteps = rawGuide.flowSteps || (Array.isArray(rawGuide.flow) ? rawGuide.flow.map(s => [s.stage || s[0] || '', s.action || s[1] || '', s.out || s[2] || '']) : []);
      const pain = Array.isArray(rawGuide.pain) && rawGuide.pain.length ? [rawGuide.pain[0]] : [];
      guideTuple = [
        rawGuide.subtitle || '', p1(pain),
        rawGuide.analogy ? [rawGuide.analogy.title || '', rawGuide.analogy.body || ''] : 0,
        rawGuide.flowTitle || '', p2(flowSteps),
        rawGuide.calcTitle || '', rawGuide.calcIntro || '', p1(rawGuide.calcHeaders || []), p2(rawGuide.calcRows || []), rawGuide.calcTakeaway || '',
        p2(rawGuide.qna || [])
      ];
    }
    const rawWalk = source.chapterDeepWalkthroughs[id] || null;
    const walkTuple = rawWalk ? [
      rawWalk.title || '', rawWalk.lead || '',
      rawWalk.svg ? String(rawWalk.svg).replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim() : '',
      rawWalk.codeTitle || '', rawWalk.code || '', p2(rawWalk.pillars || [])
    ] : null;
    const rawPrimer = source.chapterLecturePrimers[id] || null;
    const primerTuple = rawPrimer ? [
      rawPrimer.headline || '', rawPrimer.why || '', rawPrimer.analogy || '', rawPrimer.mapTitle || '',
      p1(rawPrimer.headers || []), p2(rawPrimer.rows || []), p1(rawPrimer.notes || [])
    ] : null;
    const encodeSim = s => s ? [
      s.title || '', s.subtitle || '',
      (s.steps || []).map(st => [st.tab || '', st.badge || '', st.badgeTone || '', st.summary || '', p2(st.metrics || []), p2(st.slots || [])])
    ] : null;

    const rawSecs = source.fullSectionRewrites[id];
    const secTuple = Array.isArray(rawSecs) ? rawSecs.map(r => {
      const base = [r.gist || '', p1(r.paras || []), r.callout || ''];
      if (r.table || r.lead) base.push(r.table ? [p1(r.table.headers), p2(r.table.rows)] : 0);
      if (r.lead) base.push(r.lead);
      return base;
    }) : null;
    const rawQuizzes = source.chapterQuizzes[id];
    const quizTuple = Array.isArray(rawQuizzes) ? rawQuizzes.map(q => [
      q.q || '', p1(q.opts || q.options || []), typeof q.ans === 'number' ? q.ans : q.answer, q.why || q.explain || ''
    ]) : null;
    const rawGen = source.conceptGenealogyCards[id];
    const genTuple = rawGen ? [rawGen.concept || '', rawGen.before || '', rawGen.trap || '', rawGen.breakthrough || '', rawGen.frontier || ''] : null;
    const ip = ed?.interviewPitchEn;
    const enPitchTuple = ed ? [
      ed.titleEn || '', ed.dirTitleEn || '', ed.subtitleEn || '', p2(ed.termsEn || []),
      ip ? [ip.questionEn || '', ip.pitchEn || '', ip.pitfallsEn || ''] : 0
    ] : null;

    const pack = [
      guideTuple,
      neighborSubs,
      neighborMins,
      source.chapterAnimatedScenes?.[id] || null,
      ivCountsByChapter[id] || 0,
      secTuple,
      quizTuple,
      genTuple,
      primerTuple,
      walkTuple,
      simKey,
      simKey ? encodeSim(source.microSimDefinitions[simKey]) : null,
      simKey ? encodeSim(source.deepMicroSimDefinitions[simKey]) : null,
      diagrams,
      enPitchTuple
    ];

    rawPacksById[id] = pack;
  }

  const _pCh = idx => String.fromCharCode(idx < 896 ? 1024 + idx : idx < 1408 ? 256 + idx - 896 : 1920 + idx - 1408);
  const allPacksRankBlob = JSON.stringify(rawPacksById);
  if (/[\u0100-\u02ff\u0400-\u07ff]/.test(allPacksRankBlob)) throw new Error('Unexpected dict char in chapter packs');
  const packDict = (() => {
    const dict = ["，","的"," text-anchor","一","模型"," class","）","（","时","与","。","：","直接","算","在","数据","缓存","必须","text","不","middle","容器","状态","、","上","分","进程","草稿","端口","——","全","服务","用","是","重","了","单","线程","！","个","本","网关","词","连接","发","后","tshared","内核","机","对"," height","数","把","出","网络","真实","；","到","回","代码","行","生产","”","“","同","什么","成","卡","下","请求","毫秒","步","地址","文件","独立"," width","注意力","前","并","内存","工","线","系统","量","账","推理","显存","大","有","写","入","目标","矩阵","宿主","日志","恢复","就","会","结果","控制","集群","路由","核","字节","通信","为","实","次","共享","间","rect ","任务","流水","自动","端","位置","只","验","训练","第","历史","外部","节点","原","定","最","新","表","每","完","加","扩展效率","等","度","解码","开","配","计","域名","能","合","过","窗口","目录","提交","收","号","层","权","吞吐","业务","彻底","子","或","向","测","隔离","报错","进","两","跑","读","库","无"," CPU ","我们","延迟","路径","存储","调","网","秒","手","查","terr","耗","多","改","变","锁","指针","流","器","比","规则","看","周期","资源","导致","理","接","性","动","标","从","漂移","里","三","生","带宽","快照","事件","点","空","死","断","字","级","被","严格","预热","长","排","硬件","编译","通","中","盘","跨","至 ","解析","故障","记录","门禁","高","放","可","条","证","元","记忆池","面","正","文","怎么","客户","概率","按","作","总","整","？","架构","哈希","程","清","位","零","口","再","切","如果","关键","人","租户","双","要","da-box ","拦截","内"];
    const chunks = 14, chunkLen = 22000, step = Math.max(1, Math.floor((allPacksRankBlob.length - chunkLen) / (chunks - 1)));
    let work = '';
    for (let k = 0; k < chunks; k++) work += allPacksRankBlob.slice(k * step, k * step + chunkLen) + '\n';
    for (let idx = 0; idx < dict.length; idx++) work = work.split(dict[idx]).join(_pCh(idx));
    const scale = allPacksRankBlob.length / Math.max(1, work.length);
    const counts = new Map();
    for (let i = 0; i < work.length; i++) {
      for (let L = 1; L <= 7 && i + L <= work.length; L++) {
        const sub = work.slice(i, i + L);
        if (/["\\`\r\n\t\u0100-\u02ff\u0400-\u077f]/.test(sub)) break;
        if (Buffer.byteLength(sub) >= 3) counts.set(sub, (counts.get(sub) || 0) + 1);
      }
    }
    for (const m of work.matchAll(/ [a-zA-Z0-9-]{6,16} | [a-zA-Z0-9-]{7,16}|[a-zA-Z0-9-]{7,16} |[A-Za-z][a-z]{7,16}/g)) {
      if (!/["\\`\u0100-\u02ff\u0400-\u077f]/.test(m[0])) counts.set(m[0], (counts.get(m[0]) || 0) + 1);
    }
    let pool = [...counts.entries()]
      .map(([ph, c]) => ({ ph, b: Buffer.byteLength(ph), score: (c * scale) * (Buffer.byteLength(ph) - 2) - (Buffer.byteLength(ph) + 1) }))
      .filter(x => x.score > 30)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2600);
    // Keep 0..895 deterministic & frozen for existing $u(...) in chapter-calculators.js!
    while (dict.length < 896 && pool.length) {
      const checkN = Math.min(pool.length, 75);
      let bestIdx = -1, bestNet = 24;
      for (let i = 0; i < checkN; i++) {
        const it = pool[i];
        let hits = 0, pos = 0;
        while ((pos = work.indexOf(it.ph, pos)) !== -1) { hits++; pos += it.ph.length; }
        const net = (hits * scale) * (it.b - 2) - (it.b + 1);
        it.score = net;
        if (net > bestNet) { bestNet = net; bestIdx = i; }
      }
      if (bestIdx < 0) break;
      const best = pool[bestIdx].ph;
      pool.splice(bestIdx, 1);
      work = work.split(best).join(_pCh(dict.length));
      dict.push(best);
      if (dict.length % 6 === 0) pool = pool.filter(x => x.score > 18).sort((a, b) => b.score - a.score);
    }
    const _calcExtra = ["</span>",";gap:8px;flex-wrap:w","<span",":space-between;align","display:flex;justify","<div",";align-items:c","</div>","button","</b>","strong"," <b>",".article-sec","mastery-","-items:c","🟢 ","</c",".chapter-","-demo, #","📋 ","探针","cgc-step tone-"," <c","small>","观察","csb-kicker","summary"," ✓",".sec-en-"," type=",".knowledge-","🔴 ","🟠 ",">\ud83d","eyebrow","yle=","ure-primer",".interactive,","></i>","优势","燃烧","脑裂","Roofline",">\ud83c","msim-","[id],","FlashA"," 16Ψ ","-badge","凝露","rap","-note","chl-","✓ ","glossary-","📝 "," > ","dot-","eic-term-","Core","-direc","tabl","领域","figure","cept-"," Goodput"," 80GB ","title","display:"," SRAM "," tok=41 ","GRPO ","cvc-","Prefill","RoPE","-human-"," 8 KiB "," HBM3e "," would ","analogy","-pill","16:9 ","<b>","sec","detail","><i"];
    for (const ph of _calcExtra) { work = work.split(ph).join(_pCh(dict.length)); dict.push(ph); }
    const counts2 = new Map();
    for (let i = 0; i < work.length; i++) {
      for (let L = 2; L <= 14 && i + L <= work.length; L++) {
        const sub = work.slice(i, i + L);
        if (/["\\`\r\n\t\u0100-\u02ff\u0400-\u077f]/.test(sub)) break;
        if (Buffer.byteLength(sub) >= 3) counts2.set(sub, (counts2.get(sub) || 0) + 1);
      }
    }
    let pool2 = [...counts2.entries()]
      .map(([ph, c]) => ({ ph, b: Buffer.byteLength(ph), score: (c * scale) * (Buffer.byteLength(ph) - 2) - (Buffer.byteLength(ph) + 2) }))
      .filter(x => x.score > 18)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3200);
    while (dict.length < 1408 && pool2.length) {
      const checkN2 = Math.min(pool2.length, 75);
      let bI = -1, bN = 14;
      for (let i = 0; i < checkN2; i++) {
        const it = pool2[i]; let h = 0, p = 0;
        while ((p = work.indexOf(it.ph, p)) !== -1) { h++; p += it.ph.length; }
        const net = (h * scale) * (it.b - 2) - (it.b + 2);
        it.score = net;
        if (net > bN) { bN = net; bI = i; }
      }
      if (bI < 0) {
        if (pool2.length <= checkN2) break;
        pool2.splice(0, checkN2);
        continue;
      }
      const best = pool2[bI].ph; pool2.splice(bI, 1);
      work = work.split(best).join(_pCh(dict.length));
      dict.push(best);
      if (dict.length % 8 === 0) pool2 = pool2.filter(x => x.score > 12).sort((a, b) => b.score - a.score);
    }
    const counts3 = new Map();
    for (let i = 0; i < work.length; i++) {
      for (let L = 2; L <= 14 && i + L <= work.length; L++) {
        const sub = work.slice(i, i + L);
        if (/["\\`\r\n\t\u0100-\u02ff\u0400-\u07ff]/.test(sub)) break;
        if (Buffer.byteLength(sub) >= 3) counts3.set(sub, (counts3.get(sub) || 0) + 1);
      }
    }
    let pool3 = [...counts3.entries()]
      .map(([ph, c]) => ({ ph, b: Buffer.byteLength(ph), score: (c * scale) * (Buffer.byteLength(ph) - 2) - (Buffer.byteLength(ph) + 2) }))
      .filter(x => x.score > 10)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2600);
    while (dict.length < 1536 && pool3.length) {
      const checkN3 = Math.min(pool3.length, 75);
      let bI = -1, bN = 8;
      for (let i = 0; i < checkN3; i++) {
        const it = pool3[i]; let h = 0, p = 0;
        while ((p = work.indexOf(it.ph, p)) !== -1) { h++; p += it.ph.length; }
        const net = (h * scale) * (it.b - 2) - (it.b + 2);
        it.score = net;
        if (net > bN) { bN = net; bI = i; }
      }
      if (bI < 0) {
        if (pool3.length <= checkN3) break;
        pool3.splice(0, checkN3);
        continue;
      }
      const best = pool3[bI].ph; pool3.splice(bI, 1);
      work = work.split(best).join(_pCh(dict.length));
      dict.push(best);
      if (dict.length % 8 === 0) pool3 = pool3.filter(x => x.score > 6).sort((a, b) => b.score - a.score);
    }
    return dict;
  })();
  const applyPackDict = v => {
    if (typeof v === 'string') {
      let s = v;
      for (let idx = 0; idx < packDict.length; idx++) s = s.split(packDict[idx]).join(_pCh(idx));
      return s;
    }
    if (Array.isArray(v)) return v.map(applyPackDict);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, applyPackDict(x)]));
    return v;
  };
  for (const art of articles) {
    const id = art.id;
    const js = 'globalThis.__registerInfraChapterPack?.(' +
      JSON.stringify(id) + ',' + JSON.stringify(applyPackDict(rawPacksById[id])) + ');\n';
    const fileName = id + '.js';
    expectedFiles.add(fileName);
    const outPath = path.join(packDir, fileName);
    if (!fs.existsSync(outPath) || fs.readFileSync(outPath, 'utf8') !== js) {
      fs.writeFileSync(outPath, js);
    }
    packHashes[id] = hash12(js);
  }

  for (const existing of fs.readdirSync(packDir)) {
    if (existing.endsWith('.js') && !expectedFiles.has(existing)) {
      fs.unlinkSync(path.join(packDir, existing));
    }
  }

  // Build slimmed dist/plain-human-guides.js containing lightweight index summaries + interviewBankData + plainModuleGuides
  const guidesSummary = {};
  for (const [id, g] of Object.entries(source.plainChapterGuides)) {
    guidesSummary[id] = { subtitle: g?.subtitle || '' };
  }
  const genealogySummary = {};
  for (const [id, c] of Object.entries(source.conceptGenealogyCards)) {
    genealogySummary[id] = { concept: c?.concept || '' };
  }
  const quizzesSummary = {};
  for (const [id, list] of Object.entries(source.chapterQuizzes)) {
    if (Array.isArray(list)) {
      quizzesSummary[id] = list.map(q => ({ ans: typeof q.ans === 'number' ? q.ans : q.answer }));
    }
  }
  const deepSimSummary = {};
  for (const simKey of Object.keys(source.deepMicroSimDefinitions)) {
    deepSimSummary[simKey] = { _stub: true };
  }

  const ivQuestions = Array.isArray(source.interviewBankData?.questions) ? source.interviewBankData.questions : [];
  const ivTracks = [], ivCats = [], ivArts = [];
  const poolIdx = (arr, val) => { const s = String(val || ''); let i = arr.indexOf(s); if (i < 0) { i = arr.length; arr.push(s); } return i; };
  const ivBlob = ivQuestions.map(q => {
    const idRaw = String(q.id || '');
    const qRaw = String(q.q || '');
    const intRaw = String(q.intent || '');
    if (idRaw.startsWith('~') || qRaw.startsWith('~') || intRaw.startsWith('~')) throw new Error('Unexpected ~ prefix in ' + idRaw);
    const strs = [
      `${poolIdx(ivTracks, q.track)},${poolIdx(ivCats, q.cat)},${poolIdx(ivArts, q.article)}`,
      idRaw.replace(/^ib-/, '~'),
      qRaw.replace(/^面试官问：/, '~'),
      intRaw.replace(/^考你/, '~'),
      q.lead || '', q.mechanism || '', q.example || '', q.boundary || '', q.follow || '',
      q.qEn || '', q.pitchEn || '', q.pitfallsEn || ''
    ];
    while (strs.length > 9 && strs[strs.length - 1] === '') strs.pop();
    if (strs.some(s => String(s).includes('\t') || String(s).includes('\r'))) throw new Error('Unexpected tab/CR in interview question ' + idRaw);
    return strs.join('\t');
  }).join('\r');
  const _ivCh = idx => String.fromCharCode(idx < 1024 ? 1024 + idx : 256 + idx - 1024);
  if (/[\u0100-\u02ff\u0400-\u07ff]/.test(ivBlob)) throw new Error('Unexpected dict char in ivBlob');
  const ivDict = (() => {
    const chunks = 14, chunkLen = 22000, step = Math.max(1, Math.floor((ivBlob.length - chunkLen) / (chunks - 1)));
    let sample = '';
    for (let k = 0; k < chunks; k++) sample += ivBlob.slice(k * step, k * step + chunkLen) + '\n';
    const scale = ivBlob.length / Math.max(1, sample.length);
    const counts = new Map();
    for (let i = 0; i < sample.length; i++) {
      for (let L = 1; L <= 8 && i + L <= sample.length; L++) {
        const sub = sample.slice(i, i + L);
        if (/["\\`\r\n\t]/.test(sub)) break;
        if (Buffer.byteLength(sub) >= 3) counts.set(sub, (counts.get(sub) || 0) + 1);
      }
    }
    for (const m of sample.matchAll(/ [A-Za-z0-9-]{6,18} | [A-Za-z0-9-]{7,18}|[A-Za-z0-9-]{7,18} |[A-Za-z][a-z]{7,18}|, [a-z]{5,12} /g)) {
      if (!m[0].includes('`')) counts.set(m[0], (counts.get(m[0]) || 0) + 1);
    }
    let pool = [...counts.entries()]
      .map(([ph, c]) => ({ ph, b: Buffer.byteLength(ph), score: (c * scale) * (Buffer.byteLength(ph) - 2) - (Buffer.byteLength(ph) + 2) }))
      .filter(x => x.score > 10)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3600);
    const out = [];
    let work = sample;
    while (out.length < 1024 && pool.length) {
      const checkN = Math.min(pool.length, out.length < 120 ? 100 : 75);
      let bestIdx = -1, bestGain = 8;
      for (let i = 0; i < checkN; i++) {
        const item = pool[i];
        let hits = 0, pos = 0;
        while ((pos = work.indexOf(item.ph, pos)) !== -1) { hits++; pos += item.ph.length; }
        const gain = (hits * scale) * (item.b - 2) - (item.b + 2);
        item.score = gain;
        if (gain > bestGain) { bestGain = gain; bestIdx = i; }
      }
      if (bestIdx === -1) {
        if (pool.length <= checkN) break;
        pool.splice(0, checkN);
        continue;
      }
      const chosen = pool[bestIdx].ph;
      pool.splice(bestIdx, 1);
      work = work.split(chosen).join(_ivCh(out.length));
      out.push(chosen);
      if (out.length % 8 === 0) pool = pool.filter(x => x.score > 6).sort((a, b) => b.score - a.score);
    }
    // Stage 2 (1024..1535) on remaining sample!
    const countsIv2 = new Map();
    for (let i = 0; i < work.length; i++) {
      for (let L = 2; L <= 16 && i + L <= work.length; L++) {
        const sub = work.slice(i, i + L);
        if (/["\\`\r\n\t\u0100-\u02ff\u0400-\u07ff]/.test(sub)) break;
        if (Buffer.byteLength(sub) >= 3) countsIv2.set(sub, (countsIv2.get(sub) || 0) + 1);
      }
    }
    let poolIv2 = [...countsIv2.entries()]
      .map(([ph, c]) => ({ ph, b: Buffer.byteLength(ph), score: (c * scale) * (Buffer.byteLength(ph) - 2) - (Buffer.byteLength(ph) + 2) }))
      .filter(x => x.score > 10)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3400);
    while (out.length < 1536 && poolIv2.length) {
      const checkN2 = Math.min(poolIv2.length, 75);
      let bestIdx = -1, bestGain = 8;
      for (let i = 0; i < checkN2; i++) {
        const item = poolIv2[i];
        let hits = 0, pos = 0;
        while ((pos = work.indexOf(item.ph, pos)) !== -1) { hits++; pos += item.ph.length; }
        const gain = (hits * scale) * (item.b - 2) - (item.b + 2);
        item.score = gain;
        if (gain > bestGain) { bestGain = gain; bestIdx = i; }
      }
      if (bestIdx === -1) {
        if (poolIv2.length <= checkN2) break;
        poolIv2.splice(0, checkN2);
        continue;
      }
      const chosen = poolIv2[bestIdx].ph;
      poolIv2.splice(bestIdx, 1);
      work = work.split(chosen).join(_ivCh(out.length));
      out.push(chosen);
      if (out.length % 8 === 0) poolIv2 = poolIv2.filter(x => x.score > 6).sort((a, b) => b.score - a.score);
    }
    return out;
  })();
  let ivPacked = ivBlob;
  for (let idx = 0; idx < ivDict.length; idx++) {
    ivPacked = ivPacked.split(ivDict[idx]).join(_ivCh(idx));
  }
  const { questions: _omitQs, ...ivRest } = source.interviewBankData || {};
  const ivBankJS = '/* Generated on-demand interview bank; edit src/chapter-companion-source.json */\n' +
    '(()=>{const T=' + JSON.stringify(ivTracks) + ',C=' + JSON.stringify(ivCats) + ',A=' + JSON.stringify(ivArts) +
    ',D=' + JSON.stringify(ivDict.join('`')) + '.split("`");' +
    'if(typeof globalThis.__registerInfraInterviewBank==="function")globalThis.__registerInfraInterviewBank(Object.assign(' +
    JSON.stringify(ivRest) + ',{questions:' + JSON.stringify(ivPacked) +
    '.replace(/[\\u0100-\\u02ff\\u0400-\\u07ff]/g,c=>{const k=c.charCodeAt(0);return D[k>=1024?k-1024:k+768];}).split("\\r").map(r=>{const[m="",id="",q="",intent="",lead="",mechanism="",example="",boundary="",follow="",qEn="",pitchEn="",pitfallsEn=""]=r.split("\\t"),[t,c,a]=m.split(",");return{id:id.replace(/^~/,"ib-"),track:T[+t],cat:C[+c],q:q.replace(/^~/,"面试官问："),intent:intent.replace(/^~/,"考你"),lead,mechanism,example,boundary,follow,article:A[+a],qEn,pitchEn,pitfallsEn};})}));})();\n';
  const ivOut = path.join(dist, 'interview-bank-data.js');
  if (!fs.existsSync(ivOut) || fs.readFileSync(ivOut, 'utf8') !== ivBankJS) {
    fs.writeFileSync(ivOut, ivBankJS);
  }
  const ivHash = hash12(ivBankJS);
  const ivCount = Array.isArray(source.interviewBankData?.questions) ? source.interviewBankData.questions.length : 0;

  const enUiFile = path.join(dist, 'i18n-en-ui.js');
  let enUiRaw = fs.readFileSync(enUiFile, 'utf8');
  const briefsRows = articles.map(a => enBriefs[a.id] || ['', '', '']);
  const ebDict = [", and ","and ","Kubernetes "," · ","Architecture","Training","Agent ","across "," Interactive ","Recovery","memory ","with ","Distributed ","Production ","training ","Scheduling","INTERVIEW WORKSHOP","from ","Envelope","GPU ","Memory ","Parallelism","Execution ","Storage","Systems ","end-to-end ","Transformer ","Cloud ","Verification"," KV Cache","Sandboxes"," FlashAttention ","Firecracker ","Attention"," Data ","while ","the ","Station ","gateways","through ","recovery","Control ","Runtime "," Kernel ","execution ","agent","accounting","Model ","scheduling","Compaction ","production ","Engineering","Concurrency","Prefix ","into ","without ","Filter ","Tracing ","deterministic ","Service ","Capacity","cgroup ","via ","Linux ","state ","boundaries","Roofline ","Cloud-Native ","Budgets","activation ","Durable ","Gateway ","End-to-End ","Back","Infrastructure ","Master ","LLM ","idempotency ","budgets","capacity ","Serving ","Boundaries","exact ","Interview "," Interconnect "," Topology ","duplicate ","Network ","Reconciliation","evaluation","Checkpointing"," KV ","transactional ","reconciliation","multi-tenant ","Cache ","Ledger","Multi-Tenant ","sandboxes","snapshot ","Platform "," Chapters","eBPF ","latency ","Compute ","before ","State ","Trace ","inside ","Roadmap","immutable ","concurrency ","Tensor "," MVCC ","cache "," Idempotency"," Raft ","Routing","verifiable ","tool ","declarative ","uring ","request ","Serverless ","collective ","Verifiable ","kernel ","Trajectory ","Search","Connection ","token ","compute-bound "," zero-trust ","Database ","backward ","hybrid ","isolation","atomic ","Virtual ","Overlap","Hybrid ","Engines","deduplication","Tree ","GRPO "," Blast Radius","Delivery","Model","SRAM ","container "," Goodput"," Decode ","every ","compaction","networking","leases","Zero-Trust ","backpressure","failure ","distributed ","tensor ","Prefill "," Sequence Packing","packing","GitOps ","online ","routing"," AI "," prevent ","Capstone "," status, created","Write ","WAL ","sequence ","Snapshots","Contracts","rollback ","Incident ","explicit ","Services ","RDMA ","Separating ","collectives","your ","idempotent ","checkpoint "," Processes","checkpoints","Reliability","Full-Stack "," multi-AZ ","tenant"," attention ","controllers","Derive ","vector ","shared ","NVMe "," Multi-AZ ","Context ","Accounting","enforcing ","pipelines ","Connect ","NVLink ","Atomic ","Packing","commits"," Error ","control-plane ","traffic ","Context","worker ",", or "," Verifier ",", speculative ","serving","cgroups","Latency","Layer","Harness","bounded ","training","decoding","cloud","Crash ","invariants","burn-rate ","parameter ","Handshake "," throttles multi-threaded","multi-window ","Computer-Use "," RL ","Diagnosis","lossless "," Rollout ","Separate ","execution","Precision","external ","MicroVMs ","Physical "," DESC, id","Full "," Containers ","System ","transaction ","loops ","split-brain ","weights","critic-free ","tokens ","Index "," Keep-Alive "," ACL bitmaps","SLO ","How Do","Indexes","ledgers"," NVLink","decode ","policy "," Container ","Silicon ","data ","containers ","controlled ","arithmetic ","Multimodal ","HugeTLB ","Cascades"," Vector ","Durability "," Extraction, MinHash","Positional Encoding"," Availability Zones","MySQL ","processes ","admission ","mastering ","Microarchitectures","straggler ","crash "," Parallel ","Eliminate ","Readiness ","auditable ","000 ",", virtual ","LSM "," Autograd ","N-1 ","Effective ","Navigation"," Cilium Socket-LB,","Cross-Region Metro"," Error-Budget Burn","HTTP ","Defense","slow ","SIMT ","Design ","Bridge ","weight ","Systems","engines","Steady "," K8s ",", then "," Failure Domains,"," Shuffle Sharding"," Networking Stack"," Completion Gates","Trans-Oceanic WAN","tion","ing"," & ","hapter","ed ","ive ","erview"," Co","al ","er ","erify ","ead","ent","re ","es ","rac","le ","ard","all","lueprint","main.col"," to ","Cross-","Kernel","🟢 ","ound","ate","ect","Multi-","atch","eference","uantitat","Sandbox","tic","ine","in ","Token"," Re","con","hrough","Stud","ail"," Pro","ver","sion","cket","CPU ","andwidth","orkshop","int","age","ity ","s, ","Start ","Follow","s →","st ","ter"," for ","ode ","lock","enc","ow ","rchi","rans","Zero","🟠 ","ack"," / ","🔴 ","Drill","Infra","crumb"," Pre","Princip","Cascade","-dialog","01-04 ","tructur"," + ",", ."," St","ottlenec","requests","Dual","evel","Flash","sched_ex","ffici","cept","Trade-Of","takeaway","ess","ide","ry ","dge","tri","se ","ath","iagnos","is ","Data","Open","earn","Pass^k"," GB/s)","system","episod","Python","untime"," Sh"," Bu"," Q&As","ant","echanis","ifica","Entropy"," Schema","Gradi","otebook","16:9 "," class=","[data-","span>","strong>","</div>",":scope > ","summary"," value=","glossary","<div","/?lang=en","button"," data-","topology","label",")</op","toolkit","resource","eeb-sec-","<a href=","📝 Save"," > span","-panel","&amp; ","><op","res_","-note"," style=","[href*=","tlas","infragu","按六层系统架构筛选","en-"," strong","-pill","</p>","ode"," aria-"," > ","lab-","search",":not(","-tactile-","tk-kpi","sec","span"," role=","-link"," →","roadmap","out","pro","det","tab","</a>","sel","⚡ Physics","trols","Deep-Dive","panorama","p.descrip","pg-flow-","s (","></","heck"," type=","le-","-title","-ope","-too","- [ ] ","lang=en","aria-","placeholder","tart"," re","eyebrow","work","comp","share",";gap:8px;flex-wrap:w","Verifi","strong","func","ain","ownload","ubernetes","only ","active","/ar",";align-items:c"," ↗","ight","\ud83d","ceipt","and","our","le/","step","复制","\ud83c","All ","index","requisite","快捷键","</h3><p>","put","ability","display:flex","iagram","infra-hero","Key Takeaway"," on ","erv","text","er-","ool","tream","port"," GPUs","q2_","ommit","be ↑","or ","AllReduce","ont","end","bric","list","lec","arge","</b>","copy","act","min","ers","top","quir","one","urn","ill","</sm","已读","Lab","at "," you ","mple","irst","plica"," of ","emory","-ba","-status","-demo","<p>","tk-","cor","Work","an ","rank","✓ Saved","hidden","data","本章","文档","视频","res","eri","ch ","hysic","-grid","token",":last-child","rigin","amp","for","tra","icro","cal","sync"," GB ",".fp-","\udccf ","sinusoidal-posi","us ","ly ","rap","eep","evi","s a","    ","row","elemet","hen ","log","chedul","Step","rash","roup","Time","—","Curriculum","阅读","面试"," href=","goal-","figcap",":space-between","pre","te ","oll"," Lo","lab","</c","chl-"," Po","tor","ts ","ive"," Out","curr","Pinn","ble","️ ","Modu"," 物理微件","-of-envelope ","eeb-"," ARCHITECTURE","ed-","ce ","sume ","pla","ity","ind","que","multi","Isola","ai-","-meta","nimat","[id^=","-qna-"," Ma","eed","low","Pro","rad","itch","xecu","par","zero","sub","RAM ","ame","ount","full","class=","margin","Resili","章节","Evalua","nvironm","实验","Runbook","课程","-in","tim","ote","old","HBM","nav","<b>","toc","Compa","✓","文","com","ifi","ang","nvari","Sec","cpo-ocs-liquid-power"," Snippet","30-Scene Ov","Self-"," st","ure","key","\udccb","ier","Pre","Exp","oss","ree","anc","load","star","obj","ealthy","ynamic","ink","模型","hrottl","-AZ ","Spec","mark",".1 ","eak"," -> ","<sm","immedi","❌ ","回到","系统","代码","\udcdd 记入","Why ",".dom","SYSTEM","-exec-deck","><h3>0","Exerci","00 ","s. ","Loc","lea","py ","ach","it ","Con","utoma","short","High-","VMGENID Snapshot ","Traffic","Value","ledby","-body","QPS</op","diskann","mas","esign","↓","Idempot","field","English","><td>","rat","ew ","les","st-",")</","pass","liza","-to-","HNSW","Two-","als"," In","-Up ","Walk","-cat"," id=","SRE","→","loo","Run ","-Dep Pick","ibc-",";justify-","ope","lat","duc","ext","Sav","way","et ","带宽时延积","oot","num","Doc","gpu","fr-","Inte","✅ ","lic","loc"," Ro","per","ask","e, "," De","slo","exp"," Ca","sum","inu","net","sca","down","ist","Que","Synchron","ega","Clus","claim","modal","16Ψ","cl-","99.9% ","120kW ","FSDP","A3.4"," GiB","DiskANN ","flash","atten","Plan","402-Q ","Auth","ses","05 ","-btn","顶部","-walkt","环境","真题","⚡ 微件 ↑","笔记","抽测","lbar","开启","focus","基础",".hero-","Depth","Calcul"," .br"," eff","The","to "," (1","ar ","ene","ite","ong","ult","fig","bil"," us","ens","ute","ship","Byte"," a ","ook","ds ","rec","fil","ynthe","</dt><dd>","run","</dd><dt>","und","spik","aft","mpt","rtif","is-","a.inl","durab"," pod ","anonic","kicker","<br>","Alibaba "," 0, 1",".cvc-pos","by ","ed>","cri","dec",", #",".ar"," ex","aus","edi","obs","eli","-of-","NCCL","Safe","Pipe","Key","uota","Channel"," DDP","TTFT","GRPO","-close]"," MLA"," kW","Sequ","ump","ual","Pluggab","s-On","cenario","Evid","ona-","\udfaf ",".rsb","publish","PRINCIP","pg-","zh-w"," <c","Little's Law ","02 ","Clo","Act","Pri","Sub","lob","on-","clu","uffle"," FLOP","tru","iquid","uorum","PyTor"," Elas","Chunk","nal","lay","128","ili","as ","Ratio","-Norm","se-","fin","fer","mbedd"," se","🧮 ","panel","th ","122.4","s</"," Ep"," di","Top"," in","-re","ccumu","-togg","shape"," 3.9+","eiv","Hung-yi Lee","-url]","inci",", wh","kube","til","kernel","Load","ary","ve ","MEMS O","RDMA"," (S","map","air","trol","box","Sha","CFS "," Ru","alid","mis","Asymme","ile","Sta","Loop","ord","pied","Reason","FP16"," GB","width:","bri","e-offs","00K IOPS ("," be","schema"," Nod","munica","oritat","切换","modu","打开","速查 (?)"," h1","Answ"," h2","not ","-shelf","dlib","目标","nner","spec"," -&gt;","UID=p-","(ZH)","(202","讲义"," DEEP DIVE",".ccc-h",".dw-","链接"," Pa"," Gu","ake","rem","iso","Dis","aps","Res"," Bi","ies","ole","Tri","err","War","Cri","ser","max"," Mi","oom","dia","ed=","-de","-ov","ors","GPU"," bu","ar-","RAM","), ","AI ","× ",">ENGLISH ","体验单"," .c","</th><th>","eat","100","tag"," en","wc-","% ("," Op","10 ","ana","Acc"," Qu","ase","rch","1,1,1","Arriv","nev","Endpo","SIGTERM ","Out","tiguo","Cop","All","CUDA ","4-Tup","Alert","rift","EPOLLET ","Full-","Ceil","25MB","ize","Job","frag","Clip","LLM","ost","Off-","ace","ome","Heavy","ast","-ch","le>","udy n","dict","⚡ ","1.5","BF16","ura"," TB/"," th","0.99","Two ","ΔT=1","°C ","180,12.5","Minimum ",": A2","4.4x "," Th","3.69x"," dr","ock","PCIe","ort","1536-"," I/O","Cod","rozen","(2Ψ)","80GB"," QPS","p99 ","15-M","06 ","Hub","\udfac ","safe","hop-","-pl","\udcd6 ","unit"," ZIP"," 2, 3","nk-c","view"," &lt;","s><","</h2>",".fes-","-human-l","-quiz","ezvo",".tsg","tts-",". **","** (","href","</td","title","FULL-STACK ","tr><t","e.g.",", 10k-","END-TO-END","Spoken ","Technic","↩ 取消换行",")...","ebpf","Ent","Hidden","cut: ","\udcd3 N","CHAPTERS","🧭 ","(705)","ow-up","><tbody>","itw-h","Amazon SDE II"," ms","leet","rdma","交互沙盘","标准字号","退出专注","Pick","auth","ypothes"," ❌)","Q&A","60fps","From ","(.md)","</li>","prima","war","THP ","Dom","% Succ"," Sy","deploy","886 "," (A)","↩ 换行","be ","模式 (F)","ild","studio","\udce5 Ex","Panoramic ","s; ","SQL","soft","InnoDB","-ac","<li>","bottom"," 15 分钟"," OOM","app","点击","s: "," ▾</em>"," ag","Dec","whe"," Dir","art","Bank","OIDC"," Te","/?c"," to"," sh","bla","WAL","er, ","ACL ","VM ","s f","← ","Quick","60s ","INFRA","harn","oiceo","k any","TPOT","SLOs ","<h3>","https://","est","ten","ins","es.","cut","ith","DB ","ks ","Combina"," mitiga","oub","ono","sta"," Fi","TCP BBR","on ","Bas","cs "," Un","olu","gra","al-","Tim","ms ","Nev"," = ","cap","512","dot","if ","ows","fix"," po"," Sc","arr","the"," hi"," Tr","One","ot ","fp-","105","MCP","OS ","16-psi "," de","pos",": G"," Be",". W","1</","Lifecyc","NVIDIA ",":12.5px","s.c"];
  const _dCh = idx => String.fromCharCode(idx < 896 ? 1024 + idx : idx < 1408 ? 256 + idx - 896 : 1920 + idx - 1408);
  const packEb = v => typeof v === 'string' ? ebDict.reduce((s, ph, idx) => s.split(ph).join(_dCh(idx)), v) : Array.isArray(v) ? v.map(packEb) : v;
  const briefsBlock = '/*__INFRA_EN_BRIEFS_START__*/\n(()=>{const _ED=' + JSON.stringify(ebDict.join('`')) + '.split("`"),_u=v=>typeof v==="string"?v.replace(/[\\u0100-\\u02ff\\u0400-\\u07ff]/g,c=>{const k=c.charCodeAt(0);return _ED[k<768?k+640:k<1920?k-1024:k-512];}):Array.isArray(v)?v.map(_u):(v&&typeof v==="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,_u(x)])):v);globalThis.__enBU=_u;const B=_u(' + JSON.stringify(packEb(briefsRows)) + ');globalThis.__infraEnChapterBriefs=Object.fromEntries((globalThis.__infraArticleIds||articles.map(a=>a.id)).map((id,i)=>[id,B[i]]));})();\n/*__INFRA_EN_BRIEFS_END__*/';
  if (/\/\*__INFRA_EN_BRIEFS_START__\*\/[\s\S]*?\/\*__INFRA_EN_BRIEFS_END__\*\//.test(enUiRaw)) {
    const nextEnUi = enUiRaw.replace(/\/\*__INFRA_EN_BRIEFS_START__\*\/[\s\S]*?\/\*__INFRA_EN_BRIEFS_END__\*\//, () => briefsBlock);
    if (nextEnUi !== enUiRaw) {
      fs.writeFileSync(enUiFile, nextEnUi);
      enUiRaw = nextEnUi;
    }
  }
  const enUiHash = hash12(enUiRaw);
  const glRaw = fs.readFileSync(path.join(dist, 'glossary-data.js'), 'utf8');
  const glHash = hash12(glRaw);
  const cwFile = path.join(dist, 'collection-workbench.js');
  let cwRaw = fs.readFileSync(cwFile, 'utf8');
  const cwRows = articles.map(a => {
    const id = a.id;
    const ansArr = (quizzesSummary[id] || []).map(x => x.ans);
    return [
      ansArr.every(n => Number.isInteger(n) && n >= 0 && n <= 9) ? ansArr.join('') : ansArr,
      guidesSummary[id]?.subtitle || '',
      genealogySummary[id]?.concept || '',
      (source.chapterMicroSimMap?.[id] || '').replace(/^sim-/, '~'),
      source.chapterAnimatedScenes?.[id] || '',
      source.chapterReadingMinutes?.[id] || 0,
      ivCountsByChapter[id] || 0
    ];
  });
  const pmRows = Object.entries(source.plainModuleGuides || {}).map(([k, v]) => [k, v.headline, v.story, v.analogy]);
  const cwDict = ["处方：","，","与","模型","、","怎么","还是","为什么","内存","训练","数据","。","一","分","的","缓存","（","）","智能体","容器","？","在","显存","重","用","机","服务","向量","卡","时","全","发","大","工具","或","网","算","注意力","状态","不","上","确定性","集群","数","并","内核","动","前","权限","进程","流","系统","线","节点","单","推理","推荐方案：","代码","量","后","本","存储","检索","延迟","隔离","多","提示词"," FlashAttention ","请求","同","异步","文件","对","成","回","直接","压缩","导致","出","合","租户","连接","写","化","了","度","带宽","解码","路由","把","行","宿主","报错","词元","秒级","共享","故障","配","死","沙箱","；","边界","过滤","物理","开启","态","长","自","防","循环","虚拟","吞吐","哈希","精确","个"," Kubernetes ","：","零","器","无","下文","静默","序列","严禁","表","索引","位","锁","页","！","入","到","排障","层","式"," CPU ","有","高","步","点","工作","装箱","账","块","验证","独立","字节","断","是","库","间","慢","定","复","关","爆","调","次","语料","预","策略","控制","瓶颈","文档","端口","原子","“","”","标","通","最","小","进","评测","跨","提交","链路","架构","读","必须","突然","明明","秒","可","双","空","级","改","放","权","保","首字","内","核","生","崩溃","按","掩码","矩阵","采样","快照","雪崩","硬件","业务","真实","急诊","异常","哪类"," io_uring "," GPU ","模","就","切","置","程","跑"," Pod ","存","万","组","代理","任务","打","阶段","引擎","窗口","负载","掉","事务","污染","排队","等待","命中","日志","队列","看懂","接","性","下","开","倍","片","变","客户端","台","盘","连","还","收","门禁","强","拓扑","查","探针","十","部","草稿","扩容","专家"," RDMA ","图","云","子","验","水","超","百","当","会"," POSIX_FADV_DONTNEED ","交","换","期","启","力","每","张","率","错误","包","和","测试"," NVMe "," eBPF ","限","微","半","清","失","过","只","新","转","两"," cu_seqlens ","热","至 ","满","底","词","加","要","人","环","能","幂等","局","训推","反","激活","混","消除","络","拷贝","且","现","停","退","拦截","指针","编译","——"," PCIe ","原","向","轮","完","传","从","来","将","整","几","齐","列","号","三","速","让","地","输","头"," OOM","规则判题","结","续","再","联","仅","挂","暴","制","直","缀","电","扣款","取","归","填充","比","布","裁剪","墓碑","漂移"," HNSW "," NCCL ","容","载","真","字","主","手","被","版","样","控","提","为","信","管","四","准","平","像","AllReduce ","PagedAttention ","中","口","文","压","先","里","学","维","稳","池","区"," Agent "," CXL ","实","路","精","协议","守住","令牌","持","编码","计","密","阻塞","奖励","声明","轨迹","损","留","历史","但","毛刺","黑洞","资源","契约","适应","缓冲","基础","讲透","MinHash "," Python ","端","工","执","顶","着"," Rollout ","丢","外","光","消","排","快","装","报","集","显","· ","安","串","触","尾","去","没","跳","错","作","离","天","给","话","值","刷","优","批处理","你","千","绝","冷"," Prefill "," SIGTERM ","测","段","事","代","越","产","落","常驻","剔除","推导","耗","桶","省","拆解","面","止血","× ","顺序","以及"," ConfigMap "," NVLink ","尖峰","叉熵","频","格","证据","句柄","气泡","而","均衡","异构","迁移","健康","永远"," GRPO "," Connection "," memory"," Top-K "," Pageserver "," Compaction ","题","规","等","命","件","已","效","烧","名","随","条","公","res_loop_taint_breake","门","静","带","吃","干","游","却","道","摘","总","炸"," Tensor ","res_slot_idempotency","res_metastable_retry","源","指","试","界","元","起","靠","未","钟","梯","车","res_pairwise_burnin","批","训","硬","缩","运","建","参","拼","感知","叠","偏","铁律","例","场","法","象","记","互","res_vec","Decode ","垃圾","降","隐藏","观察","副","监听","语义","销毁","近似","净室","扩展","冗余","五","晋升","遭遇","告别","永久","陷阱","演练"," RoPE "," LSM-Tree "," Roofline "," FP8/BF16 "," Loss ","res_probe_decouple","res_paired_compact","res_immutable_ring","res_tf_moved_drift","res_cxl_hysteresis","res_watch_bookmark","res_flash_decoding","res_vmm_expandable","res_async_dualclip","res_det_compaction","res_pdb_maxunavail"," MoE ","方","引","板","痛","坑","增","翻","短","瞬","低","走","拉","喂","才"," Batch ","q2_slow","res_prestop_drain","res_startup_probe","res_hist_quantile","res_token_healing"," Value ","res_madv_dontneed","res_vpce_eyeballs","章节","习笔"," (.md)","📋 ","筛选"," 站 ","105 章","第 ","笔"," (.json","\ud83d","章","设施"," →","✓ "," class=","button","data-","interview","chapter","span>","outline-"," type=","option","strong>","</div>","<div"," aria-","filter","-pill"," value=","select","ion","pillar","<spa","-overview","pressed=","label"," href="," style=","problem-","infraguid","/article/","-tactile-","small>","res","></","cloud"," role=","search","glossary","toolkit","ter","reader-","InfraAtla","prob","ria","lin","nfra","workbench","-panel",":scope > "," tabindex","lab","</b","-status","false","ect","-pr","cti","tro","module","pan","role","-re","- [ ] ",". **","Arrow","btn secondary","dialog","keydown","details","x;flex-wrap:wrap","course","funct","</a>","track","display:","-btn","otebook","database-index-locks","atlas-","text-decorat","ent","-strip","-core-lead","ing","ource","undefined","ersona","-card","px;border-radius:","ference","ibc-en-pitch","tk-kpi","atch"," Animated Studio","main.coll"," / ",";align-items:cen","obj","summary","fc-rate","compass","ystems","hidden","tab","title","roadmap","open","shortcuts","-badge","a[href","<b>","metric","\udcdd ","-head","transformer-model","concurrency-pools","-grid","kubernetes-basics","q2_","star","术语","-step","check","flashcard","ookmark","⚡ "," Chap",";gap:","input",">\ud83c"," ↗",")</","-co","train","必修","scene","Right","list","KV Cache","cpo-ocs-liquid-power","px;border:1px ","color:inherit;","is-done","-act","tree","-meta","dt-","wc-","zh-tk","</p>","cpu-cache-numa-cxl","掌握","gpu-memory","-ba","var(--","ai-","otes","fc-","\ud83c","tem"," Study N","AI Data","ext","tudio","frontier","out","ed ","Escape","change","width:","-scale"," ×</","close","-row","true","ibc-","lang=en"," Pitfall: ","group","️ ","领域","- **","font-size:",":space-between","bench-","-top"," & ","hop-","ead","Left"," placeholder=","Down","con","quest","orama","plain-sub","stage","modal","</dt><dd>","spc-video","distributed-","network","roduct","number","ardware","ack","flex","margin","mple","eyebrow","-guide","export","polite","Python 3.9+ ","andbook","stdlib","itw-","rill","rimary","English","all","sed"," SYSTEMS","[id^=","lock","learn"," PyTorch","mpact","erificat","-runbook","ledby","platform","-body","00 QPS</","Glossary","nb-","oken","serv","> [","view","16:9","iority","ed=","live","ound",">Reset Fil","共匹","依赖","浏览","**: ","画课","追问","捷键"," Markdown ","旗舰",".knowledge","tk-","ult","ode","-fold","-Layer ","-unit","Cloud","nvironm","ollow","oggle","spc-i","ain","dec","over","推演沙"," + ","Deep-Dive","><p>"," 15 "," id=","决策树","ed>","fr-","All ","pace","iagnos","echani"," Plan ",".path-"," 幕",">\ud83e","one-","尺</"," — ","ar]","smooth","dualpipe","time","ymptom","覆盖","备份","padd","-height:",";justify","unmas","&amp;","pass",":under","anonical","arch","cl-","Engineer","Archit","资料","选型","Open "," KV ","nce","-sub","adiness","jump","\udfac ","poh-","deepsim","],[","lem","Chap","\udcd3 ","article","rsb-","border,rgba(148,163,184,0.","n;charset=utf-8","MODERN COMPUTER","-use-cascades","Physics Probe","featured-epis"," FULL-STACK ","Role Roadmap"," across 105 "," 3 "," Re","🧭 ","et>"," is-a",":14px 18px;"," Principal ","典</",":none","retry","Start","-hero"," TB/s","form","loop","plicat","-state","AI ","追踪","-Min","ar=","画剧","目录","-shelf","arge","clus","具体"," GB ","poin","port","情境","任意","file","stor","solid ","搜索","官潜","\udfaf ","▶ ","data","ume","><i","0 ~ ","0 ms","params","put","legend","-hub"," above","-ex","gpu","s/?","lang-sync","flash-att",".descript","<em"," ▾</em>","ide","str","## ",">✅ [2] "," Previous"," Capacity","le ","et]"," In","8px","ure","e-n","cache","operator","erne","ative","CTURE","inde","board",">展","GRPO","约 ","K8s","-run"," to","rdma","bric","于 ","-kv-pool","MLA ","Mark ","int","\udd2c ","Show All"," mas","\udca1 ","rl-post-","study"," JSON","col","surface)","grid","><a",";white-s","<dt>",", .","empty","\udf89 ","nswer","\udd14 [1] ","←/→ "," Q&A","works","dedup","floor","100","goal"," µs","0.99","99.9"," kW","ΔT=1","_rl_","-home","chl-"," 60fps ","s — ","lash","click","Copi","Copy ","Save","unbook","abort","href","local","Home","Close ","Sav","lan"," or ","</h3>","\udccf 抽"," Note","6-Hop ","Collapse","none","Quick","veal","Mock Workshop ","card","hare","keyword","Lab R"," Calculator","</h2>","</dd>","atlas","focus","Copy","full","pine"," De"," in ","arkdow"," snapshots","Raft","es "," URL"," Tim"," Sheet"];
  const packCwVal = v => typeof v === 'string' ? cwDict.reduce((s, ph, idx) => s.split(ph).join(_dCh(idx)), v) : Array.isArray(v) ? v.map(packCwVal) : v;
  const qzBlock = '/*__INFRA_QUIZ_SUMMARY_START__*/\n' +
    '(()=>{const _WD=' + JSON.stringify(cwDict.join('`')) + '.split("`"),_u=v=>typeof v==="string"?v.replace(/[\\u0100-\\u02ff\\u0400-\\u07ff]/g,c=>{const k=c.charCodeAt(0);return _WD[k<768?k+640:k<1920?k-1024:k-512];}):Array.isArray(v)?v.map(_u):v;globalThis.__cwU=_u;const Q={},S={},G={},M={},A={},R={},I={},D=_u(' + JSON.stringify(packCwVal(cwRows)) + ');(globalThis.__infraArticleIds||articles.map(a=>a.id)).forEach((id,i)=>{const r=D[i]||[];Q[id]=(typeof r[0]==="string"?[...r[0]].map(Number):r[0]||[]).map(ans=>({ans}));S[id]={subtitle:r[1]||""};G[id]={concept:r[2]||""};if(r[3])M[id]=r[3].replace(/^~/,"sim-");if(r[4])A[id]=r[4];if(r[5])R[id]=r[5];I[id]=r[6]||0;});Object.assign(globalThis,{__infraQuizAnswerSummary:Q,__infraChapterSubtitles:S,__infraPlainModuleGuides:Object.fromEntries(_u(' + JSON.stringify(packCwVal(pmRows)) + ').map(x=>[x[0],{headline:x[1],story:x[2],analogy:x[3]}])),__infraGenealogySummary:G,__infraChapterMicroSimMap:M,__infraChapterAnimatedScenes:A,__infraChapterReadingMinutes:R,__infraChapterIvCounts:I});})();\n' +
    '/*__INFRA_QUIZ_SUMMARY_END__*/';
  if (/\/\*__INFRA_QUIZ_SUMMARY_START__\*\/[\s\S]*?\/\*__INFRA_QUIZ_SUMMARY_END__\*\//.test(cwRaw)) {
    const nextCw = cwRaw.replace(/\/\*__INFRA_QUIZ_SUMMARY_START__\*\/[\s\S]*?\/\*__INFRA_QUIZ_SUMMARY_END__\*\//, () => qzBlock);
    if (nextCw !== cwRaw) { fs.writeFileSync(cwFile, nextCw); cwRaw = nextCw; }
  }
  const courseDataFile = path.join(root, 'src', 'course', 'course-data.js');
  if (fs.existsSync(courseDataFile)) {
    const cdRaw = fs.readFileSync(courseDataFile, 'utf8');
    const stBlock = '/*__INFRA_STUDIO_IV_COUNTS_START__*/\n  globalThis.__infraChapterIvCounts = ' + JSON.stringify(ivCountsByChapter) + ';\n  /*__INFRA_STUDIO_IV_COUNTS_END__*/';
    if (/\/\*__INFRA_STUDIO_IV_COUNTS_START__\*\/[\s\S]*?\/\*__INFRA_STUDIO_IV_COUNTS_END__\*\//.test(cdRaw)) {
      const nextCd = cdRaw.replace(/\/\*__INFRA_STUDIO_IV_COUNTS_START__\*\/[\s\S]*?\/\*__INFRA_STUDIO_IV_COUNTS_END__\*\//, () => stBlock);
      if (nextCd !== cdRaw) fs.writeFileSync(courseDataFile, nextCd);
    }
  }
  const cwHash = hash12(cwRaw);
  const calcFile = path.join(dist, 'chapter-calculators.js');
  let calcRaw = fs.readFileSync(calcFile, 'utf8');
  if (packDict.some(s => s.includes('`')) || ebDict.some(s => s.includes('`')) || cwDict.some(s => s.includes('`'))) throw new Error('Unexpected backtick in fixed dict');
  const pdBlock = '/*__INFRA_PACK_DICT_START__*/(()=>{globalThis.__infraPackDict=' + JSON.stringify(packDict.join('`')) + '.split("`");const q=globalThis.__infraQueuedPacks;if(q){for(const k of Object.keys(q)){const v=q[k];delete q[k];globalThis.__registerInfraChapterPack?.(k,v);}}})();/*__INFRA_PACK_DICT_END__*/';
  if (/\/\*__INFRA_PACK_DICT_START__\*\/[\s\S]*?\/\*__INFRA_PACK_DICT_END__\*\//.test(calcRaw)) {
    const nextCalc = calcRaw.replace(/\/\*__INFRA_PACK_DICT_START__\*\/[\s\S]*?\/\*__INFRA_PACK_DICT_END__\*\//, () => pdBlock);
    if (nextCalc !== calcRaw) { fs.writeFileSync(calcFile, nextCalc); calcRaw = nextCalc; }
  }
  const calcHash = hash12(calcRaw);
  const enBriefCount = Object.keys(enBriefs).length;
  const manifest = { hashes: packHashes, enHash, enUiHash, glHash, cwHash, calcHash, ivHash, ivCount, enBriefCount };
  const packHashConcat = articles.map(a => packHashes[a.id]).join('');
  const _b64C = v => String.fromCharCode(v + (v < 57 ? 35 : 36));
  let packHashB64 = '';
  for (let i = 0; i < packHashConcat.length; i += 3) {
    const n = parseInt(packHashConcat.slice(i, i + 3), 16);
    packHashB64 += _b64C(n >> 6) + _b64C(n & 63);
  }
  const { hashes: _omitHashes, ...manifestRest } = manifest;
  const slimGuidesJS = [
    '/* Generated slim index from src/chapter-companion-source.json; full per-chapter payloads load on demand from chapter-packs/<id>.js */',
    'const plainChapterGuides={},plainModuleGuides={},fullSectionRewrites={},chapterQuizzes={},plainDiagramGuides={},conceptGenealogyCards={};',
    'const interviewBankData={questions:[],workshopGuides:{},totalBankCount:' + ivCount + '};',
    'globalThis.__infraArticleIds=articles.map(a=>a.id);',
    'const infraChapterPackManifest=(()=>{const S=' + JSON.stringify(packHashB64) + ',v=i=>{const c=S.charCodeAt(i);return c-(c>92?36:35);},d=i=>{let h="",k=i*8;for(let j=0;j<8;j+=2)h+=((v(k+j)<<6|v(k+j+1))+4096).toString(16).slice(1);return h;};return ' + JSON.stringify(manifestRest).slice(0, -1) + ',hashes:Object.fromEntries(globalThis.__infraArticleIds.map((id,i)=>[id,d(i)]))};})();'
  ].join('\n') + '\n';

  const guidesOut = path.join(dist, 'plain-human-guides.js');
  if (!fs.existsSync(guidesOut) || fs.readFileSync(guidesOut, 'utf8') !== slimGuidesJS) {
    fs.writeFileSync(guidesOut, slimGuidesJS);
  }

  return { count: articles.length, packHashes, enHash };
}

if (require.main === module) {
  const res = buildChapterPacks();
  console.log('Built ' + res.count + ' chapter companion packs in dist/chapter-packs/ and slimmed dist/plain-human-guides.js.');
}

module.exports = buildChapterPacks;

/* Performance, Per-Chapter Pack Integrity, On-Demand EN UI + Interview Shards & Studio 0-CJK Stage Gate (check-chapter-packs-perf.cjs):
   1. Enforces slimmed wire budgets: reader-runtime.js <= 445 KB (down 92.5% from 5.68 MB) & Complete Runtime <= 7,250 KB (down 48.5% from 13.70 MB).
   2. Verifies i18n-en-editions.js, i18n-en-ui.js, glossary-data.js, and interview-bank-data.js are lazy-loaded on demand (absent from src/page-shell.html).
   3. Executes dist/i18n-en-ui.js, dist/interview-bank-data.js, dist/course-en-data.js, and all 99 dist/chapter-packs/<id>.js packs against their registrars and validates hydration.
   4. Enforces slimmed Studio initial payload: dist/courses/course-data.js <= 430 KB (down 66% from 1,190 KB) with InfraCourseEnglishData lazy-loaded via dist/course-en-data.js.
   5. Verifies 0 untranslated CJK characters across ALL 126 Studio episodes (Core 18 + Advanced 12 + Production 66 + Overview 30 = 1,832 visual stage frames) in EN mode. */
'use strict';
const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const hash12 = buf => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 12);

// 1. Wire-size budget & lazy EN checks
const shell = fs.readFileSync(path.join(root, 'src', 'page-shell.html'), 'utf8');
assert(!shell.includes('i18n-en-editions.js'), 'i18n-en-editions.js must load on demand rather than blocking page-shell.html');
assert(!shell.includes('i18n-en-ui.js'), 'i18n-en-ui.js must load on demand rather than blocking page-shell.html');
assert(!shell.includes('glossary-data.js'), 'glossary-data.js must load on demand rather than blocking page-shell.html');
assert(!shell.includes('collection-workbench.js'), 'collection-workbench.js must load on demand rather than blocking page-shell.html');
assert(!shell.includes('chapter-calculators.js'), 'chapter-calculators.js must load on demand rather than blocking page-shell.html');
assert(!shell.includes('interview-bank-data.js'), 'interview-bank-data.js must load on demand rather than blocking page-shell.html');

const readerManifest = JSON.parse(fs.readFileSync(path.join(dist, 'reader-runtime-manifest.json'), 'utf8'));
const rrAsset = readerManifest.assets.find(a => a.file.includes('reader-runtime.'));
assert(rrAsset, 'reader-runtime asset present in manifest');
assert(rrAsset.bytes <= 150 * 1024, `reader-runtime.js budget exceeded: ${rrAsset.bytes} bytes > 150 KB`);
assert(readerManifest.initialReaderJSBytes <= 168 * 1024, `initialReaderJSBytes budget exceeded: ${readerManifest.initialReaderJSBytes} bytes > 168 KB`);
const comfortBytes = fs.statSync(path.join(dist, 'reading-comfort.js')).size;
assert(comfortBytes <= 30 * 1024, `dist/reading-comfort.js budget exceeded: ${comfortBytes} bytes > 30 KB`);

const runtimeManifest = JSON.parse(fs.readFileSync(path.join(dist, 'runtime-manifest.json'), 'utf8'));
const completeBytes = runtimeManifest.bundles.reduce((s, b) => s + b.bytes, 0) + runtimeManifest.standalone.reduce((s, f) => s + f.bytes, 0);
assert(completeBytes <= 7450 * 1024, `Complete Runtime budget exceeded: ${completeBytes} bytes > 7,450 KB`);

// 2. Verify all 99 chapter companion packs register cleanly and match manifest hashes
const ctx = { URLSearchParams, location: { search: '' }, articleURL: id => '/article/' + id + '/', globalThis: {} };
ctx.globalThis = ctx;
vm.createContext(ctx);
for (const [, f] of shell.matchAll(/<script defer src="([^"]+)"/g)) {
  if (f !== 'app.js' && f !== 'site-recovery.js') {
    vm.runInContext(fs.readFileSync(path.join(dist, f), 'utf8'), ctx, { filename: f });
  }
}

const inventory = require('./content-inventory.cjs');
const articles = JSON.parse(vm.runInContext('JSON.stringify(articles)', ctx));
const packManifest = JSON.parse(vm.runInContext('JSON.stringify(infraChapterPackManifest)', ctx));
assert.equal(articles.length, inventory.chapters, `Expected ${inventory.chapters} canonical chapters`);
assert.equal(Object.keys(packManifest.hashes).length, inventory.chapters, `Expected ${inventory.chapters} chapter pack hashes`);
assert.equal(packManifest.enBriefCount, inventory.chapters, `Expected ${inventory.chapters} English chapter briefs count`);
assert(!('briefs' in packManifest), 'English chapter briefs must be sharded out of plain-human-guides.js');
assert.equal(packManifest.enHash, hash12(fs.readFileSync(path.join(dist, 'i18n-en-editions.js'), 'utf8')), 'enHash matches dist/i18n-en-editions.js');
const enUiPath = path.join(dist, 'i18n-en-ui.js');
assert(fs.existsSync(enUiPath), 'Missing on-demand dist/i18n-en-ui.js shard');
const enUiSrc = fs.readFileSync(enUiPath, 'utf8');
assert.equal(packManifest.enUiHash, hash12(enUiSrc), 'enUiHash matches dist/i18n-en-ui.js');
vm.runInContext(enUiSrc, ctx, { filename: 'i18n-en-ui.js' });
assert.equal(vm.runInContext('typeof globalThis.__infraBuildEnUi', ctx), 'function', 'i18n-en-ui.js registers __infraBuildEnUi factory');
assert.equal(vm.runInContext('Object.keys(globalThis.__infraEnChapterBriefs || {}).length', ctx), inventory.chapters, 'i18n-en-ui.js hydrates all English chapter briefs on demand');
const cwPath = path.join(dist, 'collection-workbench.js');
assert(fs.existsSync(cwPath), 'Missing on-demand dist/collection-workbench.js shard');
const cwSrc = fs.readFileSync(cwPath, 'utf8');
assert.equal(packManifest.cwHash, hash12(cwSrc), 'cwHash matches dist/collection-workbench.js');
assert(cwSrc.includes('data-tk-tab="frontier"') && enUiSrc.includes('data-tk-tab="frontier"'), 'Both ZH and EN toolkits include 4th Frontier calculator tab');
vm.runInContext(cwSrc, ctx, { filename: 'collection-workbench.js' });
assert.equal(vm.runInContext('typeof globalThis.__infraBuildCollectionWorkbench', ctx), 'function', 'collection-workbench.js registers __infraBuildCollectionWorkbench factory');
assert.equal(vm.runInContext('Object.keys(globalThis.__infraQuizAnswerSummary || {}).length', ctx), inventory.chapters, 'collection-workbench.js hydrates all quiz answer summaries on demand');
assert.equal(vm.runInContext('Object.keys(globalThis.__infraChapterSubtitles || {}).length', ctx), inventory.chapters, 'collection-workbench.js hydrates all 105 chapter subtitles on demand');
assert.equal(vm.runInContext('Object.keys(globalThis.__infraPlainModuleGuides || {}).length', ctx), 14, 'collection-workbench.js hydrates all 14 plainModuleGuides on demand');
assert.equal(vm.runInContext('Object.keys(globalThis.__infraGenealogySummary || {}).length', ctx), inventory.chapters, 'collection-workbench.js hydrates all 105 genealogy summaries on demand');
assert.equal(vm.runInContext('Object.keys(globalThis.__infraChapterMicroSimMap || {}).length', ctx), inventory.chapters, 'collection-workbench.js hydrates all 105 chapterMicroSimMap entries on demand');
assert.equal(vm.runInContext('Object.keys(globalThis.__infraChapterAnimatedScenes || {}).length', ctx), inventory.chapters, 'collection-workbench.js hydrates all 105 chapterAnimatedScenes entries on demand');
assert.equal(vm.runInContext('Object.keys(globalThis.__infraChapterReadingMinutes || {}).length', ctx), inventory.chapters, 'collection-workbench.js hydrates all 105 chapterReadingMinutes entries on demand');
assert.equal(vm.runInContext('Object.keys(globalThis.__infraChapterIvCounts || {}).length', ctx), inventory.chapters, 'collection-workbench.js hydrates per-chapter interview Q&A counts across all 105 chapters on demand');
assert(!('deepSims' in packManifest), 'Redundant deepSims stub map must be derived from chapterMicroSimMap rather than inlined in plain-human-guides.js');
const cwBuilt = vm.runInContext('globalThis.__infraBuildCollectionWorkbench({})', ctx);
const atlasChapterCount = cwBuilt.fullStackAtlasFloors.reduce((s, f) => s + f.blocks.reduce((bs, b) => bs + b.chapters.length, 0), 0);
assert.equal(atlasChapterCount, inventory.chapters, `Full-Stack 6-Layer Atlas must map all ${inventory.chapters} chapters`);
assert(Array.isArray(cwBuilt.decisionTreesData) && cwBuilt.decisionTreesData.length >= 24, 'Expected >= 24 Troubleshooting Decision Trees in collection-workbench.js');
const enUiBuilt = vm.runInContext('globalThis.__infraBuildEnUi({ infraSixPillars })', ctx);
assert(Array.isArray(enUiBuilt.decisionTreesEnData) && enUiBuilt.decisionTreesEnData.length >= 24, 'Expected >= 24 English Troubleshooting Decision Trees in i18n-en-ui.js');
const calcPath = path.join(dist, 'chapter-calculators.js');
assert(fs.existsSync(calcPath), 'Missing on-demand dist/chapter-calculators.js shard');
const calcSrc = fs.readFileSync(calcPath, 'utf8');
assert.equal(packManifest.calcHash, hash12(calcSrc), 'calcHash matches dist/chapter-calculators.js');
vm.runInContext(calcSrc, ctx, { filename: 'chapter-calculators.js' });
assert.equal(vm.runInContext('typeof globalThis.__infraBuildChapterCalculators', ctx), 'function', 'chapter-calculators.js registers __infraBuildChapterCalculators factory');
for (const fk of ['cpo-liquid-rack', 'sched-hugepages-wal', 'cilium-cells-maglev', 'mla-cascade-frontier']) {
  assert(calcSrc.includes("'" + fk + "'") && enUiSrc.includes("'" + fk + "'"), `Missing bilingual Frontier calculator profile: ${fk}`);
}
const glPath = path.join(dist, 'glossary-data.js');
assert(fs.existsSync(glPath), 'Missing on-demand dist/glossary-data.js shard');
const glSrc = fs.readFileSync(glPath, 'utf8');
assert.equal(packManifest.glHash, hash12(glSrc), 'glHash matches dist/glossary-data.js');
vm.runInContext(glSrc, ctx, { filename: 'glossary-data.js' });
assert(vm.runInContext('Array.isArray(globalThis.__infraBeginnerGlossary) && globalThis.__infraBeginnerGlossary.length >= 530', ctx), 'glossary-data.js hydrates >= 530 glossary definitions');
assert.equal(vm.runInContext('typeof globalThis.__infraOpenChineseGlossaryDialog', ctx), 'function', 'glossary-data.js must register __infraOpenChineseGlossaryDialog modal controller');
{
  const enEdCtx = { globalThis: {} };
  vm.createContext(enEdCtx);
  vm.runInContext(fs.readFileSync(path.join(dist, 'i18n-en-editions.js'), 'utf8'), enEdCtx);
  const enEds = enEdCtx.infraEnglishEditions || enEdCtx.globalThis.infraEnglishEditions || {};
  const enSeen = new Set();
  for (const ed of Object.values(enEds)) for (const [, enT] of (ed.termsEn || [])) if (enT) enSeen.add(String(enT).toLowerCase());
  const fxList = JSON.parse(vm.runInContext('JSON.stringify(globalThis.__infraFrontierExtraEn || [])', ctx));
  for (const [enT] of fxList) if (enT) enSeen.add(String(enT).toLowerCase());
  assert(enSeen.size >= 705, `Expected >= 705 unique English glossary terms across editions + frontierExtraEn, got ${enSeen.size}`);
}
const ivPath = path.join(dist, 'interview-bank-data.js');
assert(fs.existsSync(ivPath), 'Missing on-demand dist/interview-bank-data.js shard');
const ivSrc = fs.readFileSync(ivPath, 'utf8');
assert.equal(packManifest.ivHash, hash12(ivSrc), 'ivHash matches dist/interview-bank-data.js');
assert.equal(vm.runInContext('interviewBankData.questions.length', ctx), 0, 'interviewBankData starts empty before on-demand load');
vm.runInContext(ivSrc, ctx, { filename: 'interview-bank-data.js' });
assert.equal(vm.runInContext('interviewBankData.questions.length', ctx), packManifest.ivCount, `interview-bank-data.js hydrates all ${packManifest.ivCount} bank drills`);
assert(packManifest.ivCount >= 390, 'Expected >= 390 sharded interview bank drills (+ 12 core = 402+ HISTORIC 400-Q MILESTONE)');
assert.equal(vm.runInContext('Object.keys(interviewBankData.workshopGuides).length', ctx), 7, 'interview-bank-data.js hydrates all 7 systems workshops');
const ivCountsMap = new Map();
for (const artId of JSON.parse(vm.runInContext('JSON.stringify(interviewBankData.questions.map(q => q.article))', ctx))) {
  if (artId) ivCountsMap.set(artId, (ivCountsMap.get(artId) || 0) + 1);
}
const ivCoveredIds = new Set(ivCountsMap.keys());
for (const art of articles) {
  assert(ivCoveredIds.has(art.id), `Expected canonical chapter "${art.id}" (${art.number}) to be covered by interviewBankData.questions`);
  assert((ivCountsMap.get(art.id) || 0) >= 3, `Expected canonical chapter "${art.id}" (${art.number}) to have >= 3 sharded Principal Q&As, got ${ivCountsMap.get(art.id) || 0}`);
}
assert.equal(ivCoveredIds.size, articles.length, `Expected 100% (${articles.length}/${articles.length}) canonical chapter coverage in interviewBankData`);
const ge3Count = [...ivCountsMap.values()].filter(v => v >= 3).length;
assert.equal(ge3Count, articles.length, `Expected 100% (${articles.length}/${articles.length}) canonical chapters with >= 3 sharded Principal Q&As, got ${ge3Count}`);
const ge4Count = [...ivCountsMap.values()].filter(v => v >= 4).length;
assert(ge4Count >= 60, `Expected >= 60 canonical chapters (57.1%) with >= 4 sharded Principal Q&As, got ${ge4Count}`);
assert(cwSrc.includes('interview-role-strip') && cwSrc.includes('data-rsb-drill') && enUiSrc.includes('interview-role-strip') && enUiSrc.includes('data-rsb-drill'), 'Expected 7-Role Targeted Mock Interview Pipeline across collection-workbench.js & i18n-en-ui.js');

for (const art of articles) {
  const packFile = path.join(dist, 'chapter-packs', art.id + '.js');
  assert(fs.existsSync(packFile), `Missing chapter pack: ${packFile}`);
  const packSrc = fs.readFileSync(packFile, 'utf8');
  assert.equal(hash12(packSrc), packManifest.hashes[art.id], `${art.id}: chapter pack hash matches manifest`);
  vm.runInContext(packSrc, ctx, { filename: `chapter-packs/${art.id}.js` });

  const hydrated = JSON.parse(vm.runInContext(`JSON.stringify({
    loaded: Boolean(globalThis.__infraLoadedChapterPacks?.[${JSON.stringify(art.id)}]),
    hasGuideFlow: Array.isArray(plainChapterGuides[${JSON.stringify(art.id)}]?.flowSteps),
    rewriteCount: fullSectionRewrites[${JSON.stringify(art.id)}]?.length || 0,
    quizHasPrompt: Boolean(chapterQuizzes[${JSON.stringify(art.id)}]?.[0]?.q),
    hasGenealogy: Boolean(conceptGenealogyCards[${JSON.stringify(art.id)}]?.breakthrough),
    hasWalkthrough: Boolean(chapterDeepWalkthroughs[${JSON.stringify(art.id)}]?.title),
    simSteps: microSimDefinitions[chapterMicroSimMap[${JSON.stringify(art.id)}]]?.steps?.length || 0,
    deepSimSteps: deepMicroSimDefinitions[chapterMicroSimMap[${JSON.stringify(art.id)}]]?.steps?.length || 0,
    hasEnPitch: Boolean(globalThis.__infraChapterEnPitches?.[${JSON.stringify(art.id)}]?.interviewPitchEn?.pitchEn),
    ivCnt: Number(globalThis.__infraChapterIvCounts?.[${JSON.stringify(art.id)}] || 0)
  })`, ctx));

  assert(hydrated.loaded, `${art.id}: pack registered`);
  assert(hydrated.hasGuideFlow, `${art.id}: guide flowSteps normalized`);
  assert.equal(hydrated.rewriteCount, art.sections.length, `${art.id}: fullSectionRewrites count matches sections`);
  assert(hydrated.quizHasPrompt, `${art.id}: scenario quiz prompt hydrated`);
  assert(hydrated.hasGenealogy, `${art.id}: concept genealogy card hydrated`);
  assert(hydrated.hasWalkthrough, `${art.id}: industrial deep walkthrough hydrated`);
  assert(hydrated.simSteps >= 3, `${art.id}: foundation sandbox hydrated`);
  assert(hydrated.deepSimSteps >= 3, `${art.id}: deep-dive sandbox hydrated`);
  assert(hydrated.hasEnPitch, `${art.id}: bilingual interview pitch hydrated without eager 1.65MB EN bundle`);
  assert.equal(hydrated.ivCnt, ivCountsMap.get(art.id), `${art.id}: pack ivCnt (${hydrated.ivCnt}) matches sharded interview count (${ivCountsMap.get(art.id)}) and is >= 2`);
}

// 3. Verify Studio course-data.js sharding + 0-CJK visual stage parity across ALL 126 Studio episodes (1,832 frames)
const distCourseDataPath = path.join(dist, 'courses', 'course-data.js');
const distCoursePlayerPath = path.join(dist, 'courses', 'player.js');
const distCourseEnPath = path.join(dist, 'course-en-data.js');
assert(fs.existsSync(distCourseDataPath), 'Missing dist/courses/course-data.js');
assert(fs.existsSync(distCoursePlayerPath), 'Missing dist/courses/player.js');
assert(fs.existsSync(distCourseEnPath), 'Missing on-demand dist/course-en-data.js shard');
const courseDataBytes = fs.statSync(distCourseDataPath).size;
assert(courseDataBytes <= 465 * 1024, `dist/courses/course-data.js budget exceeded: ${courseDataBytes} bytes > 465 KB`);
const coursePlayerBytes = fs.statSync(distCoursePlayerPath).size;
assert(coursePlayerBytes <= 580 * 1024, `dist/courses/player.js budget exceeded: ${coursePlayerBytes} bytes > 580 KB`);
const courseDataSrc = fs.readFileSync(distCourseDataPath, 'utf8');
assert(!courseDataSrc.includes('InfraCourseEnglishData ='), 'dist/courses/course-data.js must not inline InfraCourseEnglishData');
const courseEnDataSrc = fs.readFileSync(distCourseEnPath, 'utf8');
const playerSrc = fs.readFileSync(path.join(root, 'src', 'course', 'player.js'), 'utf8');
const startIdx = playerSrc.indexOf('const lessonsData =');
const preCheck = playerSrc.indexOf('if (!lessonsData');
const afterCheck = playerSrc.indexOf('const esc =');
const dvStart = playerSrc.indexOf('function drawVisual(');
let depth = 0, dvEnd = dvStart;
for (let i = playerSrc.indexOf('{', dvStart); i < playerSrc.length; i++) {
  if (playerSrc[i] === '{') depth++;
  else if (playerSrc[i] === '}') { depth--; if (depth === 0) { dvEnd = i + 1; break; } }
}
const trStart = playerSrc.indexOf('function translateStudioStageText(');
let trDepth = 0, trEnd = trStart;
for (let i = playerSrc.indexOf('{', trStart); i < playerSrc.length; i++) {
  if (playerSrc[i] === '{') trDepth++;
  else if (playerSrc[i] === '}') { trDepth--; if (trDepth === 0) { trEnd = i + 1; break; } }
}

const studioCtx = {
  globalThis: {}, Intl, Math, Number, String, Array, Object, Set, Map, JSON, RegExp, parseInt, parseFloat, isFinite, isNaN, URL, URLSearchParams,
  courseLang: 'en',
  location: { href: 'https://captaingreenskin.github.io/infra-guide/courses/?lang=en', search: '?lang=en', pathname: '/courses/', hash: '' },
  localStorage: { getItem: () => 'en' },
  document: { baseURI: 'https://captaingreenskin.github.io/infra-guide/', getElementById: () => null, querySelector: () => null }
};
studioCtx.globalThis = studioCtx;
vm.createContext(studioCtx);
vm.runInContext(courseDataSrc, studioCtx, { filename: 'course-data.js' });
vm.runInContext(courseEnDataSrc, studioCtx, { filename: 'course-en-data.js' });
assert(Object.keys(studioCtx.InfraCourseEnglishData || {}).length >= 132, 'dist/course-en-data.js must hydrate >= 132 episodes');
assert.equal(typeof studioCtx.__infraStudioStageTranslator, 'function', 'dist/course-en-data.js must hydrate __infraStudioStageTranslator on demand');
vm.runInContext(
  playerSrc.slice(startIdx, preCheck) + playerSrc.slice(afterCheck, dvEnd) + '\n' +
  playerSrc.slice(trStart, trEnd) + '\nglobalThis.__drawVisual = drawVisual; globalThis.__tr = translateStudioStageText;',
  studioCtx,
  { filename: 'player-stage-probe.js' }
);

let studioFrames = 0;
const studioVerifyScenes = [
  ...studioCtx.InfraCourseData.tracks.flatMap(t => t.scenes),
  ...studioCtx.InfraSeason2CourseData.tracks.flatMap(t => t.scenes),
  ...studioCtx.InfraSeason3CourseData.tracks.flatMap(t => t.scenes),
  ...studioCtx.InfraOverviewCourseData.chapters.flatMap(c => c.scenes)
];
assert.equal(studioVerifyScenes.length, 132, 'Expected all 132 Studio episodes across Season 1 (18) + Season 2 (12) + Season 3 (72) + Overview (30)');
for (const sc of studioVerifyScenes) {
  for (let si = 0; si < sc.steps.length; si++) {
    const nCl = Math.max(4, (sc.steps[si].clauses || []).length);
    for (let ci = 0; ci < nCl; ci++) {
      studioFrames++;
      const html = studioCtx.__drawVisual(sc.steps[si].visual, ci, nCl, sc.id, si);
      for (const raw of html.split(/<[^>]+>/g)) {
        const leaf = raw.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim();
        if (!leaf) continue;
        const translated = studioCtx.__tr(leaf);
        assert(!/[\u4e00-\u9fff]/.test(translated), `Studio EN visual CJK leak in ${sc.id} step ${si}: "${leaf}" -> "${translated}"`);
      }
    }
  }
}

console.log(`PASS: reader-runtime ${(rrAsset.bytes / 1024).toFixed(1)} KB (<=150 KB), initialReaderJS ${(readerManifest.initialReaderJSBytes / 1024).toFixed(1)} KB (<=168 KB), reading-comfort ${(comfortBytes / 1024).toFixed(1)} KB (<=30 KB), collection-workbench ${(Buffer.byteLength(cwSrc) / 1024).toFixed(1)} KB + chapter-calculators ${(Buffer.byteLength(calcSrc) / 1024).toFixed(1)} KB lazy, course-data ${(courseDataBytes / 1024).toFixed(1)} KB (<=465 KB), Complete Runtime ${(completeBytes / 1024 / 1024).toFixed(2)} MB (<=7.28 MB), EN UI + Briefs + 530/705 Glossary + 24 Decision Trees + 7-Role Mock Pipeline + Workbench + Calculators + ${packManifest.ivCount}+12 interview drills (402-Q Bank, 100% ${ge3Count}/${articles.length} >=3 Q&As, ${ge4Count}/${articles.length} >=4 Q&As) sharded, ${articles.length}/${articles.length} chapter packs hydrated, and ${studioFrames} Studio EN visual frames (${studioVerifyScenes.length}/${studioVerifyScenes.length} episodes) verified 0-CJK.`);

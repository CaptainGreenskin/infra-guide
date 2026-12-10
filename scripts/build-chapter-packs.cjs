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

    const rawGuide = source.plainChapterGuides[id] || null;
    let slimGuide = null;
    if (rawGuide) {
      slimGuide = Object.assign({}, rawGuide);
      delete slimGuide.walkthrough;
      delete slimGuide.sectionHints;
      if (Array.isArray(slimGuide.pain) && slimGuide.pain.length > 1) slimGuide.pain = [slimGuide.pain[0]];
    }
    const rawWalk = source.chapterDeepWalkthroughs[id] || null;
    const slimWalk = rawWalk ? Object.assign({}, rawWalk, rawWalk.svg ? { svg: String(rawWalk.svg).replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').trim() } : {}) : null;

    const pack = {
      guide: slimGuide,
      neighborSubs,
      neighborMins,
      sceneId: source.chapterAnimatedScenes?.[id] || null,
      ivCnt: ivCountsByChapter[id] || 0,
      secRewrites: source.fullSectionRewrites[id] || null,
      quizzes: source.chapterQuizzes[id] || null,
      genealogy: source.conceptGenealogyCards[id] || null,
      primer: source.chapterLecturePrimers[id] || null,
      walkthrough: slimWalk,
      simKey,
      sim: simKey ? (source.microSimDefinitions[simKey] || null) : null,
      deepSim: simKey ? (source.deepMicroSimDefinitions[simKey] || null) : null,
      diagrams,
      enPitch: ed ? {
        titleEn: ed.titleEn,
        dirTitleEn: ed.dirTitleEn,
        subtitleEn: ed.subtitleEn || '',
        summaryEn: ed.summaryEn || '',
        termsEn: ed.termsEn || [],
        interviewPitchEn: ed.interviewPitchEn || null
      } : null
    };

    const js = 'globalThis.__registerInfraChapterPack?.(' +
      JSON.stringify(id) + ',' + JSON.stringify(pack) + ');\n';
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

  const ivBankJS = '/* Generated on-demand interview bank; edit src/chapter-companion-source.json */\n' +
    'globalThis.__registerInfraInterviewBank&&globalThis.__registerInfraInterviewBank(' +
    JSON.stringify(source.interviewBankData) + ');\n';
  const ivOut = path.join(dist, 'interview-bank-data.js');
  if (!fs.existsSync(ivOut) || fs.readFileSync(ivOut, 'utf8') !== ivBankJS) {
    fs.writeFileSync(ivOut, ivBankJS);
  }
  const ivHash = hash12(ivBankJS);
  const ivCount = Array.isArray(source.interviewBankData?.questions) ? source.interviewBankData.questions.length : 0;

  const enUiFile = path.join(dist, 'i18n-en-ui.js');
  let enUiRaw = fs.readFileSync(enUiFile, 'utf8');
  const briefsBlock = '/*__INFRA_EN_BRIEFS_START__*/\nglobalThis.__infraEnChapterBriefs=' + JSON.stringify(enBriefs) + ';\n/*__INFRA_EN_BRIEFS_END__*/';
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
  const qzBlock = '/*__INFRA_QUIZ_SUMMARY_START__*/\n' +
    'globalThis.__infraQuizAnswerSummary=' + JSON.stringify(quizzesSummary) + ';\n' +
    'globalThis.__infraChapterSubtitles=' + JSON.stringify(guidesSummary) + ';\n' +
    'globalThis.__infraPlainModuleGuides=' + JSON.stringify(source.plainModuleGuides) + ';\n' +
    'globalThis.__infraGenealogySummary=' + JSON.stringify(genealogySummary) + ';\n' +
    'globalThis.__infraChapterMicroSimMap=' + JSON.stringify(source.chapterMicroSimMap || {}) + ';\n' +
    'globalThis.__infraChapterAnimatedScenes=' + JSON.stringify(source.chapterAnimatedScenes || {}) + ';\n' +
    'globalThis.__infraChapterReadingMinutes=' + JSON.stringify(source.chapterReadingMinutes || {}) + ';\n' +
    'globalThis.__infraChapterIvCounts=' + JSON.stringify(ivCountsByChapter) + ';\n' +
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
  const calcRaw = fs.readFileSync(path.join(dist, 'chapter-calculators.js'), 'utf8');
  const calcHash = hash12(calcRaw);
  const enBriefCount = Object.keys(enBriefs).length;
  const manifest = { hashes: packHashes, enHash, enUiHash, glHash, cwHash, calcHash, ivHash, ivCount, enBriefCount };
  const slimGuidesJS = [
    '/* Generated slim index from src/chapter-companion-source.json; full per-chapter payloads load on demand from chapter-packs/<id>.js */',
    'const plainChapterGuides={};',
    'const plainModuleGuides={};',
    'const fullSectionRewrites={};',
    'const chapterQuizzes={};',
    'const interviewBankData={questions:[],workshopGuides:{},totalBankCount:' + ivCount + '};',
    'const plainDiagramGuides={};',
    'const conceptGenealogyCards={};',
    'const infraChapterPackManifest=' + JSON.stringify(manifest) + ';'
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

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
  const skip = new Set(['plain-human-guides.js', 'i18n-en-editions.js', 'i18n-en-ui.js', 'reading-comfort.js', 'site-search.js', 'app.js', 'static-reading-version.js']);
  const ctx = { URLSearchParams, location: { search: '' }, articleURL: id => '/article/' + id + '/' };
  vm.createContext(ctx);
  for (const file of scripts) {
    if (skip.has(file)) continue;
    const fp = path.join(dist, file);
    if (fs.existsSync(fp)) vm.runInContext(fs.readFileSync(fp, 'utf8'), ctx, { filename: file });
  }
  return JSON.parse(vm.runInContext('JSON.stringify({ articles, conceptPaths: typeof chapterConceptPaths === "object" ? chapterConceptPaths : {} })', ctx));
}

function buildChapterPacks(root = path.resolve(__dirname, '..')) {
  const dist = path.join(root, 'dist');
  const srcPath = path.join(root, 'src', 'chapter-companion-source.json');
  const source = JSON.parse(fs.readFileSync(srcPath, 'utf8'));
  const { enMap, enHash } = loadEnEditions(dist);
  const { articles, conceptPaths } = loadCanonicalArticles(root, dist);

  const packDir = path.join(dist, 'chapter-packs');
  fs.mkdirSync(packDir, { recursive: true });

  const expectedFiles = new Set();
  const packHashes = {};
  const enBriefs = {};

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

    const pack = {
      guide: source.plainChapterGuides[id] || null,
      secRewrites: source.fullSectionRewrites[id] || null,
      quizzes: source.chapterQuizzes[id] || null,
      genealogy: source.conceptGenealogyCards[id] || null,
      primer: source.chapterLecturePrimers[id] || null,
      walkthrough: source.chapterDeepWalkthroughs[id] || null,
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

    const js = '/* Generated per-chapter companion pack; edit src/chapter-companion-source.json */\n' +
      'globalThis.__registerInfraChapterPack&&globalThis.__registerInfraChapterPack(' +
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

  const enUiRaw = fs.readFileSync(path.join(dist, 'i18n-en-ui.js'), 'utf8');
  const enUiHash = hash12(enUiRaw);
  const manifest = { hashes: packHashes, enHash, enUiHash, ivHash, ivCount, briefs: enBriefs, deepSims: deepSimSummary };
  const slimGuidesJS = [
    '/* Generated slim index from src/chapter-companion-source.json; full per-chapter payloads load on demand from chapter-packs/<id>.js */',
    'const plainChapterGuides=' + JSON.stringify(guidesSummary) + ';',
    'const plainModuleGuides=' + JSON.stringify(source.plainModuleGuides) + ';',
    'const fullSectionRewrites={};',
    'const chapterQuizzes=' + JSON.stringify(quizzesSummary) + ';',
    'const interviewBankData={questions:[],workshopGuides:{},totalBankCount:' + ivCount + '};',
    'const plainDiagramGuides={};',
    'const conceptGenealogyCards=' + JSON.stringify(genealogySummary) + ';',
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

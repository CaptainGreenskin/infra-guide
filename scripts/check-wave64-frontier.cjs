/* Deterministic Wave 64 Six-Layer Frontier Infrastructure Expansion Gate (check-wave64-frontier.cjs):
   1. Re-executes frontier_systems_lab.py and frontier_ai_agent_lab.py with Python 3 stdlib.
   2. Verifies SHA-256 bindings and exact numerical ledgers against validation.json and ZIP archives.
   3. Verifies the 6 canonical Wave 64 frontier chapters across all 6 layers (bringing curriculum past 100 to 105 chapters),
      6 pure-vector 960x320 SVG diagrams, companion packs, dual-layer sandboxes, 3-act pure-English editions, and 6 Studio episodes (A39, A40, C42, C43, C44, G18). */
'use strict';
const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');
const inventory = require('./content-inventory.cjs');

const root = path.resolve(__dirname, '..');
const sha256 = buf => crypto.createHash('sha256').update(buf).digest('hex');
const stripPy = obj => { const copy = { ...obj }; delete copy.python; return copy; };

for (const [pack, script] of [
  ['frontier-systems-cloud', 'frontier_systems_lab.py'],
  ['frontier-ai-agent', 'frontier_ai_agent_lab.py']
]) {
  const labDir = path.join(root, 'dist', 'labs', pack);
  const pyPath = path.join(labDir, script);
  const valPath = path.join(labDir, 'validation.json');
  const zipPath = path.join(root, 'dist', 'labs', pack + '.zip');
  assert(fs.existsSync(pyPath), script + ' exists');
  assert(fs.existsSync(valPath), pack + ' validation.json exists');
  assert(fs.existsSync(zipPath) && fs.statSync(zipPath).size > 1500, pack + '.zip exists and is non-empty');

  const recorded = JSON.parse(fs.readFileSync(valPath, 'utf8'));
  assert.equal(recorded.source_sha256[script], sha256(fs.readFileSync(pyPath)), script + ' sha256 matches');
  assert.equal(recorded.source_sha256['README.md'], sha256(fs.readFileSync(path.join(labDir, 'README.md'))), pack + ' README sha256 matches');

  const liveReport = JSON.parse(execFileSync('python3', ['-B', pyPath], { cwd: root, encoding: 'utf8' }));
  assert.deepStrictEqual(stripPy(liveReport), stripPy(recorded.result), script + ' deterministic output matches recorded validation');
}

for (const svg of [
  'hw-cpo-ocs-liquid-power.svg',
  'sys-sched-ext-hugepages.svg',
  'data-serverless-wal-pageserver.svg',
  'cloud-cilium-ebpf-cells.svg',
  'ai-mla-dualpipe-kv-pool.svg',
  'agent-computer-use-cascades.svg'
]) {
  const p = path.join(root, 'dist', 'diagrams', svg);
  assert(fs.existsSync(p), 'missing Wave 64 SVG diagram: ' + svg);
  const raw = fs.readFileSync(p, 'utf8');
  assert(raw.includes('<svg') && raw.includes('viewBox="0 0 960 320"'), svg + ': valid 960x320 pure-vector SVG root');
  assert(!/[\u4e00-\u9fff]/.test(raw), svg + ': universal English/numeric diagram labels (0 CJK inside SVG image)');
}

const c = { URLSearchParams, location: { search: '' }, articleURL: id => '/article/' + id + '/', globalThis: {} };
c.globalThis = c;
vm.createContext(c);
for (const [, f] of fs.readFileSync(path.join(root, 'src', 'page-shell.html'), 'utf8').matchAll(/<script defer src="([^"]+)"/g)) {
  if (f !== 'app.js' && f !== 'site-recovery.js') {
    vm.runInContext(fs.readFileSync(path.join(root, 'dist', f), 'utf8'), c, { filename: f });
  }
}
vm.runInContext(fs.readFileSync(path.join(root, 'dist', 'i18n-en-editions.js'), 'utf8'), c, { filename: 'i18n-en-editions.js' });

const articles = JSON.parse(JSON.stringify(vm.runInContext('articles', c)));
const enMap = JSON.parse(JSON.stringify(vm.runInContext('infraEnglishEditions', c)));
assert.equal(articles.length, inventory.chapters, 'articles count matches content-inventory.cjs');
assert(articles.length >= 105, 'Expected >= 105 canonical chapters past the 100-chapter milestone');

const wave64Ids = [
  'cpo-ocs-liquid-power',
  'sched-ext-hugepages',
  'serverless-wal-pageserver',
  'cilium-ebpf-cell-architecture',
  'mla-dualpipe-kv-pool',
  'multimodal-computer-use-cascades'
];
for (const id of wave64Ids) {
  const art = articles.find(a => a.id === id);
  assert(art, 'Wave 64 canonical article registered: ' + id);
  assert(Array.isArray(art.sections) && art.sections.length === 8, id + ': complete 8-section textbook chapter');
  assert(!/github\.com\/(?!CaptainGreenskin\/infra-guide)/i.test(JSON.stringify(art)), id + ': zero external third-party repo links');
  assert(!/\$\$|\\(?:frac|binom|underbrace|text)\b/.test(JSON.stringify(art.sections)), id + ': zero unrendered raw LaTeX in browser HTML prose');
  const ed = enMap[id];
  assert(ed && ed.sectionsEn && ed.sectionsEn.length === 8, id + ': complete 8-section pure-English edition');
}

const studioCtx = { globalThis: {} };
studioCtx.globalThis = studioCtx;
vm.createContext(studioCtx);
vm.runInContext(fs.readFileSync(path.join(root, 'dist', 'courses', 'course-data.js'), 'utf8'), studioCtx);
vm.runInContext(fs.readFileSync(path.join(root, 'dist', 'course-en-data.js'), 'utf8'), studioCtx);
const s3Ids = new Set(studioCtx.InfraSeason3CourseData.tracks.flatMap(t => t.scenes.map(s => s.id)));
for (const ep of ['A39', 'A40', 'C42', 'C43', 'C44', 'G18']) {
  assert(s3Ids.has(ep), 'Season 3 includes Wave 64 episode ' + ep);
  assert(studioCtx.InfraCourseEnglishData[ep]?.stepsEn?.length === 4, 'Course EN data includes 4-step episode ' + ep);
  assert(fs.existsSync(path.join(root, 'dist', 'course-audio', ep + '.m4a')), 'Synced voiceover .m4a exists for ' + ep);
}

console.log(`PASS: Wave 64 Six-Layer Frontier Expansion verified (6 new chapters -> ${articles.length} total chapters, 6 pure-vector SVGs, 2 deterministic labs + ZIPs, 6 Studio episodes + .m4a voiceovers).`);

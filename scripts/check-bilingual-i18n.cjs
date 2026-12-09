/* Bilingual Parity & Full-Section English Prose Gate (check-bilingual-i18n.cjs):
   Verifies that every canonical chapter in `articles` (all 99 chapters across 6 pillars / 838 sections) has:
   - Complete English Systems Blueprint (`titleEn`, `dirTitleEn`, `summaryEn`, `keyMetricsEn`, `termsEn`, `interviewPitchEn`)
   - Section-count-aligned English headings (`sectionTitlesEn`), takeaways (`sectionTakeawaysEn`), and full 3-act prose (`sectionsEn`)
   - English analogy (`analogyEn`) and end-to-end flow strip (`flowStepsEn`)
   - Zero private vendor codenames (`Kairo`) and zero untranslated CJK characters inside `sectionsEn`. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const c = { URLSearchParams, location: { search: '' }, articleURL: id => '/article/' + id + '/', globalThis: {} };
c.globalThis = c;
vm.createContext(c);
for (const [, f] of fs.readFileSync(path.join(root, 'src', 'page-shell.html'), 'utf8').matchAll(/<script defer src="([^"]+)"/g)) {
  if (f !== 'app.js') vm.runInContext(fs.readFileSync(path.join(root, 'dist', f), 'utf8'), c, { filename: f });
}
if (!c.infraEnglishEditions) {
  vm.runInContext(fs.readFileSync(path.join(root, 'dist', 'i18n-en-editions.js'), 'utf8'), c, { filename: 'i18n-en-editions.js' });
}

const articles = JSON.parse(JSON.stringify(vm.runInContext('articles', c)));
const enMap = JSON.parse(JSON.stringify(vm.runInContext('typeof infraEnglishEditions !== "undefined" ? infraEnglishEditions : globalThis.infraEnglishEditions', c)));

const inventory = require('./content-inventory.cjs');
assert.equal(articles.length, inventory.chapters, 'Expected canonical chapters matching content-inventory.cjs');
assert(enMap && typeof enMap === 'object', 'infraEnglishEditions must be loaded');

let totalSecs = 0;
let totalParas = 0;
for (const art of articles) {
  const ed = enMap[art.id];
  assert(ed, art.id + ': missing English edition in infraEnglishEditions');
  assert(typeof ed.titleEn === 'string' && ed.titleEn.length >= 12, art.id + ': valid titleEn required');
  assert(typeof ed.dirTitleEn === 'string' && ed.dirTitleEn.length >= 6, art.id + ': valid dirTitleEn required');
  assert(typeof ed.summaryEn === 'string' && ed.summaryEn.length >= 80, art.id + ': substantive summaryEn required');
  assert(Array.isArray(ed.keyMetricsEn) && ed.keyMetricsEn.length >= 3, art.id + ': >=3 keyMetricsEn rows required');
  assert(Array.isArray(ed.analogyEn) && ed.analogyEn.length >= 2, art.id + ': analogyEn [title, body] required');
  assert(Array.isArray(ed.flowStepsEn) && ed.flowStepsEn.length >= 3, art.id + ': >=3 flowStepsEn stages required');
  assert(Array.isArray(ed.sectionTitlesEn) && ed.sectionTitlesEn.length === art.sections.length,
    art.id + ': sectionTitlesEn count (' + ed.sectionTitlesEn?.length + ') must match sections (' + art.sections.length + ')');
  assert(Array.isArray(ed.sectionTakeawaysEn) && ed.sectionTakeawaysEn.length === art.sections.length,
    art.id + ': sectionTakeawaysEn count (' + ed.sectionTakeawaysEn?.length + ') must match sections (' + art.sections.length + ')');
  assert(Array.isArray(ed.sectionsEn) && ed.sectionsEn.length === art.sections.length,
    art.id + ': sectionsEn count (' + ed.sectionsEn?.length + ') must match sections (' + art.sections.length + ')');
  for (let i = 0; i < ed.sectionsEn.length; i++) {
    const s = ed.sectionsEn[i];
    assert(s && typeof s.gistEn === 'string' && s.gistEn.length >= 35, art.id + ' sec ' + i + ': substantive gistEn required');
    assert(Array.isArray(s.parasEn) && s.parasEn.length >= 3, art.id + ' sec ' + i + ': >=3 parasEn required');
    assert(!/[\u4e00-\u9fff]/.test(JSON.stringify(s)), art.id + ' sec ' + i + ': sectionsEn must be pure English (no CJK)');
    totalSecs++;
    totalParas += s.parasEn.length;
  }
  assert(Array.isArray(ed.termsEn) && ed.termsEn.length >= 4, art.id + ': >=4 bilingual termsEn required');
  assert(ed.interviewPitchEn && typeof ed.interviewPitchEn.pitchEn === 'string' && ed.interviewPitchEn.pitchEn.length >= 120,
    art.id + ': substantive interviewPitchEn.pitchEn required');
  assert(!/\bkairo\b/i.test(JSON.stringify(ed)), art.id + ': English edition must remain vendor-neutral (no Kairo codename)');
}

console.log(`PASS: Full bilingual parity verified across all ${articles.length} chapters (${totalSecs} English sections, ${totalParas} 3-act English paragraphs, bilingual terms & System Design interview pitches).`);

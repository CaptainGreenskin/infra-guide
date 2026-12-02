/* Bilingual Parity & Interview Pitch Gate (check-bilingual-i18n.cjs):
   Verifies that every canonical chapter in `articles` (all 99 chapters across 6 pillars) has a complete,
   section-count-aligned English Systems Edition (`infraEnglishEditions[id]`), bilingual terminology pairs,
   and a Principal-Engineer System Design interview pitch with zero vendor codename leaks. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const c = { URLSearchParams, location: { search: '' }, articleURL: id => '/article/' + id + '/' };
vm.createContext(c);
for (const [, f] of fs.readFileSync(path.join(root, 'src', 'page-shell.html'), 'utf8').matchAll(/<script defer src="([^"]+)"/g)) {
  if (f !== 'app.js') vm.runInContext(fs.readFileSync(path.join(root, 'dist', f), 'utf8'), c, { filename: f });
}

const articles = JSON.parse(JSON.stringify(vm.runInContext('articles', c)));
const enMap = JSON.parse(JSON.stringify(vm.runInContext('infraEnglishEditions', c)));

assert.equal(articles.length, 99, 'Expected 99 canonical chapters');
assert(enMap && typeof enMap === 'object', 'infraEnglishEditions must be loaded');

for (const art of articles) {
  const ed = enMap[art.id];
  assert(ed, art.id + ': missing English edition in infraEnglishEditions');
  assert(typeof ed.titleEn === 'string' && ed.titleEn.length >= 12, art.id + ': valid titleEn required');
  assert(typeof ed.dirTitleEn === 'string' && ed.dirTitleEn.length >= 6, art.id + ': valid dirTitleEn required');
  assert(typeof ed.summaryEn === 'string' && ed.summaryEn.length >= 80, art.id + ': substantive summaryEn required');
  assert(Array.isArray(ed.keyMetricsEn) && ed.keyMetricsEn.length >= 3, art.id + ': >=3 keyMetricsEn rows required');
  assert(Array.isArray(ed.sectionTitlesEn) && ed.sectionTitlesEn.length === art.sections.length,
    art.id + ': sectionTitlesEn count (' + ed.sectionTitlesEn?.length + ') must match sections (' + art.sections.length + ')');
  assert(Array.isArray(ed.sectionTakeawaysEn) && ed.sectionTakeawaysEn.length === art.sections.length,
    art.id + ': sectionTakeawaysEn count (' + ed.sectionTakeawaysEn?.length + ') must match sections (' + art.sections.length + ')');
  assert(Array.isArray(ed.termsEn) && ed.termsEn.length >= 4, art.id + ': >=4 bilingual termsEn required');
  assert(ed.interviewPitchEn && typeof ed.interviewPitchEn.pitchEn === 'string' && ed.interviewPitchEn.pitchEn.length >= 120,
    art.id + ': substantive interviewPitchEn.pitchEn required');
  assert(!/\bkairo\b/i.test(JSON.stringify(ed)), art.id + ': English edition must remain vendor-neutral (no Kairo codename)');
}

console.log('PASS: Bilingual parity verified across all ' + articles.length + ' chapters (English Systems Blueprints, section-aligned takeaways, bilingual terms & System Design interview pitches).');

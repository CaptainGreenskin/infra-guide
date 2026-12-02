#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const crypto = require('crypto');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
process.chdir(root);
const sha = buf => crypto.createHash('sha256').update(buf).digest('hex');

const rawName = process.argv[2] || '';
const scopeText = process.argv[3] || 'Plain-Chinese big-picture architecture maps and section readability enhancement.';
const stageName = rawName.replace(/^docs\//, '');
if (!/^COHERENCE_[A-Z0-9_-]+\.json$/.test(stageName)) {
  console.error('Usage: node scripts/seal-coherence-stage.cjs COHERENCE_<TOPIC>_<YYYY-MM-DD>.json "<scope>"');
  process.exit(1);
}

const stagePath = path.join(root, 'docs', stageName);
const regPath = path.join(root, 'docs', 'COHERENCE_LATER_STAGES.json');

const regList = JSON.parse(fs.readFileSync(regPath, 'utf8')).filter(x => x !== stageName);
fs.writeFileSync(regPath, JSON.stringify(regList, null, 2) + '\n');

delete require.cache[require.resolve(path.join(root, 'scripts/coherence-review-records.cjs'))];
delete require.cache[require.resolve(path.join(root, 'scripts/content-inventory.cjs'))];
const { record } = require(path.join(root, 'scripts/coherence-review-records.cjs'));
const inventory = require(path.join(root, 'scripts/content-inventory.cjs'));
const headCommit = cp.execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const prevStage = 'docs/' + regList[regList.length - 1];

const statusOut = cp.execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' });
const changed = [];
for (const line of statusOut.split('\n')) {
  if (!line.trim()) continue;
  const fp = line.slice(3).trim();
  if (fp.startsWith('docs/COHERENCE_')) continue;
  if (fp.startsWith('dist/reader-assets/') || /^dist\/runtime-0\d\./.test(fp) || fp.startsWith('dist/course-audio/')) continue;
  if (!fs.existsSync(fp) || fs.statSync(fp).isDirectory()) continue;
  changed.push(fp);
}
changed.sort();

const source_revisions = {};
for (const fp of changed) {
  let prev = record.source_sha256[fp];
  if (prev === undefined) {
    try {
      prev = sha(cp.execFileSync('git', ['show', headCommit + ':' + fp], { stdio: ['ignore', 'pipe', 'ignore'] }));
    } catch {
      prev = null;
    }
  }
  const cur = sha(fs.readFileSync(fp));
  if (cur === prev) continue;
  source_revisions[fp] = {
    previous_sha256: prev,
    reviewed_sha256: cur,
    scope: scopeText,
  };
}

// Compute live relationship_snapshot so chapter expansions / connection updates stay 100% synced
const ctx = { URLSearchParams, location: { search: '' }, articleURL: id => '/article/' + id + '/' };
vm.createContext(ctx);
for (const [, f] of fs.readFileSync(path.join(root, 'src/page-shell.html'), 'utf8').matchAll(/<script defer src="([^"]+)"/g)) {
  if (f !== 'app.js') vm.runInContext(fs.readFileSync(path.join(root, 'dist', f), 'utf8'), ctx, { filename: f });
}
const liveRel = JSON.parse(JSON.stringify(vm.runInContext(`({
  articles,
  needs: chapterDependencies,
  optional: chapterOptionalConnections,
  models: learningTrackModels,
  stages: courseReadingStages,
  points: cloudKnowledgeDomains.flatMap(d => d.points.map(p => ({ id: p[0], module: d.module, articles: p[4] })))
    .concat(infraKnowledgeDomains.flatMap(d => d.points.map(p => ({ id: p.id, module: d.module, articles: p.articles }))))
})`, ctx)));

const prevArticles = require(path.join(root, 'scripts/content-at-commit.cjs'))(headCommit);
const new_chapters = liveRel.articles.filter(a => !prevArticles.some(x => x.id === a.id)).map(a => a.id);
const changed_bodies = [];
const changed_titles = {};
for (const a of liveRel.articles) {
  const old = prevArticles.find(x => x.id === a.id);
  if (!old) continue;
  if (a.title !== old.title) changed_titles[a.id] = [old.title, a.title];
  if (JSON.stringify(a.sections) !== JSON.stringify(old.sections)) changed_bodies.push(a.id);
}

const relationship_snapshot = {
  chapter_relations: liveRel.articles.map(a => ({
    id: a.id,
    prereq: a.prereq,
    required: liveRel.needs[a.id] || [],
    optional: liveRel.optional[a.id] || [],
  })),
  knowledge_targets: liveRel.points,
  system_models: liveRel.models,
  route_stages: liveRel.stages,
};

const today = new Date().toISOString().slice(0, 10);
const review_scope = {
  chapters: inventory.chapters,
  reader_mastery_claims_added: 0,
  ...(new_chapters.length || changed_bodies.length || Object.keys(changed_titles).length ? {
    body_baseline_commit: headCommit,
    changed_bodies,
    changed_titles,
    new_chapters,
    added_code_blocks: {},
    revised_code_blocks: {},
  } : {}),
};

const stageObj = {
  reviewed_on: today,
  base_source_commit: headCommit,
  reader_trials: 0,
  status: 'reviewed',
  preserved_previous_records: {
    [prevStage]: sha(fs.readFileSync(prevStage)),
  },
  source_revisions,
  relationship_snapshot,
  review_scope,
};

fs.writeFileSync(stagePath, JSON.stringify(stageObj, null, 2) + '\n');
regList.push(stageName);
fs.writeFileSync(regPath, JSON.stringify(regList, null, 2) + '\n');
console.log('Sealed', stageName, 'with', Object.keys(source_revisions).length, 'revised files and', inventory.chapters, 'chapters.');

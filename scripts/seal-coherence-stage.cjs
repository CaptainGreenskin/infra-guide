#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const crypto = require('crypto');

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
const { record } = require(path.join(root, 'scripts/coherence-review-records.cjs'));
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

const today = new Date().toISOString().slice(0, 10);
const stageObj = {
  reviewed_on: today,
  base_source_commit: headCommit,
  reader_trials: 0,
  status: 'reviewed',
  preserved_previous_records: {
    [prevStage]: sha(fs.readFileSync(prevStage)),
  },
  source_revisions,
  review_scope: {
    chapters: 82,
    reader_mastery_claims_added: 0,
  },
};

fs.writeFileSync(stagePath, JSON.stringify(stageObj, null, 2) + '\n');
regList.push(stageName);
fs.writeFileSync(regPath, JSON.stringify(regList, null, 2) + '\n');
console.log('Sealed', stageName, 'with', Object.keys(source_revisions).length, 'revised files.');

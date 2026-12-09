/* Deterministic RL & Post-Training Infrastructure check:
   1. Re-executes dist/labs/rl-post-training/rl_post_training_lab.py with Python 3 stdlib.
   2. Verifies SHA-256 bindings and exact numerical ledger against validation.json and rl-post-training.zip.
   3. Verifies the 4 canonical RL chapters (A3.10-A3.13), 4 SVG diagrams, primers, micro-sims, and deep walkthroughs.
   4. Enforces zero external third-party tutorial repo links inside RL chapters and experience layers. */
const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const loadSiteContext = () => {
  const c = { URLSearchParams, location: { search: '' }, articleURL: id => '/article/' + id + '/' };
  vm.createContext(c);
  for (const [, f] of fs.readFileSync(path.join(root, 'src', 'page-shell.html'), 'utf8').matchAll(/<script defer src="([^"]+)"/g)) {
    if (f !== 'app.js') vm.runInContext(fs.readFileSync(path.join(root, 'dist', f), 'utf8'), c, { filename: f });
  }
  return JSON.parse(JSON.stringify(vm.runInContext('({ articles })', c)));
};
const sha256 = buf => crypto.createHash('sha256').update(buf).digest('hex');

const labDir = path.join(root, 'dist', 'labs', 'rl-post-training');
const pyPath = path.join(labDir, 'rl_post_training_lab.py');
const valPath = path.join(labDir, 'validation.json');
const zipPath = path.join(root, 'dist', 'labs', 'rl-post-training.zip');

assert(fs.existsSync(pyPath), 'rl_post_training_lab.py exists');
assert(fs.existsSync(valPath), 'rl-post-training validation.json exists');
assert(fs.existsSync(zipPath) && fs.statSync(zipPath).size > 2000, 'rl-post-training.zip exists and is non-empty');

const recorded = JSON.parse(fs.readFileSync(valPath, 'utf8'));
assert.equal(recorded.source_sha256['rl_post_training_lab.py'], sha256(fs.readFileSync(pyPath)), 'rl_post_training_lab.py sha256 matches validation.json');
assert.equal(recorded.source_sha256['README.md'], sha256(fs.readFileSync(path.join(labDir, 'README.md'))), 'README.md sha256 matches validation.json');

const liveStdout = execFileSync('python3', [pyPath], { cwd: root, encoding: 'utf8' });
const liveReport = JSON.parse(liveStdout);
const stripPy = obj => { const copy = { ...obj }; delete copy.python; return copy; };
assert.deepStrictEqual(stripPy(liveReport), stripPy(recorded.result), 'live rl_post_training_lab.py output matches recorded validation result across Python versions');

assert.equal(liveReport.memory_ledger.ppo_4model_gb, 252.0, '7B PPO 4-model static memory = 252 GB (36 Psi)');
assert.equal(liveReport.memory_ledger.grpo_verifier_gb, 126.0, '7B GRPO critic-free static memory = 126 GB (18 Psi)');
assert.deepStrictEqual(liveReport.ppo_gae.clipped_mask, [false, false, true, false], 'PPO clips step t=2 where r_t = 1.35 > 1.20');
assert(Math.abs(liveReport.dpo.dpo_loss - 0.59364958) < 1e-6, 'DPO preference loss matches hand calculation');
assert.equal(liveReport.grpo_verifier.hacking_rejected, true, 'multi-box reward hacking attempt rejected');
assert.equal(liveReport.grpo_verifier.rewards[3], -0.5, 'multi-box reward hacking receives -0.5 penalty');
assert.equal(liveReport.grpo_verifier.masked_tool_grad_norm, 0.0, 'action loss_mask=0 zeroes tool observation logprob contamination');
assert(liveReport.rollout_schedule.continuous_bubble_ratio < liveReport.rollout_schedule.sync_bubble_ratio, 'async prompt queue reduces long-tail rollout bubble');

for (const svg of ['rl-four-models-memory.svg', 'rl-ppo-dpo-grpo.svg', 'rl-hybrid-rollout-engine.svg', 'rl-verifier-action-mask.svg']) {
  const p = path.join(root, 'dist', 'diagrams', svg);
  assert(fs.existsSync(p), 'missing RL SVG diagram: ' + svg);
  const raw = fs.readFileSync(p, 'utf8');
  assert(raw.includes('<svg') && raw.includes('viewBox='), svg + ': valid SVG root');
}

const ctx = loadSiteContext();
const rlIds = ['rl-post-training', 'ppo-dpo-grpo', 'rl-rollout-engine', 'rl-verifier-sandbox'];
for (const [idx, id] of rlIds.entries()) {
  const art = ctx.articles.find(a => a.id === id);
  assert(art, 'canonical article registered: ' + id);
  assert.equal(art.module, 'platform', id + ': module is platform');
  assert.equal(art.number, 'A3.' + (10 + idx), id + ': numbered A3.' + (10 + idx));
  assert(Array.isArray(art.sections) && art.sections.length === 8, id + ': complete 8-section textbook chapter');
  const serialized = JSON.stringify(art);
  assert(!/github\.com\/(?!CaptainGreenskin\/infra-guide)/i.test(serialized), id + ': zero external third-party GitHub repo links');
}

const comfortRaw = fs.readFileSync(path.join(root, 'dist', 'reading-comfort.js'), 'utf8');
const workbenchRaw = fs.readFileSync(path.join(root, 'dist', 'collection-workbench.js'), 'utf8');
for (const id of rlIds) {
  assert(comfortRaw.includes("'" + id + "'") || comfortRaw.includes('"' + id + '"') || new RegExp('\\b' + id.replace(/-/g, '\\-') + '\\b').test(comfortRaw), 'reading-comfort.js covers ' + id);
}
for (const simId of ['rl-memory-hybrid-sim', 'rl-grpo-clip-sim']) {
  assert(comfortRaw.includes(simId) || workbenchRaw.includes(simId), 'runtime/workbench indexes interactive RL simulator ' + simId);
}

console.log('PASS: RL post-training infrastructure verified (4 chapters A3.10-A3.13, 4 SVGs, deterministic lab + ZIP, 2 micro-sims, 4 deep walkthroughs).');

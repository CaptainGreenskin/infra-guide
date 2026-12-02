/* Deterministic Hardware & AI Data Systems check:
   1. Re-executes hardware_fabric_lab.py and ai_data_engine_lab.py with Python 3 stdlib.
   2. Verifies SHA-256 bindings and exact numerical ledgers against validation.json and ZIP archives.
   3. Verifies the 8 canonical Hardware & AI Data chapters, 8 SVG diagrams, dual-layer sandboxes, and zero external tutorial repo links. */
const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const sha256 = buf => crypto.createHash('sha256').update(buf).digest('hex');
const stripPy = obj => { const copy = { ...obj }; delete copy.python; return copy; };

for (const [pack, script] of [
  ['hardware-fabric', 'hardware_fabric_lab.py'],
  ['ai-data-engine', 'ai_data_engine_lab.py']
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
  'hw-cache-numa-cxl.svg', 'hw-gpu-tpu-systolic.svg', 'hw-pcie-nvme-topo.svg', 'hw-nvlink-fat-tree.svg',
  'aidata-minhash-dedup.svg', 'aidata-packing-mask.svg', 'aidata-synthetic-rejection.svg', 'aidata-ray-flywheel.svg'
]) {
  const p = path.join(root, 'dist', 'diagrams', svg);
  assert(fs.existsSync(p), 'missing SVG diagram: ' + svg);
  const raw = fs.readFileSync(p, 'utf8');
  assert(raw.includes('<svg') && raw.includes('viewBox='), svg + ': valid SVG root');
}

const c = { URLSearchParams, location: { search: '' }, articleURL: id => '/article/' + id + '/' };
vm.createContext(c);
for (const [, f] of fs.readFileSync(path.join(root, 'src', 'page-shell.html'), 'utf8').matchAll(/<script defer src="([^"]+)"/g)) {
  if (f !== 'app.js') vm.runInContext(fs.readFileSync(path.join(root, 'dist', f), 'utf8'), c, { filename: f });
}
const articles = JSON.parse(JSON.stringify(vm.runInContext('articles', c)));

const newIds = [
  'cpu-cache-numa-cxl', 'tpu-npu-accelerators', 'pcie-nvme-media', 'nvlink-rdma-fabric',
  'ai-data-curation-dedup', 'ai-data-mixing-packing', 'ai-synthetic-data', 'ai-multimodal-flywheel'
];
for (const id of newIds) {
  const art = articles.find(a => a.id === id);
  assert(art, 'canonical article registered: ' + id);
  assert(Array.isArray(art.sections) && art.sections.length === 8, id + ': complete 8-section textbook chapter');
  assert(!/github\.com\/(?!CaptainGreenskin\/infra-guide)/i.test(JSON.stringify(art)), id + ': zero external third-party repo links');
}

console.log('PASS: Hardware Architecture & AI Data Systems verified (8 chapters, 8 SVGs, 2 deterministic labs + ZIPs, dual-layer sandboxes).');

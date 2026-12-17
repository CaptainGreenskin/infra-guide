/* The animated course has its own source, assets and generated namespace. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'src', 'course');
const assets = ['course.css', 'course-data.js', 'player.js'];
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

function loadCourseData() {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(source, 'course-data.js'), 'utf8'), context, {
    filename: 'course-data.js', timeout: 1000
  });
  const data = JSON.parse(JSON.stringify(context.InfraCourseData));
  assert(data && Array.isArray(data.tracks), 'course-data.js must expose InfraCourseData.tracks');
  assert.deepEqual(data.tracks.map(track => track.id).sort(), ['agent', 'ai', 'cloud']);
  const ids = new Set();
  for (const track of data.tracks) {
    assert.equal(track.scenes.length, 6, track.id + ': six scenes');
    for (const scene of track.scenes) {
      assert(/^[ACG]0[1-6]$/.test(scene.id) && !ids.has(scene.id), 'unique scene id: ' + scene.id);
      ids.add(scene.id);
      assert.equal(scene.steps.length, 4, scene.id + ': four animation steps');
    }
  }
  return data;
}

function renderDirectory(data) {
  return data.tracks.map(track => '<section class="directory-track" data-directory-track="' + escapeHTML(track.id) + '">' +
    '<h3>' + escapeHTML(track.label) + '</h3><p>' + escapeHTML(track.description) + '</p><div class="directory-scenes">' +
    track.scenes.map(scene => '<button type="button" data-scene="' + escapeHTML(scene.id) + '">' +
      '<span>' + escapeHTML(scene.id) + '</span> ' + escapeHTML(scene.title) + '</button>').join('\n') +
    '</div></section>').join('\n');
}

function renderFallback(data) {
  const scenes = data.tracks.flatMap(track => track.scenes.map(scene => {
    const evidence = scene.evidence;
    return '<section class="course-fallback-scene" id="reading-' + escapeHTML(scene.id) + '">' +
      '<p>' + escapeHTML(track.label) + ' · ' + escapeHTML(scene.id) + '</p>' +
      '<h2>' + escapeHTML(scene.title) + '</h2><p>' + escapeHTML(scene.lead) + '</p>' +
      '<ol class="course-fallback-steps">' + scene.steps.map((step, index) => '<li>' +
        '<h3>' + (index + 1) + '. ' + escapeHTML(step.label) + '</h3>' +
        '<p>' + escapeHTML(step.narration) + '</p>' +
        '<details><summary>讲师备注</summary><p>' + escapeHTML(step.note) + '</p></details>' +
        '</li>').join('\n') + '</ol>' +
      '<h3>想一想</h3><p>' + escapeHTML(scene.question) + '</p>' +
      '<details><summary>参考答案</summary><p>' + escapeHTML(scene.answer) + '</p></details>' +
      '<p class="course-fallback-evidence"><strong>' + escapeHTML(evidence.kind) + '</strong>：' + escapeHTML(evidence.text) +
      (evidence.href ? ' <a href="' + escapeHTML(evidence.href) + '">核对说明与证据</a>' : '') + '</p>' +
      '<p><a href="' + escapeHTML(scene.reading.href) + '">返回原文：' + escapeHTML(scene.reading.label) + '</a></p>' +
      '</section>';
  }));
  return '<article class="course-fallback" aria-label="动画课文字讲义">' +
    '<h1>' + escapeHTML(data.title) + ' · 文字讲义</h1>' +
    '<p>按每页的四个步骤阅读；讲师备注、思考题与原文链接都保留在下方。</p>' +
    '<nav aria-label="文字讲义目录">' + data.tracks.map(track => '<p><strong>' + escapeHTML(track.label) + '</strong>：' +
      track.scenes.map(scene => '<a href="/courses/#reading-' + escapeHTML(scene.id) + '">' + escapeHTML(scene.id + ' ' + scene.title) + '</a>').join(' · ') + '</p>').join('\n') +
    '</nav>' + scenes.join('\n') + '</article>';
}

function buildCourses() {
  const data = loadCourseData();
  let html = fs.readFileSync(path.join(source, 'index.html'), 'utf8');
  for (const [marker, replacement] of [
    ['<!-- COURSE_DIRECTORY -->', renderDirectory(data)],
    ['<!-- COURSE_FALLBACK -->', renderFallback(data)]
  ]) {
    assert.equal(html.split(marker).length, 2, 'one course shell marker: ' + marker);
    html = html.replace(marker, () => replacement);
  }
  const bytes = assets.map(file => [file, fs.readFileSync(path.join(source, file))]);
  const output = path.join(root, 'dist', 'courses');
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, 'index.html'), html);
  for (const [file, content] of bytes) fs.writeFileSync(path.join(output, file), content);
  const enSrc = path.join(source, 'course-en-data.js');
  if (fs.existsSync(enSrc)) {
    const rawEn = fs.readFileSync(enSrc, 'utf8');
    const trIdx = rawEn.indexOf('globalThis.__infraStudioStageTranslator');
    const enCtx = { globalThis: {} }; enCtx.globalThis = enCtx;
    vm.createContext(enCtx);
    vm.runInContext(rawEn, enCtx, { filename: 'course-en-data.js' });
    const rows = Object.entries(enCtx.InfraCourseEnglishData || {}).map(([id, ep]) => [
      id, ep.titleEn || '', ep.hookEn || '', ep.leadEn || '', ep.questionEn || '', ep.answerEn || '',
      (ep.stepsEn || []).map((st, idx) => {
        const kp = 'STAGE 0' + (idx + 1) + ' · ', lp = '0' + (idx + 1) + ' · ';
        const kRaw = st.kickerEn || '', lRaw = st.labelEn || '', cls = st.clausesEn || [];
        return [
          kRaw.startsWith(kp) ? '~' + kRaw.slice(kp.length) : kRaw,
          lRaw.startsWith(lp) ? '~' + lRaw.slice(lp.length) : lRaw,
          st.captionEn || '',
          cls.length && cls.every(c => typeof c === 'string' && !c.includes('\n')) ? cls.join('\n') : cls
        ];
      })
    ]);
    let trPart = trIdx >= 0 ? rawEn.slice(trIdx).trim() + '\n' : '';
    const emTag = 'const exactMap={';
    const emStart = trPart.indexOf(emTag);
    if (emStart >= 0) {
      let i = emStart + emTag.length - 1, d = 0, s = null, e = false;
      for (; i < trPart.length; i++) {
        const c = trPart[i];
        if (s) { if (e) { e = false; continue; } if (c === '\\') { e = true; continue; } if (c === s) s = null; continue; }
        if (c === '"' || c === "'" || c === '`') { s = c; continue; }
        if (c === '{') d++; else if (c === '}') { d--; if (d === 0) break; }
      }
      const emObj = vm.runInNewContext('(' + trPart.slice(emStart + 'const exactMap='.length, i + 1) + ')');
      const flat = Object.entries(emObj).flat();
      if (flat.every(x => typeof x === 'string' && !x.includes('\n'))) {
        const emExpr = 'const exactMap={};_d(' + JSON.stringify(flat.join('\n')) + ').split("\\n").forEach((s,i,a)=>{if(!(i&1))exactMap[s]=a[i+1];})';
        trPart = trPart.slice(0, emStart) + emExpr + trPart.slice(i + 1);
      }
    }
    const _eCh = idx => String.fromCharCode(idx < 1024 ? 1024 + idx : 256 + idx - 1024);
    const rawBlobForRank = JSON.stringify(rows) + '\n' + trPart;
    if (/[\u0100-\u02ff\u0400-\u07ff]/.test(rawBlobForRank)) throw new Error('Unexpected dict char in course-en-data.js');
    const step = Math.max(1, Math.floor((rawBlobForRank.length - 26000) / 13));
    let sample = '';
    for (let k = 0; k < 14; k++) sample += rawBlobForRank.slice(k * step, k * step + 26000) + '\n';
    const scale = rawBlobForRank.length / Math.max(1, sample.length);
    const counts = new Map();
    const bump = s => { if (s && !/["\\`\r\n\t\x7f\u0100-\u02ff\u0400-\u07ff]/.test(s) && Buffer.byteLength(s) >= 3) counts.set(s, (counts.get(s) || 0) + 1); };
    for (let i = 0; i < sample.length; i++) {
      for (let L = 3; L <= 8 && i + L <= sample.length; L++) {
        const sub = sample.slice(i, i + L);
        if (/["\\`\r\n\t\x7f\u0100-\u02ff\u0400-\u07ff]/.test(sub)) break;
        counts.set(sub, (counts.get(sub) || 0) + 1);
      }
    }
    for (const m of sample.matchAll(/ [A-Za-z0-9-]{6,18} | [A-Za-z0-9-]{7,18}|[A-Za-z0-9-]{7,18} |[A-Za-z][a-z]{7,18}|, [a-z]{5,14} |\. [A-Z][a-z]{3,12}/g)) bump(m[0]);
    const toks = sample.match(/ ?[A-Za-z0-9'-]+[,.:;]?/g) || [];
    for (let k = 0; k + 1 < toks.length; k++) {
      const p2 = toks[k] + toks[k + 1];
      if (p2.length >= 5 && p2.length <= 26) bump(p2);
      if (k + 2 < toks.length) { const p3 = p2 + toks[k + 2]; if (p3.length >= 8 && p3.length <= 28) bump(p3); }
    }
    for (const m of sample.matchAll(/[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]{1,5}/g)) {
      const seg = m[0];
      for (let p = 0; p < seg.length; p++) for (let L = 1; L <= 4 && p + L <= seg.length; L++) bump(seg.slice(p, p + L));
    }
    let enPool = [...counts.entries()]
      .map(([ph, c]) => ({ ph, b: Buffer.byteLength(ph), score: (c * scale) * (Buffer.byteLength(ph) - 2) - (Buffer.byteLength(ph) + 2) }))
      .filter(x => x.score > 6)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4200);
    let rankStr = sample;
    const enDict = [];
    while (enDict.length < 1024 && enPool.length) {
      const checkN = Math.min(enPool.length, enDict.length < 120 ? 100 : 75);
      let bestIdx = -1, bestNet = 5;
      for (let k = 0; k < checkN; k++) {
        const item = enPool[k];
        let hits = 0, pos = 0;
        while ((pos = rankStr.indexOf(item.ph, pos)) !== -1) { hits++; pos += item.ph.length; }
        const net = (hits * scale) * (item.b - 2) - (item.b + 2);
        item.score = net;
        if (net > bestNet) { bestNet = net; bestIdx = k; }
      }
      if (bestIdx === -1) {
        if (enPool.length <= checkN) break;
        enPool.splice(0, checkN);
        continue;
      }
      const bestPh = enPool[bestIdx].ph;
      enPool.splice(bestIdx, 1);
      rankStr = rankStr.split(bestPh).join(_eCh(enDict.length));
      enDict.push(bestPh);
      if (enDict.length % 8 === 0) { enPool = enPool.filter(x => x.score > 4).sort((a, b) => b.score - a.score); }
    }
    // Stage 2 (1024..1535) in U+0100..U+02FF
    const counts2 = new Map();
    for (let i = 0; i < rankStr.length; i++) {
      for (let L = 2; L <= 18 && i + L <= rankStr.length; L++) {
        const sub = rankStr.slice(i, i + L);
        if (/["\\`\r\n\t\x7f\u0100-\u02ff\u0400-\u07ff]/.test(sub)) break;
        if (Buffer.byteLength(sub) >= 3) counts2.set(sub, (counts2.get(sub) || 0) + 1);
      }
    }
    let enPool2 = [...counts2.entries()]
      .map(([ph, c]) => ({ ph, b: Buffer.byteLength(ph), score: (c * scale) * (Buffer.byteLength(ph) - 2) - (Buffer.byteLength(ph) + 2) }))
      .filter(x => x.score > 6)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3600);
    while (enDict.length < 1536 && enPool2.length) {
      const checkN = Math.min(enPool2.length, 75);
      let bestIdx = -1, bestNet = 5;
      for (let k = 0; k < checkN; k++) {
        const item = enPool2[k];
        let hits = 0, pos = 0;
        while ((pos = rankStr.indexOf(item.ph, pos)) !== -1) { hits++; pos += item.ph.length; }
        const net = (hits * scale) * (item.b - 2) - (item.b + 2);
        item.score = net;
        if (net > bestNet) { bestNet = net; bestIdx = k; }
      }
      if (bestIdx === -1) {
        if (enPool2.length <= checkN) break;
        enPool2.splice(0, checkN);
        continue;
      }
      const bestPh = enPool2[bestIdx].ph;
      enPool2.splice(bestIdx, 1);
      rankStr = rankStr.split(bestPh).join(_eCh(enDict.length));
      enDict.push(bestPh);
      if (enDict.length % 8 === 0) enPool2 = enPool2.filter(x => x.score > 4).sort((a, b) => b.score - a.score);
    }
    const applyEnDict = val => {
      if (typeof val === 'string') {
        let s = val;
        for (let idx = 0; idx < enDict.length; idx++) s = s.split(enDict[idx]).join(_eCh(idx));
        return s;
      }
      return Array.isArray(val) ? val.map(applyEnDict) : val;
    };
    if (trPart.includes('const exactMap={};_d("')) {
      const s0 = trPart.indexOf('const exactMap={};_d("') + 'const exactMap={};_d('.length;
      const s1 = trPart.indexOf(').split("\\n").forEach', s0);
      const emStr = JSON.parse(trPart.slice(s0, s1));
      trPart = trPart.slice(0, s0) + JSON.stringify(applyEnDict(emStr)) + trPart.slice(s1);
    }
    const packedRows = applyEnDict(rows);
    const slimEn = '(()=>{const _D=' + JSON.stringify(enDict.join('`')) + '.split("`"),_d=v=>typeof v==="string"?v.replace(/[\\u0100-\\u02ff\\u0400-\\u07ff]/g,c=>{const k=c.charCodeAt(0);return _D[k>=1024?k-1024:k+768];}):Array.isArray(v)?v.map(_d):v;\n' +
      'globalThis.InfraCourseEnglishData=Object.fromEntries(_d(' + JSON.stringify(packedRows) +
      ').map(([i,titleEn,hookEn,leadEn,questionEn,answerEn,s])=>[i,{titleEn,hookEn,leadEn,questionEn,answerEn,stepsEn:s.map(([k,l,captionEn,c],j)=>({kickerEn:k.startsWith("~")?"STAGE 0"+(j+1)+" · "+k.slice(1):k,labelEn:l.startsWith("~")?"0"+(j+1)+" · "+l.slice(1):l,captionEn,clausesEn:typeof c==="string"?c.split("\\n"):c}))}]));\n' + trPart + '})();\n';
    fs.writeFileSync(path.join(root, 'dist', 'course-en-data.js'), slimEn);
  }
  console.log('Built independent animated course: 3 directions / 18 scenes / 72 steps with readable HTML fallback.');
  return data;
}

module.exports = { loadCourseData, renderDirectory, renderFallback, buildCourses };
if (require.main === module) buildCourses();

(() => {
'use strict';
const $ = s => document.querySelector(s);
// Maths rendering: topic text may contain inline LaTeX in \(...\) delimiters
// (e.g. \(\frac{1}{4}\), \(35\%\), \(1\frac{1}{2}\)). KaTeX (local, in
// katex/) renders stacked fractions etc. Plain text still works. If KaTeX
// is unavailable or a formula fails to parse, fall back to readable plain
// maths (1/4, 35%) — raw LaTeX must NEVER reach the student.
const plainMaths = s => String(s)
  .replace(/\\\(([\s\S]*?)\\\)/g, '$1')
  .replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
  .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
  .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
  .replace(/\\text\{([^{}]*)\}/g, '$1')
  .replace(/\^\{([^{}]+)\}/g, '^$1').replace(/_\{([^{}]+)\}/g, '_$1')
  .replace(/\\%/g,'%').replace(/\\\$/g,'$')
  .replace(/\\times/g,'×').replace(/\\div/g,'÷').replace(/\\to/g,'→')
  .replace(/\\cdot/g,'·').replace(/\\pm/g,'±').replace(/\\leq/g,'≤').replace(/\\geq/g,'≥').replace(/\\neq/g,'≠')
  .replace(/\\[a-zA-Z]+/g,'').replace(/[{}]/g,'');
const renderTex = tex => {
  if (window.katex) {
    try { return window.katex.renderToString(tex, { throwOnError: true, strict: false }); }
    catch (e) { /* fall through to plain */ }
  }
  return esc(plainMaths(tex));
};
const maths = s => {
  const str = String(s);
  // Whole-string LaTeX (e.g. an option that is just \frac{1}{4} or 35\%)
  if (/^\s*\\[a-zA-Z]/.test(str) && !str.includes('\\(')) return renderTex(str.trim());
  // Inline \(...\) segments; everything else is escaped plain text.
  // Stray LaTeX outside delimiters is converted to plain readable maths.
  return str.split(/(\\\([\s\S]*?\\\))/g).map(part =>
    part.startsWith('\\(') && part.endsWith('\\)')
      ? renderTex(part.slice(2, -2))
      : esc(plainMaths(part))
  ).join('');
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const params = new URLSearchParams(location.search);
const rawSlug = (params.get('topic') || 'percentages').toLowerCase();
const slug = /^[a-z0-9][a-z0-9-]{0,63}$/.test(rawSlug) ? rawSlug : 'percentages';
const difficulty = ['easy','medium','hard'].includes(params.get('difficulty')) ? params.get('difficulty') : 'auto';
let topic = null, queue = [], idx = 0, xp = 0, done = 0;
const XP = 10;
function norm(v){return String(v).trim().toLowerCase().replace(/−/g,'-').replace(/[\s$,%]/g,'').replace(/^[a-z]=/,'');}
function typedOk(q, val){
  const n = norm(val);
  for (const a of (q.acceptedAnswers || [])) {
    if (n === norm(a)) return true;
    const na = Number(norm(a)), nv = Number(n);
    if (Number.isFinite(na) && Number.isFinite(nv) && Math.abs(na - nv) <= (q.tolerance ?? 0.001)) return true;
  }
  return false;
}
function buildQueue(){
  let qs = [...topic.questions];
  if (difficulty !== 'auto') qs = qs.filter(q => q.difficulty === difficulty);
  else qs.sort((a,b) => ['easy','medium','hard'].indexOf(a.difficulty) - ['easy','medium','hard'].indexOf(b.difficulty));
  queue = qs; idx = 0; xp = 0; done = 0;
}
function renderXP(){
  $('#xpText').textContent = xp + ' XP';
  $('#xpFill').style.width = (queue.length ? done / queue.length * 100 : 0) + '%';
  $('#chapCt').textContent = done + '/' + queue.length;
}
function dots(){
  return '<div class="dots">' + queue.map((_,i) =>
    `<span class="dot${i<done?' done':''}${i===idx?' cur':''}">${i<done?'✓':i+1}</span>`).join('') + '</div>';
}
function show(){
  renderXP();
  const m = $('#mission'), w = $('#work'), fb = $('#feedback');
  fb.innerHTML = '';
  if (idx >= queue.length) {
    m.innerHTML = `<p class="eyebrow">Chapter complete</p><h2>${esc(topic.title)} quest complete!</h2>
      <p class="intro">You earned ${xp} XP and finished ${queue.length} missions. Show your teacher this screen if asked.</p>${dots()}`;
    w.innerHTML = `<div class="badge-art">∑</div><p class="qprompt">Badge earned: ${esc(topic.title)}</p>`;
    return;
  }
  const q = queue[idx];
  m.innerHTML = `<p class="eyebrow">Mission ${idx+1} of ${queue.length} · ${esc(q.difficulty)}</p>
    <h2>${esc(topic.title)}</h2>
    <div class="goal"><span class="label">Goal</span><p>${maths(q.prompt)}</p></div>
    <p class="note">${q.type === 'typed' ? 'Type your answer, then submit.' : 'Choose the correct answer.'} Wrong answers retry the same mission.</p>${dots()}`;
  if (q.type === 'typed') {
    w.innerHTML = `<p class="qprompt">${maths(q.prompt)}</p>
      <input class="answer" id="ans" type="text" inputmode="text" autocomplete="off" placeholder="Type your answer" aria-label="Type your answer">
      <button class="btn" id="submit">Submit Answer</button>`;
    const input = $('#ans'); input.focus();
    const go = () => answer(typedOk(q, input.value), null);
    $('#submit').onclick = go;
    input.onkeydown = e => { if (e.key === 'Enter') go(); };
  } else {
    w.innerHTML = `<p class="qprompt">${maths(q.prompt)}</p>` +
      q.options.map((o,i) => `<button class="opt" data-i="${i}">${maths(o)}</button>`).join('');
    w.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(Number(b.dataset.i) === q.correctIndex, Number(b.dataset.i)));
  }
}
function answer(ok, chosen){
  const q = queue[idx], fb = $('#feedback');
  if (!ok) {
    if (chosen !== null) document.querySelectorAll('.opt').forEach((b,i) => { if (i === chosen) b.classList.add('wrong'); });
    const input = $('#ans'); if (input) { input.value = ''; input.focus(); }
    fb.innerHTML = `<div class="msg tip"><span class="h">Not yet — try again.</span><p>That answer is not right. No XP lost; retry the same mission.</p></div>`;
    return;
  }
  xp += XP; done++;
  if (chosen !== null) document.querySelectorAll('.opt').forEach((b,i) => { b.disabled = true; if (i === q.correctIndex) b.classList.add('correct'); });
  const input = $('#ans'); if (input) input.disabled = true;
  const sb = $('#submit'); if (sb) sb.disabled = true;
  fb.innerHTML = `<div class="msg win"><span class="h">Mission complete! +${XP} XP</span>
    <p>${maths(q.explanation || '')}</p>
    <button class="btn" id="next">${idx + 1 >= queue.length ? 'Finish the chapter' : 'Next mission'} →</button></div>`;
  renderXP();
  $('#next').onclick = () => { idx++; show(); };
  $('#next').focus();
}
async function load(){
  $('#mission').innerHTML = '<p class="eyebrow">Loading topic…</p>';
  try {
    const res = await fetch('topics/' + slug + '.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('topic ' + res.status);
    topic = await res.json();
    if (!topic.questions || !topic.questions.length) throw new Error('empty topic');
  } catch (e) {
    $('#mission').innerHTML = `<p class="eyebrow">Topic not found</p><h2>Could not load “${esc(slug)}”</h2><p class="intro">Check the topic link with your teacher.</p>`;
    $('#work').innerHTML = '';
    return;
  }
  document.title = topic.title + ' · Math (Prototype)';
  $('#brand').textContent = topic.title;
  $('#chapName').textContent = topic.title + (topic.yearLevel ? ' (Year ' + topic.yearLevel + ')' : '');
  buildQueue(); show();
}
load();
})();

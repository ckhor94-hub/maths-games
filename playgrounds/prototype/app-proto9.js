/* Playgrounds prototype loader (full-feature).
   Loads the ORIGINAL track engine/content from ../math/ and ../shared/
   untouched, then appends one custom chapter built from
   topics/<slug>.json. Built-in chapters, interactive scenes/sliders,
   quick-fire, field guide, notes, XP/badges/ranks and saved progress
   (localStorage + Progress export/import) are the original game's.
   Custom missions are multiple-choice/typed with KaTeX stacked
   fractions; wrong answers retry with no leak, explanation only
   after a correct answer.
   v8: pct-03 option corrected to 25/100 (was literally 25/10 in the
   topic JSON, not a rendering clip) and MC-option KaTeX hardened:
   fitKatex measures the rendered rect (scrollWidth under-reports when
   max-width caps the box), options get extra inline padding in CSS,
   and fit runs explicitly after every custom-mission mount.
   v7: KaTeX fractions never clip (fitKatex auto-shrinks long formulae
   to their container; CSS in index.html keeps .katex overflow visible
   with inline padding) and the header XP/rank/bar sync immediately on
   XP gain from the same progress save the footer pill reads
   (syncHeaderXP + progress-save hook + optimistic gain on pass). */
(() => {
'use strict';
const q = new URLSearchParams(location.search);
const slug = (q.get('topic') || 'percentages').toLowerCase().replace(/[^a-z0-9-]/g, '') || 'percentages';
const difficulty = ['auto', 'easy', 'medium', 'hard'].includes(q.get('difficulty')) ? q.get('difficulty') : 'auto';
const TRACKS = { arithmetic: 'Arithmetic', algebra: 'Algebra', geometry: 'Geometry', trigonometry: 'Trigonometry' };
const track = TRACKS[q.get('track')] ? q.get('track') : 'arithmetic';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let BIG = false; // answer options: display-size fractions (v9)
function texHtml(formula) {
  if (window.katex) { try { return katex.renderToString((BIG ? "\\displaystyle " : "") + formula, { throwOnError: true }); } catch (e) { /* fall through */ } }
  return esc(plain(formula));
}
/* \(...\) delimited maths -> KaTeX HTML; rest escaped plain text. */
function rich(s) {
  s = String(s == null ? '' : s);
  if (!s.includes('\\(') && /\\(frac|%|times|div|sqrt)/.test(s)) return texHtml(s); // bare whole-string maths
  return s.split(/(\\\([\s\S]*?\\\))/g).map(part =>
    part.startsWith('\\(') ? texHtml(part.slice(2, -2)) : esc(part)).join('');
}
function plain(s) {
  return String(s == null ? '' : s)
    .replace(/\\\(|\\\)/g, '')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\%/g, '%').replace(/\\times/g, '×').replace(/\\div/g, '÷')
    .replace(/\\sqrt\{([^{}]+)\}/g, '√$1').replace(/\\/g, '').trim();
}
const norm = v => String(v).trim().toLowerCase().replace(/−/g, '-')
  .replace(/^x\s*=/, '').replace(/[\s$,%]/g, '');
function typedOk(qn, v) {
  const n = norm(v);
  if ((qn.acceptedAnswers || []).some(a => norm(a) === n)) return true;
  const num = parseFloat(n);
  if (Number.isFinite(num)) return (qn.acceptedAnswers || []).some(a => {
    const av = parseFloat(norm(a));
    return Number.isFinite(av) && Math.abs(av - num) <= (qn.tolerance || 0);
  });
  return false;
}
const plainAnswer = qn => qn.type === 'typed'
  ? plain((qn.acceptedAnswers || [''])[0])
  : plain(qn.options[qn.correctIndex]);
const numericExpr = qn => { // expression whose value is the answer, or null
  const a = plainAnswer(qn).replace(/[$,%]/g, '').replace(/\s*(cups?|cm|mm|m|kg|g)$/i, '').trim();
  return /^-?\d+(\.\d+)?(\/\d+)?$/.test(a) ? a : null;
};


/* --- Header XP sync (v7) -------------------------------------------------
   The engine adds XP in complete() but renders the header last, after
   scene/feedback/chapter/mission re-renders, so the header could lag
   (or stay stale) while the session footer pill, which reads the
   progress save, already showed the new XP. Sync the header from the
   SAME source of truth: the progress save (window.PROGRESS.key).
   - Every write to that save syncs header text/rank/bar exactly, in
     the same tick the footer pill updates.
   - A custom-mission pass also syncs optimistically in the same tick
     as the answer (mission XP, plus badge XP if it completes the
     chapter), never lowering the header; the save write then confirms
     the exact total. Rank thresholds come from MQ.content.ranks, the
     same table the engine's renderXP uses. */
const MISSION_XP = 10, BADGE_XP = 25; // engine track.js XP / tiers BADGE_XP
const headerXp = () => {
  const el = document.getElementById('xpText');
  const n = el ? parseInt(el.textContent, 10) : NaN;
  return Number.isFinite(n) ? n : 0;
};
function syncHeaderXP(xp) {
  if (!Number.isFinite(xp) || xp < 0) return;
  const text = document.getElementById('xpText');
  if (!text) return;
  text.textContent = xp + ' XP';
  const ranks = (window.MQ && MQ.content && Array.isArray(MQ.content.ranks))
    ? MQ.content.ranks : null;
  if (ranks && ranks.length) {
    let i = 0;
    while (i + 1 < ranks.length && xp >= ranks[i + 1][0]) i++;
    const lo = ranks[i][0], hi = i + 1 < ranks.length ? ranks[i + 1][0] : lo;
    const rank = document.getElementById('rank');
    const fill = document.getElementById('xpFill');
    if (rank) rank.textContent = ranks[i][1];
    if (fill) fill.style.width =
      (hi > lo ? Math.min(100, (xp - lo) / (hi - lo) * 100) : 100) + '%';
  }
}
function readProgressSave() {
  try {
    const o = JSON.parse(localStorage.getItem(window.PROGRESS.key) || 'null');
    return (o && typeof o === 'object') ? o : null;
  } catch (e) { return null; }
}
function syncHeaderFromSave() {
  const save = readProgressSave();
  if (save && typeof save.xp === 'number') syncHeaderXP(save.xp);
}
try {
  const origSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) {
    origSetItem.apply(this, arguments);
    if (window.PROGRESS && k === window.PROGRESS.key) {
      try { const o = JSON.parse(v); if (o && typeof o.xp === 'number') syncHeaderXP(o.xp); }
      catch (e) { /* not our save shape */ }
    }
  };
} catch (e) { /* storage blocked: optimistic pass sync still applies */ }
/* XP this mission will pay if passed now (0 on a replay). Read from the
   save's done set + the mission dots, before the engine completes it. */
function pendingGain() {
  const mission = document.getElementById('mission');
  const dots = mission ? mission.querySelectorAll('.dot') : [];
  const cur = mission ? mission.querySelector('.dot.cur') : null;
  if (!cur || !dots.length) return 0; // unknown: save-write hook syncs exact XP
  if (cur.classList.contains('done')) return 0;
  const doneCount = mission.querySelectorAll('.dot.done').length;
  return MISSION_XP + (doneCount >= dots.length - 1 ? BADGE_XP : 0);
}

/* --- KaTeX fit (v7) ------------------------------------------------------
   Stacked fractions (e.g. 25 over 100, denominators 100/1000) must never
   clip a digit. CSS keeps .katex overflow:visible with inline padding
   for glyph overhang; here any formula wider than its container is
   shrunk (font-size scaled, floor 55%) until it fits, instead of being
   scrolled/clipped inside an overflow box. Runs on every render site:
   work panel options/prompt/explanation, mission goal, feedback,
   Quick-fire, Field guide and the scene formula. */
const fitScale = (contentW, availW) =>
  (!contentW || !availW || contentW <= availW + 1) ? 1
    : Math.max(0.55, availW / contentW);
function fitKatex(root) {
  const scope = root && root.querySelectorAll ? root : document;
  scope.querySelectorAll('.katex').forEach(el => {
    const parent = el.closest('.opt, button, p, li, div') || el.parentElement;
    if (!parent || !parent.clientWidth) return;
    el.style.fontSize = ''; // re-measure at natural size (resize/font load)
    const cs = getComputedStyle(parent);
    const avail = parent.clientWidth
      - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
    const rectW = el.getBoundingClientRect ? el.getBoundingClientRect().width : 0;
    const scale = fitScale(Math.max(el.scrollWidth || 0, rectW), avail);
    if (scale < 1) {
      const base = parseFloat(getComputedStyle(el).fontSize) || 16;
      el.style.fontSize = (base * scale * 0.99) + 'px';
    }
  });
}
let fitQueued = false;
function queueFitKatex() {
  if (fitQueued) return; fitQueued = true;
  requestAnimationFrame(() => { fitQueued = false; fitKatex(document); });
}
function watchKatex() {
  fitKatex(document);
  if (window.MutationObserver) {
    const obs = new MutationObserver(queueFitKatex);
    ['work', 'mission', 'feedback', 'guide', 'fStage', 'scene', 'notes']
      .forEach(id => {
        const el = document.getElementById(id);
        if (el) obs.observe(el, { childList: true, subtree: true });
      });
  }
  window.addEventListener('resize', queueFitKatex);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueFitKatex);
}
window.__protoFitScale = fitScale;       // harness hooks (no student UI)
window.__protoSyncHeaderXP = syncHeaderXP;

/* Custom mission UI, mounted through the original work.mount slot so
   XP, badges, saved progress and feedback stay the engine's. */
const origMount = MQ.work.mount;
MQ.work.mount = (el, mission, opts = {}) => {
  if (!mission.protoQuestion) return origMount(el, mission, opts);
  const qn = mission.protoQuestion;
  el.classList.add('mq-work');
  el.innerHTML = '';
  const panel = document.createElement('div');
  panel.className = 'panel proto-work';
  el.appendChild(panel);
  let passed = false;
  const pass = () => {
    if (passed) return; passed = true;
    const gain = pendingGain(), before = headerXp();
    if (opts.onPass) opts.onPass([mission.answer]);
    /* Header syncs in the same tick as the answer, from the same XP
       total the footer pill will read from the save; never lower it.
       The save-write hook then confirms the exact total (badge etc.). */
    if (gain) syncHeaderXP(Math.max(headerXp(), before + gain));
    setTimeout(syncHeaderFromSave, 280); // after the engine's 200ms save debounce
    queueFitKatex();
  };
  const showSolved = () => {
    panel.querySelectorAll('.opt').forEach(b => { b.disabled = true; });
    const ex = document.createElement('p');
    ex.className = 'proto-explain';
    ex.innerHTML = '<b>Explanation:</b> ' + rich(qn.explanation || '');
    panel.appendChild(ex);
    ex.scrollIntoView({ block: 'nearest' }); // long explanations must not sit clipped below the fold
  };
  const head = document.createElement('div');
  head.className = 'qprompt';
  head.innerHTML = rich(qn.prompt);
  panel.appendChild(head);
  const msg = document.createElement('p');
  msg.className = 'proto-msg';
  msg.setAttribute('aria-live', 'polite');

  if (qn.type === 'typed') {
    const input = document.createElement('input');
    input.className = 'answer'; input.type = 'text'; input.autocomplete = 'off';
    input.placeholder = qn.placeholder || 'Type your answer';
    input.setAttribute('aria-label', 'Your answer');
    const btn = document.createElement('button');
    btn.className = 'btn'; btn.type = 'button'; btn.textContent = 'Check';
    const submit = () => {
      if (passed) return;
      if (typedOk(qn, input.value)) { msg.textContent = 'Correct!'; input.disabled = btn.disabled = true; showSolved(); pass(); }
      else { msg.textContent = 'Not yet — try again. No XP lost; retry the same mission.'; input.value = ''; input.focus(); }
    };
    btn.addEventListener('click', submit);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
    panel.append(input, btn, msg);
    if (opts.saved && opts.saved[0] === mission.answer) { // "Type it for me"
      input.value = mission.answer; input.disabled = btn.disabled = true;
      msg.textContent = 'Here is the answer typed for you.'; showSolved();
      queueMicrotask(pass);
    }
  } else {
    qn.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'opt'; BIG = true; try { b.innerHTML = rich(opt); } finally { BIG = false; }
      b.addEventListener('click', () => {
        if (passed) return;
        if (i === qn.correctIndex) { b.classList.add('correct'); msg.textContent = 'Correct!'; showSolved(); pass(); }
        else { b.classList.add('wrong'); b.disabled = true; msg.textContent = 'Not yet — try again. No XP lost; retry the same mission.'; }
      });
      panel.appendChild(b);
    });
    panel.appendChild(msg);
    if (opts.saved && opts.saved[0] === mission.answer) { // "Type it for me"
      panel.querySelectorAll('.opt')[qn.correctIndex].classList.add('correct');
      msg.textContent = 'Here is the correct option.'; showSolved();
      queueMicrotask(pass);
    }
  }
  queueFitKatex(); // options/prompt measured once laid out (v8)
  return { ready: Promise.resolve() };
};

function buildChapter(topic) {
  const C = MQ.content;
  const band = { easy: 0, medium: 1, hard: 2 };
  const questions = topic.questions
    .filter(x => difficulty === 'auto' || x.difficulty === difficulty)
    .slice().sort((a, b) => band[a.difficulty] - band[b.difficulty]);
  if (!questions.length) throw new Error('no questions for difficulty ' + difficulty);
  const word = slug.split('-')[0];
  const sceneChapter = C.chapters.find(c => c.name.toLowerCase().includes(word)) || C.chapters[C.chapters.length - 1];
  const chapter = {
    id: 'custom.' + slug,
    name: topic.title + (difficulty === 'auto' ? '' : ' (' + difficulty + ')'),
    badge: topic.title + ' Star',
    story: 'A custom chapter set by your teacher: ' + esc(topic.title) + '. The built-in chapters, scenes, quick-fire and field guide are all still here.',
    intro: 'Custom topic <b>' + esc(topic.title) + '</b>' + (topic.yearLevel ? ' (Year ' + topic.yearLevel + ')' : '') +
      '. Answer each mission to earn XP. Wrong answers let you retry — the explanation appears only after a correct answer. ' +
      'The picture beside the missions is a general explorer for this kind of maths, not a drawing of the current question. Progress is saved on this device.',
    scene: sceneChapter.scene,
    missions: questions.map((qn, i) => ({
      title: topic.title + ' ' + (i + 1) + ' (' + qn.difficulty + ')',
      kind: 'number',
      protoQuestion: qn,
      question: numericExpr(qn) || plainAnswer(qn),
      goal: rich(qn.prompt) + (qn.type === 'typed' ? '<br>Type your answer in the working panel.' : '<br>Choose the correct answer in the working panel.'),
      how: [],
      explain: 'Wrong answers retry the same mission with no XP lost. The explanation appears after a correct answer.',
      hint: 'Take it one step at a time. The picture beside the missions is a general explorer and may not match this exact question.',
      scene: sceneChapter.scene,
      answer: plainAnswer(qn),
      check: v => (qn.type === 'typed' ? typedOk(qn, v) : norm(v) === norm(plainAnswer(qn)))
        ? { ok: true } : { ok: false, why: 'Not yet — try again.' },
    })),
  };
  const ci = C.chapters.length;
  C.chapters.push(chapter);
  MQ.graph.chapters[track].push({ id: chapter.id, title: chapter.name, requires: [] });
  C.guide.push({
    ch: ci, title: topic.title + ' — custom chapter',
    what: 'This chapter was set by your teacher. Each mission shows its explanation after a correct answer; the scene below is a general explorer for these ideas, not a picture of one question.',
    tex: '\\frac{1}{4} = 25\\% \\qquad \\frac{3}{4} \\text{ of } 20 = 15', scene: true,
  });
  const pool = questions.filter(x => numericExpr(x));
  if (pool.length) C.quickfire.push({
    ch: ci,
    make: r => {
      const qn = pool[Math.floor(r() * pool.length)];
      return { q: numericExpr(qn), show: plain(qn.prompt), a: plainAnswer(qn), why: plain(qn.explanation || '') };
    },
  });
  return chapter;
}


/* Quick-fire gating (prototype only): the original engine unlocks a chapter's
   Quick-fire questions as soon as THAT chapter is finished, but its locked
   message lists every unfinished chapter, which reads as "finish all chapters
   first" — including the teacher's custom chapter (chapter 6). Rewrite that
   one message in place to say any one finished chapter unlocks its questions. */
function patchQuickfireText() {
  const stage = document.getElementById('fStage');
  if (!stage) return;
  const fix = () => {
    const para = stage.querySelector('p.explain');
    if (!para || para.dataset.protoQuickfireFixed) return;
    if (!para.textContent.includes('opens once you finish them')) return;
    para.dataset.protoQuickfireFixed = '1';
    const list = para.innerHTML.split(/\.\s+(?=Finish\s)/).slice(1).join('. ')
      .replace(/\s+first\./g, '.');
    para.innerHTML = 'Quick-fire questions unlock chapter by chapter: ' +
      '<b>finish any one chapter</b> — including your teacher\'s chapter — to unlock its questions. ' +
      'You do not need to finish every chapter; finishing more chapters adds more questions.' +
      (list ? ' ' + list : '');
  };
  fix();
  if (window.MutationObserver) new MutationObserver(fix).observe(stage, { childList: true, subtree: true });
}

function loadScript(src) {
  return new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = () => fail(new Error('failed to load ' + src));
    document.body.appendChild(s);
  });
}

(async () => {
  try {
    await loadScript('../math/' + track + '/content.js');
    document.getElementById('brand').textContent = TRACKS[track];
    try {
      const res = await fetch('topics/' + slug + '.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('topic fetch ' + res.status);
      const topic = await res.json();
      const chapter = buildChapter(topic);
      document.title = topic.title + ' · ' + TRACKS[track] + ' · Playgrounds prototype';
      if (!location.hash) history.replaceState(null, '', '#ch=' + chapter.id);
    } catch (e) {
      document.getElementById('mission').textContent =
        'Custom topic "' + slug + '" could not be loaded (' + e.message + '). The built-in chapters below still work.';
    }
    MQ.trackApp(MQ.content);
    patchQuickfireText();
    watchKatex();
    syncHeaderFromSave();
  } catch (e) {
    document.getElementById('mission').textContent = 'The game could not load: ' + e.message;
  }
})();
})();

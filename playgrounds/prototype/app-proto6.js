/* Playgrounds prototype loader (full-feature).
   Loads the ORIGINAL track engine/content from ../math/ and ../shared/
   untouched, then appends one custom chapter built from
   topics/<slug>.json. Built-in chapters, interactive scenes/sliders,
   quick-fire, field guide, notes, XP/badges/ranks and saved progress
   (localStorage + Progress export/import) are the original game's.
   Custom missions are multiple-choice/typed with KaTeX stacked
   fractions; wrong answers retry with no leak, explanation only
   after a correct answer.
   v6: Quick-fire locked text clarified (see patchQuickfireText). */
(() => {
'use strict';
const q = new URLSearchParams(location.search);
const slug = (q.get('topic') || 'percentages').toLowerCase().replace(/[^a-z0-9-]/g, '') || 'percentages';
const difficulty = ['auto', 'easy', 'medium', 'hard'].includes(q.get('difficulty')) ? q.get('difficulty') : 'auto';
const TRACKS = { arithmetic: 'Arithmetic', algebra: 'Algebra', geometry: 'Geometry', trigonometry: 'Trigonometry' };
const track = TRACKS[q.get('track')] ? q.get('track') : 'arithmetic';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function texHtml(formula) {
  if (window.katex) { try { return katex.renderToString(formula, { throwOnError: true }); } catch (e) { /* fall through */ } }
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
  const pass = () => { if (!passed) { passed = true; if (opts.onPass) opts.onPass([mission.answer]); } };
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
      b.type = 'button'; b.className = 'opt'; b.innerHTML = rich(opt);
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
      'The scene beside the missions is live: move its sliders to explore. Progress is saved on this device.',
    scene: sceneChapter.scene,
    missions: questions.map((qn, i) => ({
      title: topic.title + ' ' + (i + 1) + ' (' + qn.difficulty + ')',
      kind: 'number',
      protoQuestion: qn,
      question: numericExpr(qn) || plainAnswer(qn),
      goal: rich(qn.prompt) + (qn.type === 'typed' ? '<br>Type your answer in the working panel.' : '<br>Choose the correct answer in the working panel.'),
      how: [],
      explain: 'Wrong answers retry the same mission with no XP lost. The explanation appears after a correct answer.',
      hint: 'Take it one step at a time, and try the scene sliders if they help.',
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
    what: 'This chapter was set by your teacher. Each mission shows its explanation after a correct answer; the scene below is live, so move the sliders to explore the ideas.',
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
  } catch (e) {
    document.getElementById('mission').textContent = 'The game could not load: ' + e.message;
  }
})();
})();

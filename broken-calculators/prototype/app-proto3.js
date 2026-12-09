/* Broken Calculators — custom puzzle-pack prototype loader (prototype/ only).
   The original game is loaded untouched from ../ (see index.html <base>).
   With ?topic=<slug>&difficulty=auto|easy|medium|hard this fetches
   prototype/topics/<slug>.json and starts that pack straight away on the
   ORIGINAL calculator scene (calcScreen), using the same hooks the built-in
   Challenge Packs use: brokenKeys, target, extraKeys, levelLabel,
   storageKey, backTarget, onComplete. No original feature is removed:
   Back goes to the pack grid, which links to the original home screen
   (36 levels, tutorial, scientific calculator, warm-up, challenge packs).
   Without ?topic= the original game runs exactly as before.
   State for session tracking is exposed as window.__bcProtoState. */
(function () {
  var params = new URLSearchParams(location.search);
  var slug = (params.get('topic') || '').toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(slug)) return; // original game only
  var difficulty = ['auto', 'easy', 'medium', 'hard'].indexOf(params.get('difficulty')) >= 0
    ? params.get('difficulty') : 'auto';

  var state = window.__bcProtoState = {
    game: 'broken-calculators', topic: slug, difficulty: difficulty,
    puzzlesSolved: 0, solutionsFound: 0, attempts: 0,
    currentPuzzle: 0, totalPuzzles: 0, title: ''
  };
  var pack = null, puzzles = [], index = 0, customActive = false;
  var peakScore = {};   // puzzle id -> best stars this visit (0..3)
  var solvedIds = {};   // puzzle id -> true once 3 stars reached this visit
  var banner = null;

  function hideLoading() {
    var el = document.getElementById('protoLoading');
    if (el) el.style.display = 'none';
  }
  function showOnly(id) {
    ['homeScreen', 'levelsScreen', 'levelsScreen1', 'levelsScreen2', 'tutorialScreen',
     'calculatorScreen', 'scientificScreen', 'warmupScreen', 'challengeHubScreen',
     'challengeLevelsScreen', 'protoPackScreen'].forEach(function (s) {
      var el = document.getElementById(s);
      if (el) el.style.display = (s === id) ? 'block' : 'none';
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Render \(...\) maths with KaTeX (stacked fractions); plain-text fallback
  // never shows raw LaTeX.
  function renderMaths(text) {
    return String(text).split(/(\\\([\s\S]*?\\\))/g).map(function (part) {
      var m = part.match(/^\\\(([\s\S]*)\\\)$/);
      if (!m) return esc(part);
      try {
        if (window.katex) return window.katex.renderToString(m[1], { throwOnError: true });
      } catch (e) { /* fall through to plain */ }
      return esc(m[1].replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
        .replace(/\\%/g, '%').replace(/\\/g, ''));
    }).join('');
  }

  function ensureBanner() {
    if (banner && document.body.contains(banner)) return banner;
    var wrap = document.querySelector('.phone-calc-wrap');
    if (!wrap) return null;
    banner = document.createElement('div');
    banner.id = 'protoBanner';
    banner.style.cssText = 'flex:0 1 auto;min-height:0;max-height:26dvh;overflow-y:auto;overflow-x:hidden;' +
      'margin:4px 16px 0;padding:10px 14px;border-radius:14px;box-sizing:border-box;' +
      'background:#2c2c2e;color:#ffffff;font-family:system-ui,sans-serif;font-size:1.05rem;' +
      'text-align:center;line-height:1.45;overflow-wrap:anywhere';
    var display = wrap.querySelector('.phone-calc-display-wrap');
    wrap.insertBefore(banner, display || null);
    return banner;
  }
  function updateBanner() {
    var b = ensureBanner();
    if (!b || !puzzles[index]) return;
    var p = puzzles[index];
    b.style.display = customActive ? 'block' : 'none';
    b.innerHTML = '<div>' + renderMaths(p.prompt) + '</div>' +
      '<div style="font-size:.82rem;color:#aeaeb2;margin-top:2px;overflow-wrap:anywhere">' +
      esc(pack.title) + ' · ' + esc(p.difficulty) + ' · puzzle ' + (index + 1) + '/' + puzzles.length +
      ' · solved ' + state.puzzlesSolved + ' · attempts ' + state.attempts + '</div>';
  }

  function refreshState() {
    if (customActive && puzzles[index] && typeof calcScreen !== 'undefined') {
      var id = puzzles[index].id;
      peakScore[id] = Math.max(peakScore[id] || 0, calcScreen.score || 0);
      if (peakScore[id] >= 3) solvedIds[id] = true;
    }
    state.puzzlesSolved = Object.keys(solvedIds).length;
    state.solutionsFound = Object.keys(peakScore).reduce(function (a, k) { return a + peakScore[k]; }, 0);
    state.currentPuzzle = puzzles.length ? index + 1 : 0;
    state.totalPuzzles = puzzles.length;
  }

  function startPuzzle(i) {
    index = i;
    var p = puzzles[i];
    customActive = true;
    showOnly('calculatorScreen');
    calcScreen.calcButtons = [];
    calcScreen.clearMoveHistory();
    calcScreen.level = i + 1;
    calcScreen.levelLabel = pack.title + ' · ' + (i + 1) + '/' + puzzles.length;
    calcScreen.storageKey = 'proto_bc_' + slug + '_' + difficulty + '_' + p.id;
    calcScreen.brokenKeys = p.brokenKeys.slice();
    calcScreen.target = p.target;
    calcScreen.extraKeys = (p.extraKeys || []).slice();
    calcScreen.score = 0;
    calcScreen.backTarget = 'protoPackScreen';
    calcScreen.onComplete = function () {
      refreshState();
      if (index + 1 < puzzles.length) startPuzzle(index + 1);
      else showPackScreen(true);
    };
    calcScreen.makeCalcButtons();
    calcScreen.makeBrokenKeys();
    refreshState();
    updateBanner();
  }

  function showPackScreen(finished) {
    customActive = false;
    refreshState();
    if (banner) banner.style.display = 'none';
    var el = document.getElementById('protoPackScreen');
    var done = puzzles.filter(function (p) {
      try { return localStorage.getItem('proto_bc_' + slug + '_' + difficulty + '_' + p.id) === 'true'; }
      catch (e) { return false; }
    }).length;
    var grid = puzzles.map(function (p, i) {
      var isDone = false;
      try { isDone = localStorage.getItem('proto_bc_' + slug + '_' + difficulty + '_' + p.id) === 'true'; } catch (e) {}
      return '<button data-puzzle="' + i + '" aria-label="' + esc(pack.title) + ' puzzle ' + (i + 1) +
        ' (' + esc(p.difficulty) + ')" style="width:76px;height:76px;border:none;border-radius:16px;' +
        'font-size:1.4rem;cursor:pointer;background:' + (isDone ? '#4caf50;color:#ffffff' : '#e0e0e0;color:#1a1a2e') +
        '">' + (i + 1) + '</button>';
    }).join('');
    el.innerHTML =
      '<div style="min-height:100vh;background:#f5f7fa;font-family:system-ui,sans-serif;padding:28px 18px;box-sizing:border-box;text-align:center">' +
      '<h1 style="margin:0 0 6px;color:#1a1a2e;overflow-wrap:anywhere">' + esc(pack.title) + '</h1>' +
      '<p style="margin:0 auto 6px;max-width:560px;color:#444;overflow-wrap:anywhere">' + renderMaths(pack.description || '') + '</p>' +
      (finished ? '<p style="font-size:1.2rem"><strong>Pack finished — well done!</strong></p>' : '') +
      '<p style="color:#6c757d">Puzzles completed: <strong>' + done + ' / ' + puzzles.length +
      '</strong> · each puzzle needs 3 different solutions</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:560px;margin:18px auto">' + grid + '</div>' +
      '<button id="protoOriginalBtn" style="padding:12px 22px;border:none;border-radius:999px;background:#4361ee;color:#ffffff;font-size:1rem;cursor:pointer;max-width:100%;white-space:normal;overflow-wrap:anywhere">Original game (all levels &amp; modes)</button>' +
      '</div>';
    showOnly('protoPackScreen');
    el.querySelectorAll('[data-puzzle]').forEach(function (btn) {
      btn.addEventListener('click', function () { startPuzzle(parseInt(btn.getAttribute('data-puzzle'), 10)); });
    });
    document.getElementById('protoOriginalBtn').addEventListener('click', function () {
      showOnly('homeScreen');
    });
  }

  // Attempts = presses of the original = key while a custom puzzle is live.
  document.addEventListener('click', function (ev) {
    if (!customActive) return;
    var btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (btn && btn.getAttribute('aria-label') === 'equals') {
      state.attempts += 1;
      setTimeout(function () { refreshState(); updateBanner(); }, 60);
    }
  }, true);
  // Keep state/banner fresh (stars, back navigation out of the pack, etc.).
  setInterval(function () {
    if (!pack) return;
    var calcVisible = document.getElementById('calculatorScreen').style.display !== 'none';
    if (customActive && !calcVisible) { customActive = false; if (banner) banner.style.display = 'none'; }
    refreshState();
    if (customActive) updateBanner();
  }, 1000);

  function waitForCalc(cb) {
    var tries = 0;
    (function check() {
      tries += 1;
      if (typeof calcScreen !== 'undefined' && calcScreen.makeCalcButtons &&
          document.querySelector('.phone-calc-wrap')) return cb();
      if (tries > 200) { hideLoading(); showOnly('homeScreen'); return; }
      setTimeout(check, 100);
    })();
  }

  var topicUrl = new URL('prototype/topics/' + slug + '.json', document.baseURI);
  fetch(topicUrl, { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      pack = data;
      state.title = pack.title || slug;
      var order = { easy: 0, medium: 1, hard: 2 };
      puzzles = (pack.puzzles || []).filter(function (p) {
        return difficulty === 'auto' || p.difficulty === difficulty;
      }).slice().sort(function (a, b) { return (order[a.difficulty] || 0) - (order[b.difficulty] || 0); });
      if (!puzzles.length) throw new Error('no puzzles');
      waitForCalc(function () { hideLoading(); startPuzzle(0); });
    })
    .catch(function () {
      // Unknown topic: fall back to the untouched original game, honestly.
      hideLoading();
      showOnly('homeScreen');
    });
})();

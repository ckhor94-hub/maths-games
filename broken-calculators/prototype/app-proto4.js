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
  var peakScore = {};   // puzzle id -> best stars (persisted per topic+difficulty)
  var solvedIds = {};   // puzzle id -> true once 3 stars reached (persisted)
  var foundExprs = {};  // puzzle id -> [correct expressions] (persisted, duplicate guard)
  var banner = null, echo = null, lastResult = '';
  var progressKey = 'proto_bc_progress_' + slug + '_' + difficulty;
  var restoredIndex = 0;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  // Restore solved/stars/attempts/position so a reload does not wipe progress.
  // Legacy per-puzzle keys (proto_bc_<slug>_<difficulty>_<id> === 'true') count too.
  function restoreProgress() {
    try {
      var saved = JSON.parse(lsGet(progressKey) || 'null');
      if (saved && typeof saved === 'object') {
        peakScore = saved.peakScore || {};
        solvedIds = saved.solvedIds || {};
        foundExprs = saved.foundExprs || {};
        state.attempts = saved.attempts | 0;
        restoredIndex = saved.index | 0;
      }
    } catch (e) {}
    puzzles.forEach(function (p) {
      if (lsGet('proto_bc_' + slug + '_' + difficulty + '_' + p.id) === 'true') {
        solvedIds[p.id] = true;
        peakScore[p.id] = Math.max(peakScore[p.id] || 0, 3);
      }
    });
  }
  var lastPersisted = '';
  function persistProgress() {
    var data = JSON.stringify({
      peakScore: peakScore, solvedIds: solvedIds, foundExprs: foundExprs,
      attempts: state.attempts, index: index
    });
    if (data === lastPersisted) return;
    lastPersisted = data;
    lsSet(progressKey, data);
  }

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
  // Human-readable version of the raw calculator string (Math.sqrt( -> √(, ** -> ^).
  function prettyExpr(expr) {
    return String(expr == null ? '' : expr)
      .replace(/Math\.sqrt\(/g, '√(').replace(/\*\*/g, '^')
      .replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−');
  }
  // High-contrast echo line directly above the display: the expression being
  // typed and, after =, its result — always readable (white on solid dark).
  function ensureEcho() {
    if (echo && document.body.contains(echo)) return echo;
    var wrap = document.querySelector('.phone-calc-wrap');
    if (!wrap) return null;
    echo = document.createElement('div');
    echo.id = 'protoEcho';
    echo.setAttribute('aria-live', 'polite');
    echo.style.cssText = 'flex:0 0 auto;margin:6px 16px 0;padding:8px 14px;border-radius:12px;' +
      'box-sizing:border-box;background:#000000;color:#ffffff;border:2px solid #48484a;' +
      'font-family:ui-monospace,Menlo,Consolas,monospace;font-size:1.15rem;font-weight:700;' +
      'text-align:right;line-height:1.3;min-height:2.6em;overflow-wrap:anywhere;word-break:break-all';
    var display = wrap.querySelector('.phone-calc-display-wrap');
    wrap.insertBefore(echo, display || null);
    return echo;
  }
  function updateEcho() {
    var e = ensureEcho();
    if (!e) return;
    e.style.display = customActive ? 'block' : 'none';
    if (!customActive) return;
    var input = document.querySelector('.phone-calc-display');
    var current = input ? input.value : '';
    if (input && !input.placeholder) input.placeholder = '0';
    e.innerHTML =
      '<div style="font-size:.72rem;font-weight:600;color:#aeaeb2;text-align:left">Your expression</div>' +
      '<div>' + esc(current ? prettyExpr(current) : '—') + '</div>' +
      (lastResult ? '<div style="color:#30d158">' + esc(lastResult) + '</div>' : '');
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
    if (pack) persistProgress();
  }

  function startPuzzle(i) {
    index = i;
    var p = puzzles[i];
    customActive = true;
    showOnly('calculatorScreen');
    calcScreen.calcButtons = [];
    calcScreen.clearMoveHistory();
    calcScreen.level = i + 1;
    // Short label only (pack title is in the banner): a long title made the
    // target wrap under the header on percentages-indices.
    calcScreen.levelLabel = 'Puzzle ' + (i + 1) + '/' + puzzles.length;
    calcScreen.storageKey = 'proto_bc_' + slug + '_' + difficulty + '_' + p.id;
    calcScreen.brokenKeys = p.brokenKeys.slice();
    calcScreen.target = p.target;
    calcScreen.extraKeys = (p.extraKeys || []).slice();
    // Restore stars + already-found expressions for this puzzle (reload-safe).
    calcScreen.score = Math.min(3, peakScore[p.id] || 0);
    calcScreen.moveHistory = (foundExprs[p.id] || []).slice();
    lastResult = calcScreen.score >= 3
      ? 'Already solved — 3 stars. Use Back to choose another puzzle.'
      : (calcScreen.score > 0 ? calcScreen.score + ' of 3 solutions found — keep going.' : '');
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
    updateEcho();
  }

  function showPackScreen(finished) {
    customActive = false;
    refreshState();
    if (banner) banner.style.display = 'none';
    if (echo) echo.style.display = 'none';
    var el = document.getElementById('protoPackScreen');
    var done = puzzles.filter(function (p) { return solvedIds[p.id]; }).length;
    var grid = puzzles.map(function (p, i) {
      var stars = Math.min(3, peakScore[p.id] || 0);
      var isDone = stars >= 3 || solvedIds[p.id];
      return '<button data-puzzle="' + i + '" aria-label="' + esc(pack.title) + ' puzzle ' + (i + 1) +
        ' (' + esc(p.difficulty) + '), ' + stars + ' of 3 stars" style="width:76px;height:76px;border:none;border-radius:16px;' +
        'font-size:1.4rem;cursor:pointer;background:' + (isDone ? '#4caf50;color:#ffffff' : '#e0e0e0;color:#1a1a2e') +
        '">' + (i + 1) + '<span style="display:block;font-size:.8rem">' +
        '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars) + '</span></button>';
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
  // Count on pointerdown (capture), NOT click: the 3rd correct press opens
  // the congrats overlay / advances, and its click was being lost, so
  // attempts undercounted by one. Also capture the expression + result for
  // the echo line and the persisted found-expressions list.
  document.addEventListener('pointerdown', function (ev) {
    if (!customActive || !puzzles[index]) return;
    var btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if (!btn) return;
    // Back from a custom puzzle must build the pack grid. The original
    // back() only un-hides #protoPackScreen, whose innerHTML is empty until
    // showPackScreen() runs — that was the blank white page. Intercept in
    // capture phase so the original handler never runs for custom puzzles.
    if (btn.classList.contains('phone-calc-back')) {
      ev.preventDefault();
      ev.stopPropagation();
      showPackScreen(false);
      return;
    }
    if (btn.getAttribute('aria-label') !== 'equals') return;
    state.attempts += 1;
    var input = document.querySelector('.phone-calc-display');
    var expr = input ? input.value : '';
    var scoreBefore = (typeof calcScreen !== 'undefined' && calcScreen.score) || 0;
    var puzzleId = puzzles[index].id;
    var target = puzzles[index].target;
    persistProgress();
    updateBanner();
    setTimeout(function () {
      var scoreAfter = (typeof calcScreen !== 'undefined' && calcScreen.score) || 0;
      var shown = input ? input.value : '';
      if (scoreAfter > scoreBefore && expr) {
        foundExprs[puzzleId] = foundExprs[puzzleId] || [];
        if (foundExprs[puzzleId].indexOf(expr) < 0) foundExprs[puzzleId].push(expr);
        lastResult = prettyExpr(expr) + ' = ' + target + '  ✓ star ' + scoreAfter + ' of 3';
      } else if (expr && shown !== '' && shown !== expr) {
        lastResult = prettyExpr(expr) + ' = ' + prettyExpr(shown) + '  — not the target, try again';
      } else if (expr) {
        lastResult = prettyExpr(expr) + '  — try a different expression';
      }
      refreshState();
      updateBanner();
      updateEcho();
    }, 80);
  }, true);
  // Keep state/banner/echo fresh (stars, typing, back navigation, etc.).
  setInterval(function () {
    if (!pack) return;
    var calcVisible = document.getElementById('calculatorScreen').style.display !== 'none';
    var packVisible = document.getElementById('protoPackScreen').style.display !== 'none';
    if (customActive && !calcVisible && packVisible) {
      // Safety net: anything that un-hides the pack screen without building
      // it (original back()) gets the real grid instead of a blank page.
      showPackScreen(false);
      return;
    }
    if (customActive && !calcVisible) {
      customActive = false;
      if (banner) banner.style.display = 'none';
      if (echo) echo.style.display = 'none';
    }
    refreshState();
    if (customActive) { updateBanner(); updateEcho(); }
  }, 500);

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
      restoreProgress();
      refreshState();
      waitForCalc(function () {
        hideLoading();
        // Resume where the student left off: first unsolved puzzle at or
        // after the saved position (wrapping), else the finished pack grid.
        var start = Math.min(Math.max(restoredIndex, 0), puzzles.length - 1);
        var resume = -1;
        for (var k = 0; k < puzzles.length; k++) {
          var cand = (start + k) % puzzles.length;
          if (!solvedIds[puzzles[cand].id]) { resume = cand; break; }
        }
        if (resume < 0) showPackScreen(true);
        else startPuzzle(resume);
      });
    })
    .catch(function () {
      // Unknown topic: fall back to the untouched original game, honestly.
      hideLoading();
      showOnly('homeScreen');
    });
})();

/* LLL Algebra live session tracking (prototype only) — v4.
   Active only when ?session=<code> is in the student link. No session = nothing sent.
   Writes to Calvin's existing Firebase Realtime Database (maths-quiz-game project)
   under game-sessions/lll-algebra/<code>/<studentId> via REST. No SDK, no apiKey needed.

   v4 fix (9 Dec 2026 audit): totals ACCUMULATE across topics. Each custom
   topic the student opens in this session keeps its own entry (levels
   solved, correct moves, answered moves) persisted in localStorage, so
   switching topic (e.g. Linear Equations -> Expanding Brackets) or
   reloading never wipes the other topic. The board row shows the combined
   total plus a per-topic breakdown (payload.topics). Legacy v3 counts
   (lll_algebra_session_counts_<session>_<slug>_<difficulty>) are picked
   up, so work done under v3 in another topic is recovered even before
   revisiting it. Levels solved per topic is the total custom levels
   cleared in that topic's prototype save (baseline subtraction was
   removed in v3 because it reported 0 on replay/rejoin), at least the
   solve events seen; peaks are kept so numbers never go backwards. */
(function () {
  var params = new URLSearchParams(location.search);
  var session = (params.get("session") || "").trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(session)) return;
  var DB = "https://maths-quiz-game-2fc9f-default-rtdb.asia-southeast1.firebasedatabase.app";
  var rawSlug = (params.get("topic") || "").toLowerCase();
  var slug = /^[a-z0-9][a-z0-9-]{0,63}$/.test(rawSlug) ? rawSlug : "linear-equations";
  var diff = ["auto", "easy", "medium", "hard"].indexOf(params.get("difficulty")) >= 0
    ? params.get("difficulty") : "auto";

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function num(v) { return (typeof v === "number" && isFinite(v) && v > 0) ? v : 0; }

  var nameKey = "lll_algebra_session_name_" + session;
  var idKey = "lll_algebra_session_id_" + session;
  var storeKey = "lll_algebra_session_topics_" + session;
  var legacyPrefix = "lll_algebra_session_counts_" + session + "_";
  var countKey = legacyPrefix + slug + "_" + diff;

  var studentId = lsGet(idKey);
  if (!studentId) {
    studentId = "s" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    lsSet(idKey, studentId);
  }

  function solvedCountFor(s) {
    try {
      var save = JSON.parse(lsGet("lll_algebra_proto_" + s + "_progress") || "null");
      if (save && save.levelProgress && typeof save.levelProgress === "object") {
        var prefix = "custom-" + s + "-";
        return Object.keys(save.levelProgress)
          .filter(function (id) { return id.indexOf(prefix) === 0 && save.levelProgress[id]; })
          .length;
      }
    } catch (e) {}
    return 0;
  }

  // Per-topic entries, persisted so a topic switch/reload keeps every topic.
  var store = { entries: {} };
  try {
    var parsed = JSON.parse(lsGet(storeKey) || "null");
    if (parsed && parsed.entries && typeof parsed.entries === "object") store = parsed;
  } catch (e) {}

  function entryFor(s) {
    var e = store.entries[s];
    if (!e || typeof e !== "object") {
      e = { levelsSolved: 0, correct: 0, answered: 0, solves: 0 };
      store.entries[s] = e;
    }
    e.levelsSolved = num(e.levelsSolved); e.correct = num(e.correct);
    e.answered = num(e.answered); e.solves = num(e.solves);
    return e;
  }

  // Recover v3 counts for every topic/difficulty already played this session.
  function scanLegacy() {
    var sums = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf(legacyPrefix) !== 0) continue;
        var rest = k.slice(legacyPrefix.length), cut = rest.lastIndexOf("_");
        if (cut < 1) continue;
        var s = rest.slice(0, cut), d = rest.slice(cut + 1);
        if (!/^[a-z0-9][a-z0-9-]*$/.test(s)) continue;
        if (["auto", "easy", "medium", "hard"].indexOf(d) < 0) continue;
        try {
          var c = JSON.parse(lsGet(k) || "null");
          if (!c) continue;
          var sum = sums[s] || (sums[s] = { correct: 0, answered: 0, solves: 0 });
          sum.correct += num(c.correct); sum.answered += num(c.answered);
          sum.solves += num(c.solves);
        } catch (err) {}
      }
    } catch (e) {}
    Object.keys(sums).forEach(function (s) {
      var e = entryFor(s), sum = sums[s];
      e.correct = Math.max(e.correct, sum.correct);
      e.answered = Math.max(e.answered, sum.answered);
      e.solves = Math.max(e.solves, sum.solves);
    });
  }

  // Current topic/difficulty counts still live in the v3 key, so v3 and v4
  // agree if a cached page mixes them; the entry peaks mirror them.
  var counts = { correct: 0, answered: 0, solves: 0 };
  try {
    var saved = JSON.parse(lsGet(countKey) || "null");
    if (saved && typeof saved.correct === "number" && typeof saved.answered === "number") {
      counts = { correct: saved.correct, answered: saved.answered, solves: saved.solves || 0 };
    }
  } catch (e) {}

  var name = lsGet(nameKey) || "";
  var lastSent = "", sending = false;
  var cur = { levelsSolved: 0, correct: 0, answered: 0, topics: {} };

  function detect() {
    scanLegacy();
    entryFor(slug);
    var topics = {}, total = { levelsSolved: 0, correct: 0, answered: 0 };
    Object.keys(store.entries).forEach(function (s) {
      if (!/^[a-z0-9][a-z0-9-]*$/.test(s)) return;
      var e = entryFor(s);
      e.levelsSolved = Math.max(e.levelsSolved, solvedCountFor(s), e.solves);
      topics[s] = { levelsSolved: e.levelsSolved, correct: e.correct, answered: e.answered };
      total.levelsSolved += e.levelsSolved;
      total.correct += e.correct;
      total.answered += e.answered;
    });
    lsSet(storeKey, JSON.stringify(store));
    cur = { levelsSolved: total.levelsSolved, correct: total.correct,
            answered: total.answered, topics: topics };
  }

  function payload() {
    return {
      name: name, game: "lll-algebra",
      levelsSolved: cur.levelsSolved,
      correct: cur.correct, answered: cur.answered,
      topic: slug, difficulty: diff, topics: cur.topics,
      updatedAt: Date.now()
    };
  }

  function send(force) {
    if (!name || sending) return;
    detect();
    var p = payload();
    var sig = JSON.stringify([p.name, p.levelsSolved, p.correct, p.answered, p.topic, p.topics]);
    if (!force && sig === lastSent) return;
    sending = true;
    fetch(DB + "/game-sessions/lll-algebra/" + encodeURIComponent(session) + "/" +
          encodeURIComponent(studentId) + ".json",
      { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p) })
      .then(function (r) { if (r.ok) { lastSent = sig; window.__lllTrackerError = null; } else { window.__lllTrackerError = r.status; badge(); } })
      .catch(function () {})
      .finally(function () { sending = false; });
  }

  function prettySlug(s) {
    return s.split("-").map(function (w) {
      return w ? w.charAt(0).toUpperCase() + w.slice(1) : w;
    }).join(" ");
  }

  function badge() {
    detect();
    var el = document.getElementById("lll-algebra-session-badge");
    if (!el) {
      el = document.createElement("div");
      el.id = "lll-algebra-session-badge";
      el.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:9999;background:rgba(0,0,0,.75);color:#ffffff;" +
        "font:600 13px system-ui,sans-serif;padding:6px 10px;border-radius:8px;pointer-events:none;" +
        "max-width:min(92vw,440px);overflow-wrap:anywhere;line-height:1.35";
      document.body.appendChild(el);
    }
    var parts = Object.keys(cur.topics).filter(function (s) {
      var t = cur.topics[s];
      return s === slug || t.levelsSolved > 0 || t.answered > 0;
    }).sort().map(function (s) {
      return prettySlug(s) + " " + cur.topics[s].levelsSolved;
    });
    el.textContent = name + " · " + session + " · " + cur.levelsSolved + " levels solved" +
      (parts.length > 1 ? " (" + parts.join(" · ") + ")" : "") +
      (window.__lllTrackerError ? " · ⚠ board connection problem (" + window.__lllTrackerError + ")" : "");
  }

  // Count move taps. The engine marks the correct button data-correct="1";
  // wrong taps retry the same step, so answered can exceed correct.
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("#choicesGrid .choice-btn") : null;
    if (!btn || btn.disabled) return;
    counts.answered++;
    if (btn.dataset.correct === "1") counts.correct++;
    lsSet(countKey, JSON.stringify(counts));
    if (name) { badge(); send(false); }
    // Engine saves levelProgress after this capture-phase handler; re-read
    // shortly after a correct move so a just-cleared level is counted/sent.
    if (btn.dataset.correct === "1") {
      [350, 1200].forEach(function (ms) {
        setTimeout(function () { if (name) { badge(); send(false); } }, ms);
      });
    }
  }, true);

  function askName() {
    var wrap = document.createElement("div");
    wrap.id = "lll-algebra-session-prompt";
    wrap.style.cssText = "position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px";
    wrap.innerHTML = '<div style="background:#ffffff;border-radius:12px;padding:24px;max-width:420px;width:100%;text-align:center;color:#111111;font-family:system-ui,sans-serif">' +
      '<h2 style="margin:0 0 8px">LLL Algebra — class session ' + session.replace(/[<>&"]/g, "") + "</h2>" +
      '<p style="margin:0 0 16px">Type your name so your teacher can see your levels solved live.</p>' +
      '<input id="lll-algebra-session-name" maxlength="40" autocomplete="off" placeholder="Your name" ' +
      'style="width:100%;box-sizing:border-box;padding:12px;font-size:18px;text-align:center;border-radius:8px;border:2px solid #111111">' +
      '<button id="lll-algebra-session-go" style="margin-top:14px;padding:12px 28px;font-size:18px;font-weight:700;border-radius:8px;border:0;background:#111111;color:#ffffff;cursor:pointer">Join session</button></div>';
    document.body.appendChild(wrap);
    var input = wrap.querySelector("#lll-algebra-session-name");
    function go() {
      var v = (input.value || "").trim().slice(0, 40);
      if (!v) { input.focus(); return; }
      name = v; lsSet(nameKey, name); wrap.remove(); badge(); send(true);
    }
    wrap.querySelector("#lll-algebra-session-go").addEventListener("click", go);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
    setTimeout(function () { input.focus(); }, 50);
  }

  function start() {
    detect();
    if (name) { badge(); send(true); } else { askName(); }
    // The prototype loader replaces <body> while booting, which can wipe the
    // prompt/badge; re-ask/recreate if they vanished and no name is set yet.
    var overlayWasVisible = false;
    setInterval(function () {
      var ov = document.getElementById("completeOverlay");
      var visible = !!(ov && !ov.hidden);
      if (visible && !overlayWasVisible) {
        counts.solves = (counts.solves || 0) + 1;
        lsSet(countKey, JSON.stringify(counts));
        if (name) { badge(); send(false); }
      }
      overlayWasVisible = visible;
      if (name) { badge(); send(false); }
      else if (!document.getElementById("lll-algebra-session-prompt")) askName();
    }, 1000);
    setInterval(function () { send(true); }, 30000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

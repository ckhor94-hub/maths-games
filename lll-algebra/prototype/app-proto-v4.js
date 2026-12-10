/* LLL Algebra prototype loader v4 (prototype/ only).
 *
 * The original game engine is the inline module in ../index.html plus the
 * ES modules beside it (../levels.js, ../strings.js, ...). This loader:
 *   1. fetches ../index.html and adopts its <head>/<body> markup,
 *   2. rewrites core/ asset paths to ../core/,
 *   3. loads ../core/theme.js and ../core/i18n.js (classic scripts),
 *   4. runs the original inline module with imports rewritten to ../,
 *      except levels.js, which is swapped for ./levels-proto-v1.js
 *      (original levels + one custom topic from topics/<slug>.json),
 *   5. applies the small anchored patches below (custom topic card/labels,
 *      prototype-only save keys, student-link routing, English only,
 *      custom-topic formula sheet entries).
 * A boot overlay covers the screen from before the original markup is
 * adopted until the game module has run, so there is no blank white flash
 * while the original files and topic JSON load.
 * Every patch anchor is asserted: if the original file changes shape, the
 * loader stops with a visible error instead of running a half-patched game.
 * Nothing here edits or replaces any original file.
 */
(function () {
  "use strict";

  var params = new URLSearchParams(location.search);
  var rawSlug = (params.get("topic") || "").toLowerCase();
  var slug = /^[a-z0-9][a-z0-9-]{0,63}$/.test(rawSlug) ? rawSlug : "linear-equations";

  function removeBootOverlay() {
    var ov = document.getElementById("protoBootOverlay");
    if (ov) { ov.style.opacity = "0"; setTimeout(function () { ov.remove(); }, 200); }
  }

  function fail(message) {
    removeBootOverlay();
    var el = document.getElementById("protoLoading");
    if (el) {
      el.innerHTML = "<h1>LLL Algebra</h1><p>Sorry — the prototype could not load (" +
        String(message).replace(/[<>&"]/g, "") +
        "). Try the <a href=\"../\">original game</a>.</p>";
    }
  }

  function patch(code, anchor, replacement) {
    var count = code.split(anchor).length - 1;
    if (count !== 1) {
      throw new Error("patch anchor found " + count + " times: " + anchor.slice(0, 60));
    }
    return code.replace(anchor, replacement);
  }

  function loadClassicScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("could not load " + src)); };
      document.head.appendChild(s);
    });
  }

  async function boot() {
    var res = await fetch(new URL("../index.html", location.href), { cache: "no-cache" });
    if (!res.ok) throw new Error("original index.html fetch " + res.status);
    var html = await res.text();

    var doc = new DOMParser().parseFromString(html, "text/html");

    // Extract scripts before adopting markup (innerHTML scripts don't run).
    var moduleCode = null;
    doc.querySelectorAll("script").forEach(function (s) {
      if (s.getAttribute("type") === "module") moduleCode = s.textContent;
      s.remove();
    });
    if (!moduleCode) throw new Error("original inline module not found");

    // Rewrite relative asset paths: core/... -> ../core/...
    doc.querySelectorAll("[src], [href]").forEach(function (el) {
      ["src", "href"].forEach(function (attr) {
        var v = el.getAttribute(attr);
        if (v && v.indexOf("core/") === 0) el.setAttribute(attr, "../" + v);
      });
    });

    // Adopt original head + body (styles, screens, overlays — everything).
    // Paint the page background first and cover it with an inline-styled
    // overlay (no stylesheet dependency) so the swap never flashes white.
    document.documentElement.style.background = "#f6f3ee";
    document.head.innerHTML = doc.head.innerHTML;
    document.body.innerHTML = doc.body.innerHTML;
    var bootOverlay = document.createElement("div");
    bootOverlay.id = "protoBootOverlay";
    bootOverlay.setAttribute("role", "status");
    bootOverlay.style.cssText = "position:fixed;inset:0;z-index:10001;display:flex;" +
      "align-items:center;justify-content:center;background:#f6f3ee;color:#1c2027;" +
      "font:600 18px system-ui,sans-serif;transition:opacity .2s ease";
    bootOverlay.textContent = "LLL Algebra — loading…";
    document.body.appendChild(bootOverlay);
    // Safety net: never trap the student behind the overlay if the module
    // fails to run; the normal path removes it as soon as the game starts.
    setTimeout(removeBootOverlay, 10000);
    document.documentElement.lang = doc.documentElement.lang || "en";

    // --- clipping audit (2026-12-09): prototype-only safety CSS ---
    // The original layout already caps/scrolls its overlays (complete, tip,
    // formula, settings, tutorial/intro) and auto-shrinks the equation to
    // fit its card. What it does not guard against is custom-topic content
    // longer than the built-ins: unbreakable math runs (.nowrap spans from
    // setMathText) in choices/hints/Chalky's bubble, grid/flex items whose
    // min-width:auto lets a long option widen the page, and a long Chalky
    // feedback line growing the controls row without limit. These rules
    // only bite when content would otherwise overflow; normal-length
    // content renders exactly as the original. Appended after the adopted
    // head so it wins equal-specificity ties against core/brand.css.
    var clipStyle = document.createElement("style");
    clipStyle.textContent = [
      ".choices > *, .choice-btn { min-width: 0; }",
      ".choice-btn { overflow-wrap: anywhere; }",
      ".choices .nowrap, .hint-text .nowrap, .buddy-bubble .nowrap,",
      ".complete-explanation .nowrap, .tut-speech .nowrap, .tip-text .nowrap",
      "  { white-space: normal; overflow-wrap: anywhere; }",
      ".buddy-bubble { min-width: 0; overflow-wrap: anywhere;",
      "  max-height: 40dvh; overflow-y: auto; overflow-x: hidden; }",
      ".buddy-bubble .frac { max-width: 100%; }",
      ".hint-text { max-width: 100%; overflow-wrap: anywhere; }",
      ".expand-prompt, .replay-banner, .replay-end-note, .intro-tip,",
      ".tut-speech, .tip-text { max-width: 100%; overflow-wrap: anywhere; }",
      ".complete-card, .tip-card, .formula-card, .settings-card,",
      ".achievements-modal-card { overflow-wrap: anywhere; }",
      ".equation-card { max-width: 100%; }",
      ".equation { max-width: 100%; overflow-x: auto; overflow-y: hidden; }",
      ".topic-card { min-width: 0; }",
      ".topic-card-sample, .topic-card-title, .topic-card-desc",
      "  { max-width: 100%; overflow-wrap: anywhere; }",
      ".play-level-label { min-width: 0; overflow-wrap: anywhere; text-align: right; }",
      ".play-header .back-btn { flex: none; }",
      ".achievement-toast { max-width: calc(100vw - 40px); overflow-wrap: anywhere; }"
    ].join("\n");
    document.head.appendChild(clipStyle);

    // Classic scripts the module depends on, in original order.
    await loadClassicScript(new URL("../core/theme.js", location.href).href);
    await loadClassicScript(new URL("../core/i18n.js", location.href).href);

    var code = moduleCode;

    // --- imports: levels via the prototype wrapper, everything else ../ ---
    code = patch(code,
      'import { LEVELS, LEVELS_BY_TOPIC_AND_DIFFICULTY, ACHIEVEMENTS, TIER_TIPS } from "./levels.js";',
      'import { LEVELS, LEVELS_BY_TOPIC_AND_DIFFICULTY, ACHIEVEMENTS, TIER_TIPS, CUSTOM_TOPIC, CUSTOM_LINK } from "' +
        new URL("./levels-proto-v3.js?v=3", location.href).href + '";');
    code = code.replace(/from "\.\/([a-z]+\.js)"/g, function (m, file) {
      return 'from "' + new URL("../" + file, location.href).href + '"';
    });

    // --- General/Extension tiers for custom topics (originals keep easy/medium/hard) ---
    code = patch(code,
      'const TIERS = ["easy", "medium", "hard"];',
      'const TIERS = ["easy", "medium", "hard", "general", "extension"];');
    code = patch(code,
      'const TIER_LABEL_KEYS = { easy: "tierEasy", medium: "tierMedium", hard: "tierHard" };',
      'const TIER_LABEL_KEYS = { easy: "tierEasy", medium: "tierMedium", hard: "tierHard", general: "tierGeneral", extension: "tierExtension" };');
    code = patch(code,
      'activeDifficulty = levelsFor(activeTopic, tier).length ? tier : "easy";',
      'activeDifficulty = levelsFor(activeTopic, tier).length ? tier : (TIERS.find(t => levelsFor(activeTopic, t).length) || "easy");');

    // --- custom topic strings, English only, custom formula sheet ---
    // The original is English-only with no language selector (2026-12-09);
    // force English even if an old Japanese choice is still stored.
    code = patch(code,
      'LLL_I18N.init(STRINGS);',
      [
        'if (CUSTOM_TOPIC) {',
        '  STRINGS.en = STRINGS.en || {};',
        '  STRINGS.en.customTopicTitle = CUSTOM_TOPIC.title;',
        '  STRINGS.en.customTopicTitleTutBody = CUSTOM_TOPIC.tutorialBody;',
        '  CUSTOM_TOPIC.tutorialTips.forEach(function (tip, i) {',
        '    STRINGS.en["customTopicTitleTutTip" + (i + 1)] = tip;',
        '  });',
        '  document.title = CUSTOM_TOPIC.title + " · LLL Algebra";',
        '  var CUSTOM_FORMULAS = {',
        '    "linear-equations": [',
        '      { name: "Undo in reverse order", formula: "Undo + and − first, then × and ÷", example: "2x + 5 = 17 → 2x = 12 → x = 6" },',
        '      { name: "Same to both sides", formula: "Do the same move to both sides", example: "x + 4 = 9 → x = 5" },',
        '      { name: "x on both sides", formula: "Collect the x terms on one side first", example: "3x + 2 = x + 10 → 2x + 2 = 10" },',
        '      { name: "Clearing fractions", formula: "Multiply both sides by the denominator", example: "{x}/{3} = 5 → x = 15" },',
        '      { name: "Check your answer", formula: "Put x back into the first equation", example: "x = 6: 2 × 6 + 5 = 17 ✓" }',
        '    ],',
        '    "expanding-brackets": [',
        '      { name: "Expand", formula: "a(b + c) = ab + ac", example: "3(x + 2) = 3x + 6" },',
        '      { name: "Minus outside", formula: "−(a + b) = −a − b", example: "−(x − 4) = −x + 4" },',
        '      { name: "Negative outside", formula: "Multiply every term, signs too", example: "−2(x − 3) = −2x + 6" },',
        '      { name: "Two brackets", formula: "(x + a)(x + b) = x² + (a + b)x + ab", example: "(x + 2)(x + 3) = x² + 5x + 6" },',
        '      { name: "Then collect or solve", formula: "Expand first, then collect like terms", example: "2(x + 3) + x = 3x + 6" }',
        '    ]',
        '  };',
        '  if (CUSTOM_FORMULAS[CUSTOM_TOPIC.slug]) {',
        '    TOPIC_FORMULAS[CUSTOM_TOPIC.key] = CUSTOM_FORMULAS[CUSTOM_TOPIC.slug];',
        '  }',
        '}',
        'STRINGS.en.tierGeneral = "General"; STRINGS.en.tierExtension = "Extension";',
        'try { localStorage.setItem("lll_lang", "en"); } catch (e) {}',
        'LLL_I18N.init(STRINGS);'
      ].join("\n  "));

    // --- prototype-only save keys (original progress is never touched) ---
    code = patch(code, '"lll_algebra_progress"',
      '"lll_algebra_proto_' + slug + '_progress"');
    code = patch(code, '"lll_algebra_tricky_announced"', '"lll_algebra_proto_tricky_announced"');
    code = patch(code, '"lll_algebra_chalky_tapped"', '"lll_algebra_proto_chalky_tapped"');
    code = patch(code, '"lll_algebra_intro_seen"', '"lll_algebra_proto_intro_seen"');
    code = patch(code, '"lll_algebra_tutorials_seen"',
      '"lll_algebra_proto_' + slug + '_tutorials_seen"');
    code = patch(code, '"lll_algebra_tier_tips_seen"',
      '"lll_algebra_proto_' + slug + '_tier_tips_seen"');
    code = patch(code, 'const RESET_PREFIX = "lll_algebra_";',
      'const RESET_PREFIX = "lll_algebra_proto_";');

    // --- single-band student links stay in their band ---
    // A student link serves only its General or Extension band; it ends
    // at that band's last custom level (no ramping into the other band).
    code = patch(code,
      "    const nextTier = TIERS[TIERS.indexOf(level.difficulty) + 1];",
      [
        "    if (CUSTOM_TOPIC && CUSTOM_LINK.requested",
        "        && level.topic === CUSTOM_TOPIC.key) return null;",
        "    const nextTier = TIERS[TIERS.indexOf(level.difficulty) + 1];"
      ].join("\n"));

    // --- register custom topic label/sample + home card ---
    code = patch(code,
      'sequence: "3, 7, 11, ..." };',
      [
        'sequence: "3, 7, 11, ..." };',
        '  if (CUSTOM_TOPIC) {',
        '    TOPIC_LABEL_KEYS[CUSTOM_TOPIC.key] = "customTopicTitle";',
        '    TOPIC_SAMPLES[CUSTOM_TOPIC.key] = CUSTOM_TOPIC.sample;',
        '    const card = document.createElement("button");',
        '    card.className = "topic-card";',
        '    card.dataset.topic = CUSTOM_TOPIC.key;',
        '    const sampleEl = document.createElement("span");',
        '    sampleEl.className = "topic-card-sample";',
        '    appendWithPowers(sampleEl, CUSTOM_TOPIC.sample, "-");',
        '    const titleEl = document.createElement("span");',
        '    titleEl.className = "topic-card-title";',
        '    titleEl.textContent = CUSTOM_TOPIC.title;',
        '    const descEl = document.createElement("span");',
        '    descEl.className = "topic-card-desc";',
        '    descEl.textContent = CUSTOM_TOPIC.description;',
        '    const progEl = document.createElement("span");',
        '    progEl.className = "topic-card-progress";',
        '    progEl.dataset.progress = CUSTOM_TOPIC.key;',
        '    progEl.innerHTML = \'<span class="topic-card-bar"><span class="topic-card-bar-fill"></span></span><span class="topic-card-count"></span>\';',
        '    card.append(sampleEl, titleEl, descEl, progEl);',
        '    $topicCards.appendChild(card);',
        '  }'
      ].join("\n"));

    // --- tutorial tips count for the custom topic ---
    code = patch(code,
      "sequence: 2 };",
      [
        "sequence: 2 };",
        "  if (CUSTOM_TOPIC) TUT_TIP_COUNT[CUSTOM_TOPIC.key] = CUSTOM_TOPIC.tutorialTips.length;"
      ].join("\n"));

    // --- student link: skip menus/intro, start at the custom set ---
    code = patch(code,
      "  onRoute();\n\n  let hasSeenIntro = false;",
      [
        "  if (CUSTOM_TOPIC && CUSTOM_LINK.requested && (!location.hash || location.hash === \"#home\")) {",
        "    const startTier = CUSTOM_LINK.difficulty;",
        "    const first = levelsFor(CUSTOM_TOPIC.key, startTier)[0];",
        "    if (first) history.replaceState(null, \"\", playHash(first));",
        "  }",
        "  onRoute();",
        "  var bootOv = document.getElementById(\"protoBootOverlay\");",
        "  if (bootOv) { bootOv.style.opacity = \"0\"; setTimeout(function () { bootOv.remove(); }, 200); }",
        "  if (CUSTOM_LINK.requested && !CUSTOM_TOPIC) {",
        "    const banner = document.createElement(\"div\");",
        "    banner.textContent = \"That topic could not be loaded — showing the original game instead.\";",
        "    banner.style.cssText = \"position:fixed;left:8px;right:8px;bottom:8px;z-index:9998;background:#7f1d1d;color:#fff;font:600 14px system-ui,sans-serif;padding:10px 14px;border-radius:10px;text-align:center\";",
        "    document.body.appendChild(banner);",
        "  }",
        "",
        "  let hasSeenIntro = false;"
      ].join("\n"));
    code = patch(code,
      "if (!hasSeenIntro) openIntro();",
      "if (!hasSeenIntro && !CUSTOM_LINK.requested) openIntro();");

    // Run the patched original module.
    var mod = document.createElement("script");
    mod.type = "module";
    mod.textContent = code;
    document.body.appendChild(mod);
  }

  boot().catch(function (e) { fail(e && e.message ? e.message : e); });
})();

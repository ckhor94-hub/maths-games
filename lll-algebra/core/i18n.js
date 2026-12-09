/* ============================================================
   LLL Algebra — core i18n engine
   Reused from lll-chem as-is — the engine itself is generic.
   Game-specific strings are passed in from index.html via
   LLL_I18N.init(toolStrings) and merged with these COMMON ones.
   English only (Calvin, 2026-12-09): there is no language selector.
   LLL_I18N.set("en") is kept for API compatibility; any other code is
   ignored, and a stored non-English choice falls back to English.
   ============================================================ */
(function (global) {
  "use strict";

  var LANGS = [
    { code: "en",      label: "English" }
  ];

  var COMMON = {
    "en": { dropHint: "or drop a file here", loading: "Loading\u2026", themeAria: "Toggle theme", chooseBtn: "Choose file", back: "Back", newTab: "New tab", backAria: "Back to upload", newTabAria: "Open in a new tab", langAria: "Language" }
  };

  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "lll_lang";

  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var dicts = {};
  var current = {};
  var selectEl = null;
  var onChangeCb = null;

  function apply(code) {
    var dict = dicts[code] || dicts[DEFAULT_LANG];
    current = dict;

    document.documentElement.lang = code;
    if (dict.brand) document.title = dict.brand;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[key] != null) el.setAttribute("aria-label", dict[key]);
    });

    if (selectEl) selectEl.value = code;
    safeSet(STORAGE_KEY, code);
    if (typeof onChangeCb === "function") onChangeCb(current, code);
  }

  function buildSwitcher(host) {
    var wrap = document.createElement("div");
    wrap.className = "lang-switch" + (host.getAttribute("data-fixed") === "true" ? " fixed" : "");
    wrap.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/>' +
      '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' +
      '</svg>';
    var sel = document.createElement("select");
    sel.setAttribute("data-i18n-aria", "langAria");
    sel.setAttribute("aria-label", "Language");
    LANGS.forEach(function (l) {
      var o = document.createElement("option");
      o.value = l.code;
      o.textContent = l.label;
      sel.appendChild(o);
    });
    sel.addEventListener("change", function (e) { apply(e.target.value); });
    wrap.appendChild(sel);
    host.appendChild(wrap);
    selectEl = sel;
  }

  var API = {
    langs: LANGS,
    t: function (key) { return current[key]; },
    lang: function () { return document.documentElement.lang; },
    // Switch the language from code; ignored for a language with no strings
    set: function (code) { if (dicts[code]) apply(code); },
    init: function (toolStrings, opts) {
      opts = opts || {};
      onChangeCb = opts.onChange || null;

      LANGS.forEach(function (l) {
        var c = l.code;
        var merged = {};
        var base = COMMON[c] || {};
        for (var k in base) merged[k] = base[k];
        var extra = (toolStrings && toolStrings[c]) || {};
        for (var k2 in extra) merged[k2] = extra[k2];
        dicts[c] = merged;
      });

      // English only: never build a language selector.
      if (opts.switcherHost && LANGS.length > 1) buildSwitcher(opts.switcherHost);

      var stored = safeGet(STORAGE_KEY);
      apply(stored && dicts[stored] ? stored : DEFAULT_LANG);
    }
  };

  global.LLL_I18N = API;
})(window);
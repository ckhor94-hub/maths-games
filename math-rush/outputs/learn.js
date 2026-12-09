(function () {
  'use strict';
  // English only (Calvin, 9 Dec 2026): no language selector, saved
  // non-English preferences are ignored.
  document.documentElement.lang = 'en';
  document.title = 'How to learn times tables — Math Rush';
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = 'Learn times tables with equal groups, anchor facts, doubling, worked examples, and spaced review.';
})();

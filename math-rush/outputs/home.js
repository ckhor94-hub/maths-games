(function () {
  'use strict';
  // English only (Calvin, 9 Dec 2026): no language selector, saved
  // non-English preferences are ignored.
  document.documentElement.lang = 'en';
  document.title = 'Math Rush — open-source maths training';
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = 'Math Rush — open-source maths training with a learning map, hints, and saved progress. Application source is available on GitHub under MIT.';

  // Restore the server's HttpOnly session without storing login credentials.
  (async () => {
    try {
      if (/\.github\.io$/.test(location.hostname)) return; // static hosting has no /api
      const response = await fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' });
      if (!response.ok || !(await response.json()).user) return;
      document.querySelectorAll('a[href="workspace.html#auth"]').forEach(link => {
        link.setAttribute('href', 'workspace.html#today');
        link.textContent = 'My workspace';
      });
    } catch (_) { /* Guest practice remains available offline and on static hosting. */ }
  })();
})();

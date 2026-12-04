(() => {
  'use strict';

  const page = document.currentScript.dataset.analyticsPage;
  if (!page || window.sideQuestsAnalytics || location.protocol !== 'https:') return;
  if (!['chipsncode.com', 'marzogh.github.io'].includes(location.hostname)) return;

  const endpoint = 'https://side-quests.goatcounter.com/count';
  const game = page.match(/^\/side-quests\/play\/([a-z0-9-]+)\/$/)?.[1];
  const actions = new Set(['new-game', 'save-import', 'game-complete', 'score-slip-export']);

  function count(path, event = false) {
    // Build the entire request from public paths and action names supplied by the site.
    try {
      const params = new URLSearchParams({ p: path });
      if (event) params.set('e', '1');
      fetch(`${endpoint}?${params}`, {
        mode: 'no-cors',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        cache: 'no-store',
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Gameplay and links also work when analytics is unavailable.
    }
  }

  window.sideQuestsAnalytics = {
    track(action) {
      if (game && actions.has(action)) count(`sq-${game}-${action}`, true);
    },
  };

  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[download][data-analytics-download]');
    const slug = link?.dataset.analyticsDownload;
    if (slug && /^[a-z0-9-]+$/.test(slug)) count(`sq-${slug}-download`, true);
  });

  count(page);
})();

(() => {
  const root = document.documentElement;
  const key = 'theme';
  const nextMode = { light: 'dark', dark: 'system', system: 'light' };
  const label = { light: 'Light', dark: 'Dark', system: 'System' };
  const explicitTheme = mode => mode === 'light' || mode === 'dark';
  let toggle;

  function readTheme() {
    try {
      const saved = localStorage.getItem(key);
      return explicitTheme(saved) ? saved : 'system';
    } catch {
      return 'system';
    }
  }

  function applyTheme(mode) {
    if (explicitTheme(mode)) {
      root.dataset.theme = mode;
    } else {
      delete root.dataset.theme;
    }
    if (toggle) {
      toggle.dataset.mode = mode;
      const text = `Appearance: ${label[mode]}. Switch to ${label[nextMode[mode]]}`;
      toggle.setAttribute('aria-label', text);
      toggle.title = text;
    }
  }

  function positionNav() {
    const nav = document.querySelector('.chips-header .main-nav');
    const current = nav?.querySelector('[aria-current="page"]');
    if (!current || nav.scrollWidth <= nav.clientWidth) return;

    const offset = current.getBoundingClientRect().left - nav.getBoundingClientRect().left;
    nav.scrollLeft += offset - (nav.clientWidth - current.offsetWidth) / 2;
  }

  applyTheme(readTheme());

  window.addEventListener('storage', event => {
    if (event.storageArea === localStorage && (event.key === key || event.key === null)) {
      applyTheme(readTheme());
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) applyTheme(readTheme());
  });

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme-toggle');
    applyTheme(readTheme());
    toggle.addEventListener('click', () => {
      const mode = nextMode[toggle.dataset.mode];
      applyTheme(mode);
      try {
        if (explicitTheme(mode)) {
          localStorage.setItem(key, mode);
        } else {
          localStorage.removeItem(key);
        }
      } catch {
        // The control still applies the theme when browser storage is unavailable.
      }
    });

    const grid = document.querySelector('.games');
    if (grid) {
      const games = Array.from(grid.children);
      for (let index = games.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [games[index], games[other]] = [games[other], games[index]];
      }
      grid.append(...games);
    }

    positionNav();
    document.fonts?.ready.then(positionNav);
    window.addEventListener('resize', positionNav, { passive: true });
  });
})();

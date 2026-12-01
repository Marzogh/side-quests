(() => {
  const root = document.documentElement;
  const key = 'theme';
  const explicitTheme = mode => mode === 'light' || mode === 'dark';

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
    document.querySelectorAll('.appearance [data-mode]').forEach(control => {
      control.setAttribute('aria-pressed', String(control.dataset.mode === mode));
    });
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
    applyTheme(readTheme());
    document.querySelectorAll('.appearance [data-mode]').forEach(control => {
      control.addEventListener('click', () => {
        const mode = control.dataset.mode;
        applyTheme(mode);
        try {
          if (explicitTheme(mode)) {
            localStorage.setItem(key, mode);
          } else {
            localStorage.removeItem(key);
          }
        } catch {
          // The controls still apply the theme when browser storage is unavailable.
        }
      });
    });

    const grid = document.querySelector('.games');
    const games = Array.from(grid.children);
    for (let index = games.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [games[index], games[other]] = [games[other], games[index]];
    }
    grid.append(...games);
  });
})();

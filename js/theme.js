(function () {
  var KEY = 'dygital-theme';

  var sunSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  var moonSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>';

  function getStored() {
    return localStorage.getItem(KEY);
  }

  function getPreferred() {
    var stored = getStored();
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function isDark() {
    return (document.documentElement.getAttribute('data-theme') || getPreferred()) === 'dark';
  }

  function updateToggleButtons() {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      var dark = isDark();
      btn.innerHTML = dark ? sunSvg : moonSvg;
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', dark ? 'Light mode' : 'Dark mode');
    });

    document.querySelectorAll('[data-theme-label]').forEach(function (el) {
      el.textContent = isDark() ? 'Dark' : 'Light';
    });

    document.querySelectorAll('.theme-pill').forEach(function (pill) {
      var mode = pill.getAttribute('data-theme-pill');
      var stored = getStored();
      var active = mode === 'system' ? !stored : stored === mode;
      pill.classList.toggle('active', active);
    });
  }

  function apply(theme, persist) {
    if (theme === 'system') {
      if (persist !== false) localStorage.removeItem(KEY);
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } else if (persist !== false) {
      localStorage.setItem(KEY, theme);
    }
    document.documentElement.setAttribute('data-theme', theme);
    updateToggleButtons();
  }

  function toggle() {
    apply(isDark() ? 'light' : 'dark');
  }

  apply(getPreferred(), false);

  document.addEventListener('click', function (e) {
    var toggleBtn = e.target.closest('[data-theme-toggle]');
    if (toggleBtn) {
      e.preventDefault();
      toggle();
      return;
    }
    var pill = e.target.closest('[data-theme-pill]');
    if (pill) {
      e.preventDefault();
      apply(pill.getAttribute('data-theme-pill'));
    }
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
    if (!getStored()) apply(getPreferred(), false);
  });

  function createToggle(extraClass) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle' + (extraClass ? ' ' + extraClass : '');
    btn.setAttribute('data-theme-toggle', '');
    return btn;
  }

  function injectToggles() {
    var topbar = document.querySelector('.topbar-right');
    if (topbar && !topbar.querySelector('[data-theme-toggle]')) {
      topbar.insertBefore(createToggle(), topbar.firstChild);
    }

    if (document.querySelector('.auth-page') && !document.querySelector('.theme-toggle-auth')) {
      document.body.appendChild(createToggle('theme-toggle-auth'));
    }

    var quizTop = document.querySelector('.quiz-topbar > div:last-child');
    if (quizTop && !quizTop.querySelector('[data-theme-toggle]')) {
      quizTop.insertBefore(createToggle(), quizTop.firstChild);
    }

    updateToggleButtons();
  }

  window.DygitalTheme = { toggle: toggle, apply: apply, get: getPreferred, isDark: isDark, refresh: updateToggleButtons };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectToggles);
  } else {
    injectToggles();
  }
})();

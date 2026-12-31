// Loaded in <head> without defer so the theme is set before first paint.
// It must not edit the page body until React has hydrated it.
(() => {
  const KEY = 'colift-theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');

  function stored() {
    try {
      const value = localStorage.getItem(KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  let ready = false;

  function syncControls() {
    if (!ready) return;
    const dark = root.dataset.theme === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.title = label;
    });
    // "logo-dark" is the dark-ink artwork used on light backgrounds.
    document.querySelectorAll('.brand-logo').forEach(logo => {
      logo.src = `/brand/colift-logo-${dark ? 'white' : 'dark'}.png`;
    });
  }

  function apply(theme) {
    root.dataset.theme = theme;
    syncControls();
    window.dispatchEvent(new Event('themechange'));
  }

  apply(stored() ?? (system.matches ? 'dark' : 'light'));

  // Sent by LegacyDashboard once the page shell is hydrated.
  window.addEventListener('coliftready', () => {
    ready = true;
    syncControls();
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('[data-theme-toggle]')) return;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Storage can be unavailable; the choice then lasts until reload.
    }
    apply(next);
  });

  // Follow the OS setting until the user picks a theme.
  system.addEventListener('change', event => {
    if (!stored()) apply(event.matches ? 'dark' : 'light');
  });

  // Keep other open tabs in step.
  window.addEventListener('storage', event => {
    if (event.key === KEY) apply(stored() ?? (system.matches ? 'dark' : 'light'));
  });
})();

'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { THEME_KEY } from './theme';

export type Theme = 'light' | 'dark';

const read = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

function stored(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

let running: ViewTransition | null = null;

/** Changes the theme as a diagonal wipe from the top right, or at once where that isn't possible or wanted. */
function show(theme: Theme) {
  const root = document.documentElement;
  if (root.dataset.theme === theme) return;
  // While this class is on, nothing fades by itself, so the whole page changes together.
  root.classList.add('theme-wipe');
  const change = () => {
    root.dataset.theme = theme;
  };
  if (!document.startViewTransition || document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    change();
    // Reading a style applies the new colours before fades are allowed again.
    void getComputedStyle(root).color;
    root.classList.remove('theme-wipe');
    return;
  }
  const transition = document.startViewTransition(change);
  running = transition;
  // A second click cuts the first wipe short; the theme still changes.
  transition.ready.catch(() => {});
  void transition.finished.finally(() => {
    if (running === transition) root.classList.remove('theme-wipe');
  });
}

/** The current theme, read from <html data-theme>. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => 'light');
}

export function useToggleTheme() {
  return useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    show(next);
  }, []);
}

/** Follows the OS setting until a theme is picked, and keeps tabs in step. Mount once. */
export function useThemeSync() {
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      show(stored() ?? (system.matches ? 'dark' : 'light'));
    };
    const onStorage = (event: StorageEvent) => event.key === THEME_KEY && sync();
    system.addEventListener('change', sync);
    window.addEventListener('storage', onStorage);
    return () => {
      system.removeEventListener('change', sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);
}

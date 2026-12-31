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
    document.documentElement.dataset.theme = next;
  }, []);
}

/** Follows the OS setting until a theme is picked, and keeps tabs in step. Mount once. */
export function useThemeSync() {
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      document.documentElement.dataset.theme = stored() ?? (system.matches ? 'dark' : 'light');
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

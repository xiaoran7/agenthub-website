import { useCallback, useEffect, useState } from 'react';
import type { ThemeMode } from '../types/content';

const STORAGE_KEY = 'color-scheme';

function readActiveScheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light';
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute('content');
  if (content === 'dark') return 'dark';
  if (content === 'light') return 'light';
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applySchemeMeta(value: 'light' | 'dark' | 'light dark'): void {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', value);
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    setTheme(readActiveScheme());
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: ThemeMode = current === 'light' ? 'dark' : 'light';
      applySchemeMeta(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage blocked: scheme still applies cleanly to the current page
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const value = event.newValue;
      if (value === 'dark' || value === 'light' || value === 'light dark') {
        applySchemeMeta(value);
        setTheme(readActiveScheme());
      } else if (value === null) {
        applySchemeMeta('light');
        setTheme('light');
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return { theme, toggleTheme };
}

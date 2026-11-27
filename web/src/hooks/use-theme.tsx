import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Colors, type ThemePreference } from '@/constants/theme';

const STORAGE_KEY = 'stageflow_theme_preference';

interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: 'dark' | 'light';
  setPreference: (next: ThemePreference) => void;
  cyclePreference: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemTheme(): 'dark' | 'light' {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'DARK' || saved === 'LIGHT' || saved === 'SYSTEM') {
      return saved;
    }
    return 'DARK';
  });

  const [systemTheme, setSystemTheme] = useState<'dark' | 'light'>(getSystemTheme);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'light' : 'dark');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const resolvedTheme: 'dark' | 'light' =
    preference === 'SYSTEM' ? systemTheme : preference === 'LIGHT' ? 'light' : 'dark';

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', preference.toLowerCase());

    const metaTheme = document.querySelector('meta[name="theme-color"]:not([media])');
    const bgColor = Colors[resolvedTheme].background;
    if (metaTheme) {
      metaTheme.setAttribute('content', bgColor);
    } else {
      const created = document.createElement('meta');
      created.name = 'theme-color';
      created.content = bgColor;
      document.head.appendChild(created);
    }
  }, [preference, resolvedTheme]);

  const setPreference = (next: ThemePreference) => {
    localStorage.setItem(STORAGE_KEY, next);
    setPreferenceState(next);
  };

  const cyclePreference = () => {
    const order: ThemePreference[] = ['DARK', 'LIGHT', 'SYSTEM'];
    const next = order[(order.indexOf(preference) + 1) % order.length];
    setPreference(next);
  };

  return (
    <ThemeContext.Provider value={{ preference, resolvedTheme, setPreference, cyclePreference }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  }
  return ctx;
}

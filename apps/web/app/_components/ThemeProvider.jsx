'use client';

import { useCallback, useEffect, useState } from 'react';
import { AvatarVariantContext } from '@/app/_lib/avatarContext';
import { setThemeAction } from '@/app/_actions/theme';

export default function ThemeProvider({ initialTheme, children }) {
  const [theme, setTheme] = useState(initialTheme);

  // Keep <html> data-* attributes in sync when theme changes client-side.
  useEffect(() => {
    const r = document.documentElement;
    r.setAttribute('data-theme', theme.theme);
    r.setAttribute('data-typo', theme.typo);
    r.setAttribute('data-borders', theme.borders);
    r.setAttribute('data-density', theme.density);
    r.style.setProperty('--user-accent', theme.accent);
  }, [theme.theme, theme.typo, theme.borders, theme.density, theme.accent]);

  const updateTheme = useCallback((patch) => {
    setTheme((prev) => ({ ...prev, ...patch }));
    setThemeAction(patch).catch(() => {});
  }, []);

  return (
    <AvatarVariantContext.Provider value={theme.avatar}>
      <ThemeStateProvider theme={theme} updateTheme={updateTheme}>
        {children}
      </ThemeStateProvider>
    </AvatarVariantContext.Provider>
  );
}

import { createContext, useContext } from 'react';
const ThemeStateContext = createContext({ theme: null, updateTheme: () => {} });
function ThemeStateProvider({ theme, updateTheme, children }) {
  return (
    <ThemeStateContext.Provider value={{ theme, updateTheme }}>
      {children}
    </ThemeStateContext.Provider>
  );
}
export function useTheme() {
  return useContext(ThemeStateContext);
}

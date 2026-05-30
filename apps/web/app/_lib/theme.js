import { cookies } from 'next/headers';

export const THEME_COOKIE = 'unerror_theme';

export const DEFAULTS = {
  theme: 'dark',          // modern | dark | retro | crt
  accent: '#34d058',
  typo: 'sans',           // sans | serif | mono
  borders: 'flat',        // flat | soft | skeu
  density: 'compact',     // cozy | compact
  avatar: 'pixel',        // round | block | pixel
};

export function readTheme() {
  const c = cookies().get(THEME_COOKIE)?.value;
  if (!c) return DEFAULTS;
  try {
    return { ...DEFAULTS, ...JSON.parse(c) };
  } catch {
    return DEFAULTS;
  }
}

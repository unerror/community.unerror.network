'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { THEME_COOKIE, DEFAULTS } from '@/app/_lib/theme';

export async function setThemeAction(patch) {
  const store = cookies();
  let current = DEFAULTS;
  try {
    const raw = store.get(THEME_COOKIE)?.value;
    if (raw) current = { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {}
  const next = { ...current, ...patch };
  store.set(THEME_COOKIE, JSON.stringify(next), {
    httpOnly: false,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  });
  revalidatePath('/', 'layout');
  return next;
}

'use client';

import { createContext, useContext } from 'react';

export const AvatarVariantContext = createContext('round');

export function useAvatarVariant() {
  return useContext(AvatarVariantContext);
}

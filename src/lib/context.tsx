import { createContext, useContext } from 'react';
import type { Dict } from '../i18n/index.ts';
import type { Lang, Page } from '../data/site.ts';

export interface SiteContext {
  lang: Lang;
  page: Page;
  t: Dict;
}

const Ctx = createContext<SiteContext | null>(null);
export const SiteProvider = Ctx.Provider;

export function useSite(): SiteContext {
  const value = useContext(Ctx);
  if (!value) throw new Error('useSite() outside of <SiteProvider>');
  return value;
}

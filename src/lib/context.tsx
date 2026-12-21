import { createContext, useContext } from 'react';
import type { Dict } from '../i18n/index.ts';
import type { Lang, Page } from '../data/site.ts';
import type { ReleaseNotes } from '../data/releases.ts';

export interface SiteContext {
  lang: Lang;
  page: Page;
  t: Dict;
  /** Release notes of the page's language (What's new page). */
  notes: ReleaseNotes;
  /** Target of the language links; defaults to the same page in that language. The shared header and
   * footer (scripts/export-shared.ts) put a placeholder here that the account server fills in. */
  langHref?: (lang: Lang) => string;
}

const Ctx = createContext<SiteContext | null>(null);
export const SiteProvider = Ctx.Provider;

export function useSite(): SiteContext {
  const value = useContext(Ctx);
  if (!value) throw new Error('useSite() outside of <SiteProvider>');
  return value;
}

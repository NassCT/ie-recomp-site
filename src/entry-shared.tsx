// Shared-chrome entry (built with `vite build --ssr`, used by scripts/export-shared.ts): renders the
// site's own header and footer components, in every language, for the account server's pages
// (api.ierecomp.com), so those pages show exactly the same navigation, language menu and footer.
import { renderToStaticMarkup } from 'react-dom/server';
import { Footer, Header } from './components/Layout.tsx';
import { SiteProvider } from './lib/context.tsx';
import { DICTS } from './i18n/all.ts';
import { LANGS, type Lang } from './data/site.ts';

export { LANGS };
export { SITE_URL } from './lib/site-url.ts';

/** Placeholder put in every language link; the server replaces it with its own address for `lang`. */
export const langPlaceholder = (lang: Lang) => `@@LANG_HREF_${lang}@@`;

export function renderChrome(lang: Lang): { header: string; footer: string } {
  const t = DICTS[lang];
  // 'legal' is not in the main navigation, so no menu item is marked as the current page.
  const ctx = { lang, page: 'legal' as const, t, notes: {}, langHref: langPlaceholder };
  const wrap = (node: React.ReactNode) => renderToStaticMarkup(<SiteProvider value={ctx}>{node}</SiteProvider>);
  return {
    header: wrap(<><a className="skip" href="#main">{t.ui.skipToContent}</a><Header /></>),
    footer: wrap(<Footer />),
  };
}

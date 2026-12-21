// Prerender entry (built with `vite build --ssr`): renders any page of any language to HTML.
import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import { App } from './App.tsx';
import { DICTS } from './i18n/all.ts';
import { NotFound } from './pages/NotFound.tsx';
import { NOTES } from './data/notes/index.ts';

export { renderHead, renderNotFoundHead } from './head.ts';
export { LANGS, PAGES, LANG_INFO, LINKS, GAMES } from './data/site.ts';
export { absUrl, pagePath, SITE_URL, BASE, LAUNCHER_VERSION } from './lib/site-url.ts';
export { DICTS };

import type { Lang, Page } from './data/site.ts';

export function renderPage(lang: Lang, page: Page): string {
  return renderToString(<App lang={lang} page={page} t={DICTS[lang]} notes={NOTES[lang]} />);
}

export function renderNotFound(): string {
  return renderToStaticMarkup(<NotFound />);
}

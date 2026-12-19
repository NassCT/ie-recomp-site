// Where the site lives. SITE_URL (build-time env, see vite.config.ts) gives the absolute origin used
// by canonical links, hreflang, the sitemap and Open Graph; its path is also Vite's base path.
import { DEFAULT_LANG, PAGE_SLUG, type Lang, type Page } from '../data/site.ts';

declare const __SITE_URL__: string;
declare const __LAUNCHER_VERSION__: string;

/** Absolute site URL, always ending with '/'. */
export const SITE_URL: string = __SITE_URL__;
/** Version of the launcher shown on the download page. */
export const LAUNCHER_VERSION: string = __LAUNCHER_VERSION__;
/** Base path of the site ('/' on a custom domain, '/repo/' on a GitHub project page). */
export const BASE: string = new URL(SITE_URL).pathname;

/** Path of a page relative to the site root: '', 'fr/', 'fr/games/'… */
export function pagePath(lang: Lang, page: Page): string {
  return (lang === DEFAULT_LANG ? '' : `${lang}/`) + PAGE_SLUG[page];
}

/** Link to a page inside the site (root-relative, with the base path). */
export function href(lang: Lang, page: Page, hash = ''): string {
  return BASE + pagePath(lang, page) + (hash ? `#${hash}` : '');
}

/** Absolute URL of a page, for canonical and hreflang links. */
export function absUrl(lang: Lang, page: Page): string {
  return SITE_URL + pagePath(lang, page);
}

/** Root-relative URL of a static asset in public/. */
export function asset(path: string): string {
  return BASE + path.replace(/^\//, '');
}

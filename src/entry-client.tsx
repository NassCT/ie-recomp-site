// Browser entry: hydrates the prerendered page with the dictionary of its language only.
// During `npm run dev` the page is not prerendered, so it is rendered from the address instead.
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { prepare, type Dict } from './i18n/index.ts';
import { BASE } from './lib/site-url.ts';
import { DEFAULT_LANG, LANGS, PAGES, PAGE_SLUG, type Lang, type Page } from './data/site.ts';
import type { ReleaseNotes } from './data/releases.ts';
import { DRAFT_NOTES } from './data/drafts.ts'; // dropped from the bundle while the switches are off
import { applyNext, type NextTexts } from './i18n/next.ts';
import './styles/main.css';

// Only the page's language is downloaded.
const loaders: Record<Lang, () => Promise<{ default: Dict }>> = {
  en: () => import('./i18n/en.ts'),
  fr: () => import('./i18n/fr.ts'),
  it: () => import('./i18n/it.ts'),
  ja: () => import('./i18n/ja.ts'),
  es: () => import('./i18n/es.ts'),
  de: () => import('./i18n/de.ts'),
};
// Release notes are only needed on the What's new page.
const noteLoaders: Record<Lang, () => Promise<{ default: ReleaseNotes }>> = {
  en: () => import('./data/notes/en.ts'),
  fr: () => import('./data/notes/fr.ts'),
  it: () => import('./data/notes/it.ts'),
  ja: () => import('./data/notes/ja.ts'),
  es: () => import('./data/notes/es.ts'),
  de: () => import('./data/notes/de.ts'),
};

// Texts that change with the next release, only downloaded once its switch is on.
// The defines are used directly: a build with both switches off then has no chunk for them at all.
declare const __NEXT_DESKTOP__: boolean;
declare const __NEXT_IE3__: boolean;
const nextLoaders: Record<Lang, () => Promise<{ default: NextTexts }>> | null = __NEXT_DESKTOP__ || __NEXT_IE3__
  ? {
      en: () => import('./i18n/next/en.ts'),
      fr: () => import('./i18n/next/fr.ts'),
      it: () => import('./i18n/next/it.ts'),
      ja: () => import('./i18n/next/ja.ts'),
      es: () => import('./i18n/next/es.ts'),
      de: () => import('./i18n/next/de.ts'),
    }
  : null;

async function loadDict(lang: Lang): Promise<Dict> {
  const dict = (await loaders[lang]()).default;
  if (!nextLoaders) return dict;
  const next = applyNext(dict, (await nextLoaders[lang]()).default, { desktop: __NEXT_DESKTOP__, ie3: __NEXT_IE3__ });
  return __NEXT_DESKTOP__ && __NEXT_IE3__ ? (await import('./i18n/released.ts')).applyReleased(next, lang) : next;
}

async function loadNotes(lang: Lang): Promise<ReleaseNotes> {
  const notes = (await noteLoaders[lang]()).default;
  if (!(__NEXT_DESKTOP__ || __NEXT_IE3__)) return notes; // nothing of the next release is built
  return { ...DRAFT_NOTES[lang], ...notes };
}

function fromAddress(): { lang: Lang; page: Page } {
  const parts = location.pathname.slice(BASE.length).split('/').filter(Boolean);
  const lang = (LANGS as readonly string[]).includes(parts[0]) ? (parts.shift() as Lang) : DEFAULT_LANG;
  const page = PAGES.find((p) => PAGE_SLUG[p] === parts.map((s) => `${s}/`).join('')) ?? 'home';
  return { lang, page };
}

async function start() {
  // Controls that only work with JavaScript (filters, search, copy, scene tabs) are hidden until now.
  document.documentElement.classList.add('js');
  // Printed pages show every answer, not only the ones left open; they close again afterwards.
  // (browsers may fire beforeprint more than once for one print: only the first call finds closed ones)
  let opened: HTMLDetailsElement[] = [];
  addEventListener('beforeprint', () => {
    document.querySelectorAll<HTMLDetailsElement>('.qa details:not([open])').forEach((d) => {
      d.open = true;
      opened.push(d);
    });
  });
  addEventListener('afterprint', () => {
    opened.forEach((d) => { d.open = false; });
    opened = [];
  });
  const root = document.getElementById('root');
  if (!root) return;
  const prerendered = root.hasChildNodes();
  const { lang, page } = prerendered
    ? { lang: document.documentElement.lang as Lang, page: root.dataset.page as Page }
    : fromAddress();
  if (!PAGES.includes(page)) return; // the 404 page has nothing to hydrate
  const [dict, notes] = await Promise.all([
    loadDict(lang),
    page === 'news' ? loadNotes(lang) : Promise.resolve({}),
  ]);
  const t = prepare(lang, dict);
  const app = <App lang={lang} page={page} t={t} notes={notes} />;
  if (prerendered) hydrateRoot(root, app);
  else {
    document.documentElement.lang = lang;
    createRoot(root).render(app);
  }
}

void start();

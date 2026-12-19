// Browser entry: hydrates the prerendered page with the dictionary of its language only.
// During `npm run dev` the page is not prerendered, so it is rendered from the address instead.
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { prepare, type Dict } from './i18n/index.ts';
import { BASE } from './lib/site-url.ts';
import { DEFAULT_LANG, LANGS, PAGES, PAGE_SLUG, type Lang, type Page } from './data/site.ts';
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

function fromAddress(): { lang: Lang; page: Page } {
  const parts = location.pathname.slice(BASE.length).split('/').filter(Boolean);
  const lang = (LANGS as readonly string[]).includes(parts[0]) ? (parts.shift() as Lang) : DEFAULT_LANG;
  const page = PAGES.find((p) => PAGE_SLUG[p] === (parts[0] ? `${parts[0]}/` : '')) ?? 'home';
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
  const t = prepare(lang, (await loaders[lang]()).default);
  const app = <App lang={lang} page={page} t={t} />;
  if (prerendered) hydrateRoot(root, app);
  else {
    document.documentElement.lang = lang;
    createRoot(root).render(app);
  }
}

void start();

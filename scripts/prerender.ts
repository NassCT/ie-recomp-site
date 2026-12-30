// Writes one real HTML file per page and language (dist/index.html, dist/fr/games/index.html…),
// plus 404.html, sitemap.xml, robots.txt and llms.txt. Runs after `vite build` and `vite build --ssr`.
//
// Optional environment variables (set them as repository variables for the deploy workflow):
//   SITE_URL                  absolute address of the site (default https://ierecomp.com/)
//   GOOGLE_SITE_VERIFICATION  content of <meta name="google-site-verification">
//   BING_SITE_VERIFICATION    content of <meta name="msvalidate.01">
//   INDEXNOW_KEY              IndexNow key, written to /<key>.txt
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'build-ssr');

type Lang = 'en' | 'fr' | 'it' | 'ja' | 'es' | 'de';
type Page = 'home' | 'games' | 'ie1' | 'ie2' | 'ie3' | 'compat' | 'news' | 'download' | 'guide' | 'mods' | 'faq' | 'discord' | 'legal';

interface Ssr {
  LANGS: readonly Lang[];
  PAGES: readonly Page[];
  SITE_URL: string;
  BASE: string;
  LINKS: Record<string, string>;
  DICTS: Record<Lang, { seo: Record<string, { title: string; description: string }>; nav: Record<string, string> }>;
  renderPage(lang: Lang, page: Page): string;
  renderNotFound(): string;
  renderHead(lang: Lang, page: Page, opts: { googleVerification?: string; bingVerification?: string }): string;
  renderNotFoundHead(): string;
  absUrl(lang: Lang, page: Page): string;
  pagePath(lang: Lang, page: Page): string;
}

const ssr = (await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)) as Ssr;
const template = await readFile(join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(join(dist, '.vite', 'manifest.json'), 'utf8')) as Record<string, { file: string }>;

const opts = {
  googleVerification: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  bingVerification: process.env.BING_SITE_VERIFICATION?.trim() || undefined,
};

function document(lang: string, page: string, head: string, body: string, hydrate: boolean, preload = ''): string {
  let html = template
    .replace('<html lang="en" dir="ltr">', `<html lang="${lang}" dir="ltr">`)
    .replace('<!--ssr-head-->', head + preload)
    .replace('data-page="home"', `data-page="${page}"`)
    .replace('<!--ssr-body-->', body);
  if (!hydrate) html = html.replace(/\s*<script type="module"[^>]*><\/script>/g, '').replace(/\s*<link rel="modulepreload"[^>]*>/g, '');
  return html;
}

async function write(rel: string, content: string) {
  const file = join(dist, rel);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
}

let count = 0;
for (const lang of ssr.LANGS) {
  const chunk = manifest[`src/i18n/${lang}.ts`]?.file;
  const preload = chunk ? `\n    <link rel="modulepreload" crossorigin href="${ssr.BASE}${chunk}" />` : '';
  for (const page of ssr.PAGES) {
    const html = document(lang, page, ssr.renderHead(lang, page, opts), ssr.renderPage(lang, page), true, preload);
    await write(join(ssr.pagePath(lang, page), 'index.html'), html);
    count++;
  }
}
await write('404.html', document('en', 'notFound', ssr.renderNotFoundHead(), ssr.renderNotFound(), false));

// sitemap.xml with the language alternates of every page. <lastmod> is the day of the last commit
// that changed the page's own sources (its component, its language's texts, the data it shows), so
// search engines only recrawl what changed. Today when git is missing or the files are not committed.
const today = new Date().toISOString().slice(0, 10);
const PAGE_FILE: Record<Page, string> = {
  home: 'Home', games: 'Games', ie1: 'Game', ie2: 'Game', ie3: 'Game', compat: 'Compat', news: 'News', download: 'Download',
  guide: 'Guide', mods: 'Mods', faq: 'Faq', discord: 'Discord', legal: 'Legal',
};
const PAGE_DATA: Partial<Record<Page, string[]>> = {
  home: ['src/data/site.ts', 'src/data/releases.ts'],
  games: ['src/data/site.ts'],
  ie1: ['src/data/site.ts'],
  ie2: ['src/data/site.ts'],
  ie3: ['src/data/site.ts'],
  compat: ['src/data/site.ts', 'src/data/releases.ts', 'src/lib/compatibility.ts', 'src/lib/search.ts'],
  faq: ['src/data/site.ts', 'src/lib/search.ts'],
  news: ['src/data/releases.ts'],
  download: ['src/data/site.ts'],
};
function lastmod(lang: Lang, page: Page): string {
  const files = [`src/pages/${PAGE_FILE[page]}.tsx`, `src/i18n/${lang}.ts`, ...(PAGE_DATA[page] ?? [])];
  // Turning a release switch on changes texts on many pages.
  files.push('src/data/next-release.ts');
  if (page === 'news') files.push(`src/data/notes/${lang}.ts`);
  try {
    const day = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { cwd: root, encoding: 'utf8' }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(day) ? day : today;
  } catch {
    return today;
  }
}
const urls = ssr.LANGS.flatMap((lang) =>
  ssr.PAGES.map((page) => {
    const alts = ssr.LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${ssr.absUrl(l, page)}"/>`);
    alts.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${ssr.absUrl('en', page)}"/>`);
    return `  <url>\n    <loc>${ssr.absUrl(lang, page)}</loc>\n    <lastmod>${lastmod(lang, page)}</lastmod>\n${alts.join('\n')}\n  </url>`;
  }),
);
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
);

await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ssr.SITE_URL}sitemap.xml\n`);

// llms.txt: a plain summary for language models and other automated readers (English).
const en = ssr.DICTS.en;
const pageLines = ssr.PAGES.map((p) => `- [${en.nav[p]}](${ssr.absUrl('en', p)}): ${en.seo[p].description}`);
const langLines = ssr.LANGS.filter((l) => l !== 'en').map((l) => `- ${l}: ${ssr.absUrl(l, 'home')}`);
await write(
  'llms.txt',
  [
    '# IE Recomp',
    '',
    `> ${en.seo.home.description}`,
    '',
    'IE Recomp is an unofficial, open-source (MIT) native PC recompilation of the Inazuma Eleven games.',
    'Players build the game locally, with the launcher, from a dump of a cartridge they own.',
    'No game data, ROM or key is ever distributed, and the project never links to one.',
    '',
    '## Pages',
    '',
    ...pageLines,
    '',
    '## Other languages',
    '',
    ...langLines,
    '',
    '## Links',
    '',
    `- Download (latest release): ${ssr.LINKS.releases}`,
    `- Launcher source: ${ssr.LINKS.repo}`,
    `- DS engine: ${ssr.LINKS.engine}`,
    `- 3DS engine: ${ssr.LINKS.engine3ds}`,
    `- Discord: ${ssr.LINKS.discord}`,
    '- Contact: contact@ierecomp.com',
    '',
  ].join('\n'),
);

await write('.nojekyll', '');
const indexNow = process.env.INDEXNOW_KEY?.trim();
if (indexNow) {
  if (!/^[A-Za-z0-9-]{8,128}$/.test(indexNow)) throw new Error('INDEXNOW_KEY must be 8–128 letters, digits or hyphens');
  await write(`${indexNow}.txt`, indexNow);
}

await rm(join(dist, '.vite'), { recursive: true, force: true });
await rm(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${count} pages + 404 for ${ssr.SITE_URL}`);

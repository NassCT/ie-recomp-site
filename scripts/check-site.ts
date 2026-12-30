// Checks the built site in dist/: every page of every language exists with its content in the HTML,
// its own title, description, canonical, hreflang alternates, Open Graph and JSON-LD; internal links
// and images resolve; external links only go to allowed hosts; never a link to an .exe file.
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FAQ_GROUPS, GAMES, PLATFORMS } from '../src/data/site.ts';
import { HIDDEN_DRAFT_PAGES } from '../src/data/hidden-drafts.ts';
import { DRAFT_FEATURE_SUPPORT } from '../src/data/drafts-pages.ts';
import { normalizeSearch } from '../src/lib/search.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const QUESTION_IDS = FAQ_GROUPS.flatMap((group) => group.ids);
const CART_CODES = GAMES.flatMap((game) => game.cartridges.map((cart) => cart.code));
const LANGS = ['en', 'fr', 'it', 'ja', 'es', 'de'] as const;
const SLUGS = ['', 'games/', 'games/inazuma-eleven/', 'games/inazuma-eleven-2/', 'games/inazuma-eleven-3/', 'compatibility/', 'news/', 'download/', 'guide/', 'mods/', 'faq/', 'discord/', 'legal/'];

// Hosts a page may link to. Downloads only through the release page, the repositories and the catalogs.
const ALLOWED_HOSTS = new Set([
  'github.com', 'discord.gg', 'decompbuddy.com', 'recomplauncher.com', 'opensource.org', 'www.ovhcloud.com',
]);
const FORBIDDEN_WORDS = /\b(claude|anthropic|chatgpt|openai|copilot|gemini)\b/i;

const NEVER_SAID = /\bROMs?\b|free download/i;

const errors: string[] = [];
const err = (m: string) => errors.push(m);

const html = await readFile(join(dist, 'index.html'), 'utf8');
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
if (!canonical) throw new Error('dist/index.html has no canonical link; run npm run build first');
const SITE_URL = canonical;
const BASE = new URL(SITE_URL).pathname;

/** Characters as a reader sees them: HTML entities count once. */
const length = (s: string) => [...s.replace(/&(amp|lt|gt|quot|#x?\w+);/g, '_')].length;

async function exists(path: string) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

/** Maps a root-relative link to the file GitHub Pages would serve. */
function fileFor(pathname: string): string {
  let rel = decodeURIComponent(pathname.slice(BASE.length));
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  return join(dist, rel);
}

const attrs = (doc: string, tag: string, attr: string) =>
  [...doc.matchAll(new RegExp(`<${tag}\\b[^>]*\\s${attr}="([^"]*)"`, 'g'))].map((m) => m[1].replace(/&amp;/g, '&'));

let pages = 0;
const titles = new Map<string, string>();
for (const lang of LANGS) {
  for (const slug of SLUGS) {
    const rel = (lang === 'en' ? '' : `${lang}/`) + slug;
    const file = join(dist, rel, 'index.html');
    const where = `/${rel}`;
    if (!(await exists(file))) {
      err(`${where}: missing`);
      continue;
    }
    pages++;
    const doc = await readFile(file, 'utf8');
    const url = SITE_URL + rel;
    if (!doc.includes(`<html lang="${lang}"`)) err(`${where}: <html lang> is not ${lang}`);
    const title = doc.match(/<title>([^<]+)<\/title>/)?.[1];
    if (!title) err(`${where}: no <title>`);
    else if (titles.has(title)) err(`${where}: same <title> as ${titles.get(title)}`);
    else titles.set(title, where);
    // Search engines cut longer titles and descriptions (Japanese characters are twice as wide).
    const [maxTitle, maxDescription] = lang === 'ja' ? [32, 80] : [60, 155];
    const description = doc.match(/<meta name="description" content="([^"]*)"/)?.[1];
    if (title && length(title) > maxTitle) err(`${where}: <title> over ${maxTitle} characters (${length(title)})`);
    if (!description || length(description) < 50) err(`${where}: no meta description`);
    else if (length(description) > maxDescription) err(`${where}: meta description over ${maxDescription} characters (${length(description)})`);
    if (!doc.includes(`<link rel="canonical" href="${url}"`)) err(`${where}: canonical is not ${url}`);
    for (const l of LANGS) {
      const alt = SITE_URL + (l === 'en' ? '' : `${l}/`) + slug;
      if (!doc.includes(`hreflang="${l}" href="${alt}"`)) err(`${where}: hreflang ${l} missing`);
    }
    if (!doc.includes(`hreflang="x-default" href="${SITE_URL + slug}"`)) err(`${where}: hreflang x-default missing`);
    for (const p of ['og:title', 'og:description', 'og:url', 'og:image', 'og:locale']) {
      if (!doc.includes(`property="${p}"`)) err(`${where}: no ${p}`);
    }
    if (!doc.includes(`property="og:image" content="${SITE_URL}og-${lang}.jpg"`)) err(`${where}: og:image is not og-${lang}.jpg`);
    const ld = doc.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
    try {
      const data = JSON.parse(ld ?? '');
      if (!Array.isArray(data['@graph'])) err(`${where}: JSON-LD has no @graph`);
      const types = (data['@graph'] as { '@type': string }[]).map((n) => n['@type']);
      for (const t of ['WebSite', 'Organization', 'WebPage']) if (!types.includes(t)) err(`${where}: JSON-LD has no ${t}`);
      if (/^games\/./.test(slug) && !types.includes('FAQPage')) err(`${where}: JSON-LD has no FAQPage`);
      if (slug && !types.includes('BreadcrumbList')) err(`${where}: JSON-LD has no BreadcrumbList`);
    } catch {
      err(`${where}: JSON-LD missing or invalid`);
    }
    const body = doc.slice(doc.indexOf('<div id="root"'));
    if (!/<h1[^>]*>[^<]{4,}/.test(body)) err(`${where}: no prerendered <h1>`);
    if ((body.match(/<h1\b/g) ?? []).length !== 1) err(`${where}: should have exactly one <h1>`);
    if (!body.includes('id="main"')) err(`${where}: no <main id="main">`);
    if (!body.includes('class="skip"')) err(`${where}: no skip link`);
    if (!slug || slug === 'compatibility/' || slug.startsWith('games/')) {
      const visibleText = normalizeSearch(body.replace(/<[^>]*>/g, ' ').replace(/&(?:#x27|#39|apos);/gi, "'"));
      const hidden = HIDDEN_DRAFT_PAGES[lang];
      const labels = [...hidden.whatsNew.map((x) => x.title), ...hidden.features.map((x) => x.name)];
      for (const label of labels) if (visibleText.includes(normalizeSearch(label))) err(`${where}: advertises an unpublished feature (${label})`);
    }
    if (slug === 'guide/' && (!body.includes('class="table controls-table"') || !body.includes('data-control="'))) err(`${where}: guide control comparison missing mobile labels`);
    if (body.includes('class="cmp"') && (!body.includes('class="cmp-range js-only"') || !body.includes('class="cmp-handle js-only"'))) err(`${where}: comparison controls are focusable or look interactive before hydration`);
    if (slug === 'download/') {
      for (const platform of PLATFORMS) {
        const id = `platform-${platform.id}`;
        if (!body.includes(`href="#${id}"`) || !body.includes(`id="${id}"`)) err(`${where}: missing device navigation for ${platform.id}`);
      }
    }
    if (slug === 'faq/') {
      const ids = [...body.matchAll(/<details\b[^>]*id="([^"]+)"/g)].map((m) => m[1]);
      if (ids.join(',') !== QUESTION_IDS.join(',')) err(`${where}: FAQ questions missing or reordered before hydration`);
      if (!body.includes('class="faq-topics"') || !body.includes('class="faq-summary js-only"')) err(`${where}: FAQ topic navigation or accessible result count missing`);
    }
    if (slug === 'compatibility/') {
      const codes = [...body.matchAll(/<tr\b[^>]*id="cart-([^"]+)"/g)].map((m) => m[1]);
      if (codes.join(',') !== CART_CODES.join(',')) err(`${where}: missing, duplicate or reordered compatibility entries before hydration`);
      if (!body.includes('role="status"') || !body.includes('class="compat-filter js-only"')) err(`${where}: missing accessible compatibility filters`);
      if (!body.includes('class="table compat" role="table"') || !body.includes('class="compat-label" aria-hidden="true"')) err(`${where}: mobile compatibility table loses its accessible structure`);
      for (let column = 0; column < 5; column++) if (!body.includes(`id="compat-col-${column}" role="columnheader"`)) err(`${where}: missing compatibility column ${column}`);
      for (const code of CART_CODES) {
        if (!body.includes(`id="cart-title-${code}"`) || !body.includes(`headers="compat-col-2 cart-title-${code}"`) || !body.includes(`href="#cart-${code}"`)) err(`${where}: missing accessible cartridge code link ${code}`);
      }
      const features = body.match(/<table class="table feature-table">([\s\S]*?)<\/table>/)?.[1];
      if (features && (features.match(/<tr\b/g) ?? []).length !== DRAFT_FEATURE_SUPPORT.length + 1) err(`${where}: published feature table row count is inconsistent`);
    }
    if (FORBIDDEN_WORDS.test(doc)) err(`${where}: names an assistant or tool`);
    // Game files are never named as something to get.
    const word = doc.match(NEVER_SAID)?.[0];
    if (word) err(`${where}: says "${word}"`);
  }
}

// Links and images of every HTML file, 404 included.
async function htmlFiles(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (entry.name.endsWith('.html')) out.push(p);
  }
  return out;
}
const checked = new Map<string, boolean>();
for (const file of await htmlFiles(dist)) {
  const where = file.slice(dist.length);
  const doc = await readFile(file, 'utf8');
  for (const href of attrs(doc, 'a', 'href')) {
    if (/\.exe(\?|#|$)/i.test(href)) err(`${where}: link to an .exe file: ${href}`);
    if (href.startsWith('mailto:') || href.startsWith('#')) continue;
    if (/^https?:\/\//.test(href)) {
      const host = new URL(href).host;
      if (!ALLOWED_HOSTS.has(host)) err(`${where}: link to a host that is not allowed: ${href}`);
      continue;
    }
    if (!href.startsWith(BASE)) {
      err(`${where}: relative link ${href}`);
      continue;
    }
    const target = fileFor(new URL(href, SITE_URL).pathname);
    if (!checked.has(target)) checked.set(target, await exists(target));
    if (!checked.get(target)) err(`${where}: broken link ${href}`);
    const url = new URL(href, SITE_URL);
    if (url.hash.startsWith('#cart-') && checked.get(target)) {
      const targetDoc = await readFile(target, 'utf8');
      if (!targetDoc.includes(`id="${url.hash.slice(1)}"`)) err(`${where}: broken cartridge anchor ${href}`);
    }
  }
  for (const img of doc.matchAll(/<img\b[^>]*>/g)) {
    const tag = img[0];
    if (!/\salt="/.test(tag)) err(`${where}: <img> without alt: ${tag.slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) err(`${where}: <img> without width/height: ${tag.slice(0, 80)}`);
    const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (src && !(await exists(fileFor(src)))) err(`${where}: missing image ${src}`);
  }
}

// Site files
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const locs = (sitemap.match(/<loc>/g) ?? []).length;
if (locs !== LANGS.length * SLUGS.length) err(`sitemap.xml lists ${locs} pages, expected ${LANGS.length * SLUGS.length}`);
const robots = await readFile(join(dist, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE_URL}sitemap.xml`)) err('robots.txt does not point to the sitemap');
if (!/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemap)) err('sitemap.xml has no lastmod');
for (const f of ['404.html', 'llms.txt', 'og.jpg', ...LANGS.map((l) => `og-${l}.jpg`), 'favicon-32.png', 'favicon-192.png', '.nojekyll']) {
  if (!(await exists(join(dist, f)))) err(`missing ${f}`);
}
// Nothing of the next release reaches a build while its switch is off (src/data/next-release.ts),
// and it is all there once the switch is on.
{
  const { shownParts } = await import('../src/data/next-release.ts');
  const { DRAFT_RELEASES } = await import('../src/data/drafts.ts');
  const { DRAFT_PAGES, NATIVE_MODS_EXAMPLES } = await import('../src/data/drafts-pages.ts');
  const { default: next } = await import('../src/i18n/next/en.ts');
  const shown = shownParts(process.env);
  // Texts only the next release has, without quotes or apostrophes (HTML escapes them).
  const ie3Next = next.ie3 as unknown as { home: { ie3: { h: string } } };
  const desktopNext = next.desktop as unknown as { home: { features: { 6: { text: string } } } };
  const markers = {
    desktop: [
      NATIVE_MODS_EXAMPLES, DRAFT_PAGES.en.features.lead, DRAFT_PAGES.en.whatsNew.items[0].title, desktopNext.home.features[6].text,
      ...DRAFT_RELEASES.filter((r) => r.product !== 'kit3ds').map((r) => `id="${r.id}"`),
    ],
    ie3: [ie3Next.home.ie3.h, ...DRAFT_RELEASES.filter((r) => r.product === 'kit3ds').map((r) => `id="${r.id}"`)],
  };
  const files = [...(await htmlFiles(dist)), ...(await readdir(join(dist, 'assets'))).map((f) => join(dist, 'assets', f))];
  const texts = await Promise.all(files.map(async (f) => [f.slice(dist.length), await readFile(f, 'utf8')] as const));
  // The disabled options stay in source-only draft data, not in deployed browser bundles.
  const scripts = texts.filter(([file]) => file.startsWith('/assets/') && file.endsWith('.js')).map(([file, text]) => [file, normalizeSearch(text)] as const);
  for (const lang of LANGS) {
    for (const item of HIDDEN_DRAFT_PAGES[lang].whatsNew) {
      const leaked = scripts.find(([, text]) => text.includes(normalizeSearch(item.text)));
      if (leaked) err(`${leaked[0]}: contains unpublished ${lang} feature description`);
    }
  }
  for (const part of ['desktop', 'ie3'] as const) {
    for (const marker of markers[part]) {
      const found = texts.find(([, text]) => text.includes(marker));
      if (!shown[part] && found) err(`${found[0]}: contains a text of the next release, switched off (${marker})`);
      if (shown[part] && !found) err(`switch ${part} is on but no page has: ${marker}`);
    }
  }
}
const notFound = await readFile(join(dist, '404.html'), 'utf8');
if (!notFound.includes('name="robots" content="noindex"')) err('404.html should not be indexed');

if (errors.length) {
  console.error(`check-site: ${errors.length} problem(s)\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-site: ${pages} pages + 404 OK (${SITE_URL}), ${checked.size} internal targets, sitemap ${locs} URLs`);

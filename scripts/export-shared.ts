// Exports the site's look for the account server (api.ierecomp.com): the same style sheet, logo,
// fonts and icon, and the header and footer rendered by the site's own components in the six languages.
// Runs after `npm run build` (which leaves the style sheet in dist/assets) and
// `vite build --ssr src/entry-shared.tsx --outDir build-shared`. Output: dist-shared/, copied into
// the server by its tools/sync-site-ui.sh. Nothing in the output loads a script or a third-party file.
//
// What changes on the way:
//   - links to site pages become absolute (https://ierecomp.com/fr/games/…);
//   - files the server serves itself (logo, fonts) move under ASSET_BASE;
//   - language links hold @@LANG_HREF_<lang>@@, which the server fills in; the language menus are
//     wrapped in <!--langs-->…<!--/langs--> so a page that cannot switch language can drop them;
//   - <!--server-links--> marks where the server adds its own footer links (status, terms…).
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist-shared');
const ssrDir = join(root, 'build-shared');
const ASSET_BASE = '/assets/site/';
const FONTS = [
  'kanit-black-italic.woff2',
  'kanit-semibold-italic.woff2',
  'barlow-semi-condensed-500.woff2',
  'barlow-semi-condensed-700.woff2',
  'OFL-Kanit.txt',
  'OFL-BarlowSemiCondensed.txt',
];

type Lang = 'en' | 'fr' | 'it' | 'ja' | 'es' | 'de';
interface Shared {
  LANGS: readonly Lang[];
  SITE_URL: string;
  renderChrome(lang: Lang): { header: string; footer: string };
}
const ssr = (await import(pathToFileURL(join(ssrDir, 'entry-shared.js')).href)) as Shared;
const site = ssr.SITE_URL; // ends with '/'
const base = new URL(site).pathname;

const fail = (m: string): never => {
  throw new Error(`export-shared: ${m}`);
};

await rm(out, { recursive: true, force: true });
await mkdir(join(out, 'fonts'), { recursive: true });

// Style sheet: the single CSS file of the site build, with the font URLs moved.
const assets = join(root, 'dist', 'assets');
const cssFiles = (await readdir(assets)).filter((f) => f.endsWith('.css'));
if (cssFiles.length !== 1) fail(`expected one CSS file in dist/assets, found ${cssFiles.length} (run npm run build first)`);
let css = await readFile(join(assets, cssFiles[0]), 'utf8');
css = css.replaceAll(`url(${base}fonts/`, `url(${ASSET_BASE}fonts/`);
for (const m of css.matchAll(/url\(([^)]*)\)/g)) {
  if (!m[1].startsWith(`${ASSET_BASE}fonts/`)) fail(`unexpected url() in the style sheet: ${m[1]}`);
}
if (/@import|https?:\/\//.test(css)) fail('the style sheet must not import or reference anything outside the server');
await writeFile(join(out, 'site.css'), css);

for (const f of FONTS) await copyFile(join(root, 'public', 'fonts', f), join(out, 'fonts', f));
for (const f of ['logo-mark.webp', 'favicon.svg']) await copyFile(join(root, 'public', f), join(out, f));

function adapt(html: string): string {
  let s = html
    // React hoists a preload hint for the logo; the server pages load it directly.
    .replace(/<link rel="preload"[^>]*>/g, '')
    .replaceAll(`src="${base}logo-mark.webp"`, `src="${ASSET_BASE}logo-mark.webp"`)
    .replace(/href="\/(?!\/)/g, () => `href="${site}`);
  // Language menus (header pop-up, mobile menu, footer column) can be dropped as a block.
  s = s
    .replace(/<details class="lang-menu"[\s\S]*?<\/details>/, (m) => `<!--langs-->${m}<!--/langs-->`)
    .replace(/<ul class="mnav-langs"[\s\S]*?<\/ul>/, (m) => `<!--langs-->${m}<!--/langs-->`)
    .replace(/<nav aria-labelledby="f-lang">[\s\S]*?<\/nav>/, (m) => `<!--langs-->${m}<!--/langs-->`)
    .replace('<div class="wrap ftr-legal">', '<!--server-links--><div class="wrap ftr-legal">');
  if (/<script|<link|\sstyle="|\son[a-z]+=/i.test(s)) fail('a partial carries a script, an inline style or an event handler');
  for (const m of s.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const u = m[1];
    const ok = u.startsWith(site) || u.startsWith(ASSET_BASE) || u.startsWith('#') || /^@@LANG_HREF_[a-z]{2}@@$/.test(u) ||
      u.startsWith('https://github.com/') || u.startsWith('mailto:');
    if (!ok) fail(`unexpected link in a partial: ${u}`);
  }
  return s;
}

const files: Record<string, string> = {};
for (const lang of ssr.LANGS) {
  const { header, footer } = ssr.renderChrome(lang);
  const h = adapt(header);
  const f = adapt(footer);
  if ((h.match(/<!--langs-->/g) ?? []).length !== 2 || (f.match(/<!--langs-->/g) ?? []).length !== 1) fail(`language menus not found (${lang})`);
  if (!f.includes('<!--server-links-->')) fail(`footer legal line not found (${lang})`);
  await writeFile(join(out, `header.${lang}.html`), h + '\n');
  await writeFile(join(out, `footer.${lang}.html`), f + '\n');
}

for (const name of (await readdir(out, { recursive: true })).sort()) {
  const p = join(out, name);
  try {
    files[name] = createHash('sha256').update(await readFile(p)).digest('hex');
  } catch {
    /* directory */
  }
}
let commit = 'unknown';
try {
  commit = execFileSync('git', ['rev-parse', '--short=12', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
} catch {
  /* not a clone */
}
await writeFile(
  join(out, 'SOURCE.txt'),
  [
    'Generated by ie-recomp-site `npm run build:shared` (scripts/export-shared.ts). Do not edit by hand:',
    'change the site, then run tools/sync-site-ui.sh in the server.',
    `site: ${site}`,
    `commit: ${commit}`,
    '',
    ...Object.entries(files).map(([n, h]) => `${h}  ${n}`),
    '',
  ].join('\n'),
);
await rm(ssrDir, { recursive: true, force: true });
console.log(`shared look exported to dist-shared/ (${Object.keys(files).length} files, site commit ${commit})`);

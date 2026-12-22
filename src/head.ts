// The <head> of every prerendered page: title, description, canonical, hreflang, Open Graph, JSON-LD.
import { DICTS } from './i18n/all.ts';
import { absUrl, asset, LAUNCHER_VERSION, SITE_URL } from './lib/site-url.ts';
import { latestVersion } from './data/releases.ts';
import { DEFAULT_LANG, FAQ_GROUPS, GAMES, LANGS, LANG_INFO, LINKS, type Lang, type Page } from './data/site.ts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Open Graph / Twitter card of a language, drawn from the project's logo by scripts/og-images.ts. */
export const OG_IMAGE = { path: (lang: Lang) => `og-${lang}.jpg`, width: 1200, height: 630 };

/** The other names players type for the project. */
const ALT_NAMES = ['Inazuma Eleven Recomp', 'ie-recomp'] as const;
/** Pages about the project on other sites (JSON-LD `sameAs` only, not links of the pages). */
const LISTINGS = [
  LINKS.decompBuddy,
  LINKS.recompLauncher,
  'https://quiverlauncher.com/apps/inazuma-eleven-2-firestorm-blizzard-inazuma-eleven-recomp',
  'https://playported.com/ports/3552-inazuma-eleven/',
  'https://inazuma-eleven.fr/mods/mod.html?slug=ie-recomp-inazuma-eleven-native-on-pc',
];

function jsonLd(lang: Lang, page: Page): object {
  const t = DICTS[lang];
  const url = absUrl(lang, page);
  const seo = t.seo[page];
  const game = GAMES.find((g) => g.id === page);
  const graph: object[] = [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      url: SITE_URL,
      name: 'IE Recomp',
      alternateName: [...ALT_NAMES],
      inLanguage: [...LANGS],
      publisher: { '@id': `${SITE_URL}#org` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}#org`,
      name: 'IE Recomp',
      alternateName: [...ALT_NAMES],
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}logo-256.png`, width: 256, height: 256 },
      email: 'contact@ierecomp.com',
      sameAs: [LINKS.repo, LINKS.engine, LINKS.engine3ds, LINKS.discord, ...LISTINGS],
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: seo.title,
      description: seo.description,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE_URL}#website` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}${OG_IMAGE.path(lang)}`, width: OG_IMAGE.width, height: OG_IMAGE.height },
      ...(game ? { about: { '@type': 'VideoGame', name: game.name, gamePlatform: DICTS.en.names.platforms[game.platform], publisher: { '@type': 'Organization', name: 'LEVEL-5' } } } : {}),
      ...(page === 'home' ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }),
    },
  ];
  if (page !== 'home') {
    const trail: Page[] = game ? ['home', 'games', page] : ['home', page];
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: trail.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: t.nav[p], item: absUrl(lang, p) })),
    });
  }
  if (page === 'home' || page === 'download' || page === 'games' || game?.status === 'playable') {
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}#app`,
      name: 'IE Recomp',
      alternateName: [...ALT_NAMES],
      sameAs: [LINKS.repo, ...LISTINGS],
      description: t.seo.home.description,
      url: absUrl(lang, 'home'),
      applicationCategory: 'GameApplication',
      operatingSystem: 'Windows 10, Windows 11, Linux, macOS',
      softwareVersion: latestVersion('launcher') ?? LAUNCHER_VERSION,
      downloadUrl: LINKS.releases,
      license: 'https://opensource.org/licenses/MIT',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      screenshot: ['compare-ds-field-after', 'compare-ds-match-after', 'compare-ie3-field-after'].map((f) => `${SITE_URL}media/${f}.webp`),
      inLanguage: [...LANGS],
      publisher: { '@id': `${SITE_URL}#org` },
      author: { '@type': 'Person', name: 'NassCT', url: LINKS.github },
    });
  }
  if (page === 'faq') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      mainEntity: t.faq.groups.flatMap((g, gi) =>
        g.items.map((x, i) => ({
          '@type': 'Question',
          '@id': `${url}#${FAQ_GROUPS[gi].ids[i]}`,
          name: x.q,
          acceptedAnswer: { '@type': 'Answer', text: x.a },
        })),
      ),
    });
  }
  if (game) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      mainEntity: t.gamePages[game.id].faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export interface HeadOptions {
  googleVerification?: string;
  bingVerification?: string;
}

/** Head tags shared by every page (icons, theme). */
function commonTags(): string[] {
  return [
    '<meta name="viewport" content="width=device-width, initial-scale=1" />',
    '<meta name="theme-color" content="#050b1e" />',
    '<meta name="color-scheme" content="dark" />',
    `<link rel="icon" href="${asset('favicon.svg')}" type="image/svg+xml" />`,
    `<link rel="icon" href="${asset('favicon-32.png')}" sizes="32x32" type="image/png" />`,
    `<link rel="apple-touch-icon" href="${asset('apple-touch-icon.png')}" />`,
    `<link rel="preload" href="${asset('fonts/kanit-black-italic.woff2')}" as="font" type="font/woff2" crossorigin />`,
    `<link rel="preload" href="${asset('fonts/barlow-semi-condensed-500.woff2')}" as="font" type="font/woff2" crossorigin />`,
  ];
}

export function renderHead(lang: Lang, page: Page, opts: HeadOptions = {}): string {
  const t = DICTS[lang];
  const seo = t.seo[page];
  const url = absUrl(lang, page);
  const image = `${SITE_URL}${OG_IMAGE.path(lang)}`;
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    ...commonTags(),
    `<link rel="canonical" href="${url}" />`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${absUrl(l, page)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${absUrl(DEFAULT_LANG, page)}" />`,
    `<link rel="sitemap" type="application/xml" href="${asset('sitemap.xml')}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="IE Recomp" />',
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:type" content="image/jpeg" />',
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${esc(t.footer.tagline)}" />`,
    `<meta property="og:locale" content="${LANG_INFO[lang].locale}" />`,
    ...LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${LANG_INFO[l].locale}" />`),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${esc(t.footer.tagline)}" />`,
  ];
  if (opts.googleVerification) tags.push(`<meta name="google-site-verification" content="${esc(opts.googleVerification)}" />`);
  if (opts.bingVerification) tags.push(`<meta name="msvalidate.01" content="${esc(opts.bingVerification)}" />`);
  const ld = JSON.stringify(jsonLd(lang, page)).replace(/</g, '\\u003c');
  tags.push(`<script type="application/ld+json">${ld}</script>`);
  return tags.join('\n    ');
}

export function renderNotFoundHead(): string {
  const t = DICTS[DEFAULT_LANG];
  return [
    `<title>${esc(t.seo.notFound.title)}</title>`,
    `<meta name="description" content="${esc(t.seo.notFound.description)}" />`,
    '<meta name="robots" content="noindex" />',
    ...commonTags(),
  ].join('\n    ');
}

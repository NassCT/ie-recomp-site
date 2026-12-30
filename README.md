# IE Recomp website

The website of [IE Recomp](https://github.com/NassCT/ie-recomp): an unofficial, open-source (MIT)
native PC recompilation of the Inazuma Eleven games. React + TypeScript + Vite, prerendered to
static HTML in six languages (English at the root, then `/fr/`, `/it/`, `/ja/`, `/es/`, `/de/`).

## Run it

Node 22.18 or later.

```sh
npm ci            # install
npm run dev       # development server (pages rendered in the browser)
npm run build     # checks, then the static site in dist/ (one HTML file per page and language)
npm run preview   # serve dist/ at http://localhost:4173
npm run check     # build, then check every page in dist/
npm run build:shared  # build, then export the look shared with the account server (dist-shared/)
```

`SITE_URL` sets the address used by canonical links, hreflang, the sitemap and Open Graph
(default `https://ierecomp.com/`); its path is also the base path of every link
(`SITE_URL=https://nassct.github.io/ie-recomp-site/ npm run build`).

## How it works

- `vite build` builds the browser bundle, `vite build --ssr` the renderer (`src/entry-server.tsx`).
- `scripts/prerender.ts` renders the 13 pages × 6 languages with `react-dom/server` into
  `dist/<lang>/<page>/index.html`, with their own title, description, canonical, hreflang,
  Open Graph and JSON-LD, then writes `404.html`, `sitemap.xml`, `robots.txt` and `llms.txt`.
- In the browser, `src/entry-client.tsx` loads only the dictionary of the page's language and
  hydrates the page (language menu, mobile menu, before/after slider, filters, copy buttons).
  Everything is readable without JavaScript. The compatibility page searches the real published
  catalogue by code (including cartridge-label prefixes), original title, translated edition,
  region and language, with game and status filters. Individual cartridge codes link to their rows.
  `npm run test:compat` checks the catalogue filters in all six languages. The FAQ search accepts
  keywords in any order and keeps direct links to questions working; `npm run test:search`
  covers the search and malformed URL fragments.

## Search engines and link previews

- Each page has its own title and description (under 160 characters), canonical link, hreflang
  alternates with `x-default`, Open Graph / Twitter tags and JSON-LD (`WebSite`, `Organization`,
  `WebPage`, `BreadcrumbList` on inner pages, `SoftwareApplication` on home / download / games,
  `FAQPage` on the FAQ). `check:site` checks them.
- `sitemap.xml` gives each page its language alternates and a `<lastmod>`: the day of the last commit
  that changed that page's sources (the deploy workflow checks out the whole history for it).
- The link preview image of each language, `public/og-<lang>.jpg`, is drawn from the project's logo
  (`scripts/og/logo-512.png`) by `scripts/og-images.ts`, with no game art. Run it again after changing
  the home title of a language: `PLAYWRIGHT_MODULE=<playwright>/index.mjs node scripts/og-images.ts`.

## Shared with the account server

The account pages of `api.ierecomp.com` (sign-in, two-factor step, account creation, legal and
status pages) use this site's own components, not a copy made by hand. `npm run build:shared` runs
`src/entry-shared.tsx` and `scripts/export-shared.ts`, which write `dist-shared/`: the compiled style
sheet, the logo, icon and fonts, and the header and footer rendered by `Layout.tsx` in the six
languages (site links made absolute, language links left as placeholders for the server). The
server copies it with its `tools/sync-site-ui.sh` (`--check` reports a drift). After a change to
the header, footer, buttons, cards or design tokens, run that script in the server too.

## Translations

- `src/i18n/en.ts` is the base. `fr`, `it`, `ja`, `es` and `de` are typed against it, so a missing
  or extra key fails `npm run typecheck`.
- `npm run check:i18n` also checks list lengths, empty texts, French typography (a narrow no-break
  space before `? ! : ;` and inside `« »` is added automatically) and lists texts left in English.
- Language-independent data (cartridges, links, icons, screenshots) is in `src/data/site.ts`.
- Older releases live in `src/data/releases.ts` and the six `src/data/notes/<lang>.ts` files (What's
  new page; the home, compatibility and download pages take the version numbers from there).
  Cartridge titles are always the cartridge's own title; only the Region · Language label and the
  edition subtitle are translated.

## The next release

Everything about the next release is written in advance and stays out of the built site behind the
switches of `src/data/next-release.ts`: its notes (`src/data/drafts.ts`), the « New in this version »
section, the feature table and the code mods part (`src/data/drafts-pages.ts`), and the texts that
change with it (`src/i18n/next/<lang>.ts`, a patch over the dictionaries). Features disabled by the
owner stay in `src/data/hidden-drafts.ts`, outside the public bundle. The site checks that those
options are neither advertised on current feature pages nor included in deployed scripts.

**On release day**: in `src/data/next-release.ts`, set `out: true`, check the version numbers and the
date, run `npm run check`, publish. Inazuma Eleven 3 has its own switch.

- `SHOW_DRAFTS=1 npm run dev` (or `build`) previews everything, with a « Draft » mark.
- `SITE_RELEASE=desktop,ie3 npm run check` builds the site exactly as it will be with the switches on
  (CI does it too); `check:site` fails if a text of the next release reaches a build where it is off.

## Rules

No Level-5 art, no ROM and no link to one, and never a direct link to an `.exe`: downloads go
through the [latest release page](https://github.com/NassCT/ie-recomp/releases/latest), the
repositories, Decomp Buddy or RecompLauncher. `npm run check:site` enforces the links.

## Publishing

`.github/workflows/ci.yml` builds and checks every push and pull request.
`.github/workflows/deploy.yml` publishes to GitHub Pages only from `main` (or a manual run);
work happens on `dev`.

## License

MIT. Fonts: SIL Open Font License (see `public/fonts/`).

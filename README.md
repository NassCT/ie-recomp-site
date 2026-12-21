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
(`SITE_URL=https://nassct.github.io/ie-recomp-site/ npm run build`). `LAUNCHER_VERSION` sets the
version shown on the download page.

## How it works

- `vite build` builds the browser bundle, `vite build --ssr` the renderer (`src/entry-server.tsx`).
- `scripts/prerender.ts` renders the 10 pages × 6 languages with `react-dom/server` into
  `dist/<lang>/<page>/index.html`, with their own title, description, canonical, hreflang,
  Open Graph and JSON-LD, then writes `404.html`, `sitemap.xml`, `robots.txt` and `llms.txt`.
- In the browser, `src/entry-client.tsx` loads only the dictionary of the page's language and
  hydrates the page (language menu, mobile menu, before/after slider, filters, copy buttons).
  Everything is readable without JavaScript.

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
- At each release, add it to `src/data/releases.ts` and its player-facing notes to the six
  `src/data/notes/<lang>.ts` files (What's new page; the home and compatibility pages take the version
  numbers from there); update cartridge states in `src/data/site.ts` if they changed.
  Cartridge titles are always the cartridge's own title; only the Region · Language label and the
  edition subtitle are translated.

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

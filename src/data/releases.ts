// Releases shown on the "What's new" page, newest first. At each release:
//   1. add an entry at the top of RELEASES (its id is `<product>-<version>`);
//   2. add the same id to the six files src/data/notes/<lang>.ts, with the player-facing bullets of
//      the GitHub release body in that language (the six languages are required: npm run check:i18n
//      fails if one is missing or has a different number of bullets).
// The home page and the compatibility page take the current version numbers from here.
// Never link to a file: the page only links to the releases page.
//
// The next release: its notes are in src/data/drafts.ts, its versions and its switch in
// src/data/next-release.ts. While the switch is off, nothing of it reaches dist/ or the browser bundle
// (`SHOW_DRAFTS=1 npm run dev` previews it).
import { DRAFT_RELEASES } from './drafts.ts';
import { DESKTOP_SHOWN, IE3_SHOWN } from './next-release.ts';

export type Product = 'launcher' | 'kitDs' | 'kit3ds';
export type NoteKind = 'added' | 'changed' | 'fixed';

export interface Release {
  id: string;
  product: Product;
  version: string;
  /** Publication day, YYYY-MM-DD (UTC); for a draft, the expected day. */
  date: string;
  /** Still behind its switch: only shown in a preview. */
  draft?: true;
}

/** Notes of one language: release id → bullets of each kind. */
export type ReleaseNotes = Record<string, Partial<Record<NoteKind, readonly string[]>>>;

/** Published releases, newest first. */
export const PUBLISHED_RELEASES: readonly Release[] = [
  { id: 'launcher-0.1.35', product: 'launcher', version: '0.1.35', date: '2026-12-27' },
  { id: 'launcher-0.1.33', product: 'launcher', version: '0.1.33', date: '2026-12-20' },
  { id: 'kitDs-0.1.64', product: 'kitDs', version: '0.1.64', date: '2026-12-20' },
];

/** Releases shown on the site, newest first. */
export const RELEASES: readonly Release[] = [
  // The condition first: while both switches are off, the bundler drops the whole list.
  ...(DESKTOP_SHOWN || IE3_SHOWN
    ? DRAFT_RELEASES.filter((r) => (r.product === 'kit3ds' ? IE3_SHOWN : DESKTOP_SHOWN))
    : []),
  ...PUBLISHED_RELEASES,
].sort((a, b) => b.date.localeCompare(a.date) || b.version.localeCompare(a.version, undefined, { numeric: true }));

/** Newest shown version of a product, or undefined if it has none yet. */
export function latestVersion(product: Product): string | undefined {
  return RELEASES.find((r) => r.product === product)?.version;
}

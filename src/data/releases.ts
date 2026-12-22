// Releases shown on the "What's new" page, newest first. At each release:
//   1. add an entry at the top of RELEASES (its id is `<product>-<version>`);
//   2. add the same id to the six files src/data/notes/<lang>.ts, with the player-facing bullets of
//      the GitHub release body in that language (the six languages are required: npm run check:i18n
//      fails if one is missing or has a different number of bullets).
// The home page and the compatibility page take the current version numbers from here.
// Never link to a file: the page only links to the releases page.
//
// Drafts: the notes of a release that is not out yet go in src/data/drafts.ts (entry with
// `draft: true`, notes in the six languages). They are left out of every build, so nothing of them
// reaches dist/ or the browser bundle, unless SHOW_DRAFTS=1 is set (`SHOW_DRAFTS=1 npm run dev`
// to preview them). When the release is out, move its entry here (without `draft`, with its real
// date) and its notes into the six src/data/notes/<lang>.ts files.
import { DRAFT_RELEASES } from './drafts.ts';

declare const __SHOW_DRAFTS__: boolean;
/** True only in a preview build (SHOW_DRAFTS=1); scripts run by Node see no drafts. */
export const SHOW_DRAFTS: boolean = typeof __SHOW_DRAFTS__ !== 'undefined' && __SHOW_DRAFTS__;

export type Product = 'launcher' | 'kitDs' | 'kit3ds';
export type NoteKind = 'added' | 'changed' | 'fixed';

export interface Release {
  id: string;
  product: Product;
  version: string;
  /** Publication day, YYYY-MM-DD (UTC); for a draft, the expected day. */
  date: string;
  /** Not released yet: only shown in a SHOW_DRAFTS=1 preview. */
  draft?: true;
}

/** Notes of one language: release id → bullets of each kind. */
export type ReleaseNotes = Record<string, Partial<Record<NoteKind, readonly string[]>>>;

/** Published releases, newest first. */
export const PUBLISHED_RELEASES: readonly Release[] = [
  { id: 'launcher-0.1.33', product: 'launcher', version: '0.1.33', date: '2026-12-20' },
  { id: 'kitDs-0.1.64', product: 'kitDs', version: '0.1.64', date: '2026-12-20' },
];

/** Releases shown on the site: the published ones, plus the drafts in a preview build. */
export const RELEASES: readonly Release[] = SHOW_DRAFTS ? [...DRAFT_RELEASES, ...PUBLISHED_RELEASES] : PUBLISHED_RELEASES;

/** Newest shown version of a product, or undefined if it has none yet. */
export function latestVersion(product: Product): string | undefined {
  return RELEASES.find((r) => r.product === product)?.version;
}

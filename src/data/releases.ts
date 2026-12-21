// Releases shown on the "What's new" page, newest first. At each release:
//   1. add an entry at the top of RELEASES (its id is `<product>-<version>`);
//   2. add the same id to the six files src/data/notes/<lang>.ts, with the player-facing bullets of
//      the GitHub release body in that language (the six languages are required: npm run check:i18n
//      fails if one is missing or has a different number of bullets).
// The home page and the compatibility page take the current version numbers from here.
// Never link to a file: the page only links to the releases page.

export type Product = 'launcher' | 'kitDs' | 'kit3ds';
export type NoteKind = 'added' | 'changed' | 'fixed';

export interface Release {
  id: string;
  product: Product;
  version: string;
  /** Publication day, YYYY-MM-DD (UTC). */
  date: string;
}

/** Notes of one language: release id → bullets of each kind. */
export type ReleaseNotes = Record<string, Partial<Record<NoteKind, readonly string[]>>>;

export const RELEASES: readonly Release[] = [
  { id: 'launcher-0.1.33', product: 'launcher', version: '0.1.33', date: '2026-12-20' },
  { id: 'kitDs-0.1.64', product: 'kitDs', version: '0.1.64', date: '2026-12-20' },
  { id: 'kitDs-0.1.63', product: 'kitDs', version: '0.1.63', date: '2026-12-20' },
];

/** Newest published version of a product, or undefined if it has none yet. */
export function latestVersion(product: Product): string | undefined {
  return RELEASES.find((r) => r.product === product)?.version;
}

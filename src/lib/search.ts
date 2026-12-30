/** Width, accents, case and punctuation are immaterial when looking up text or a code. */
export const normalizeSearch = (s: string) => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export const searchTerms = (query: string) => normalizeSearch(query).split(' ').filter(Boolean);

export function containsTerms(text: string, terms: readonly string[]): boolean {
  const normalized = normalizeSearch(text);
  return terms.every((term) => normalized.includes(term));
}

/** An invalid externally supplied URL fragment must not throw during rendering. */
export function decodeAnchor(hash: string): string | null {
  try { return decodeURIComponent(hash.replace(/^#/, '')) || null; }
  catch { return null; }
}

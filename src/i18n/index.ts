// Dictionaries of the six languages. English is the base; the others are typed against it, so a
// missing or extra key fails the type check (scripts/check-i18n.ts also compares list lengths).
import type { Dict } from './en.ts';
import type { Lang } from '../data/site.ts';

export type { Dict };

const NNBSP = '\u202f'; // narrow no-break space

/** French typography: a narrow no-break space before ? ! : ; » and after «, so a sign never starts a line. */
export function frenchTypography(text: string): string {
  return text
    .replace(/[ \u00a0]+([?!:;»])/g, `${NNBSP}$1`)
    .replace(/«[ \u00a0]*/g, `«${NNBSP}`)
    .replace(/([^\s\u202f])»/g, `$1${NNBSP}»`);
}

function mapStrings<T>(value: T, fn: (s: string) => string): T {
  if (typeof value === 'string') return fn(value) as T;
  if (Array.isArray(value)) return value.map((v) => mapStrings(v, fn)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, mapStrings(v, fn)])) as T;
  }
  return value;
}

/** Applies the language's typography rules to a raw dictionary. */
export function prepare(lang: Lang, dict: Dict): Dict {
  return lang === 'fr' ? mapStrings(dict, frenchTypography) : dict;
}

/** Replaces {name} placeholders. */
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m);
}

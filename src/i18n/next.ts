// Texts that the next release changes (src/i18n/next/<lang>.ts): a patch over the dictionary, applied
// only when its switch is on. Lists are patched by position.
import type { Dict } from './en.ts';
import type { Part } from '../data/next-release.ts';

export type Patch<T> = T extends readonly (infer U)[]
  ? readonly U[] | { readonly [index: number]: Patch<U> }
  : T extends object ? { readonly [K in keyof T]?: Patch<T[K]> } : T;

export type NextTexts = Record<Part, Patch<Dict>>;

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

export function merge<T>(base: T, patch: unknown): T {
  if (Array.isArray(base) && isObject(patch)) {
    const out: unknown[] = [...base];
    for (const [k, v] of Object.entries(patch)) out[Number(k)] = merge(out[Number(k)], v);
    return out as T;
  }
  if (isObject(base) && isObject(patch)) {
    const out: Record<string, unknown> = { ...base };
    for (const [k, v] of Object.entries(patch)) out[k] = merge(out[k], v);
    return out as T;
  }
  return patch === undefined ? base : (patch as T);
}

export function applyNext(dict: Dict, texts: NextTexts, shown: Record<Part, boolean>): Dict {
  let out = dict;
  if (shown.desktop) out = merge(out, texts.desktop);
  if (shown.ie3) out = merge(out, texts.ie3);
  return out;
}

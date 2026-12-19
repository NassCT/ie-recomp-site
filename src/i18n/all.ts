// Server side and checks: every dictionary, ready to use.
import en from './en.ts';
import fr from './fr.ts';
import it from './it.ts';
import ja from './ja.ts';
import es from './es.ts';
import de from './de.ts';
import { prepare, type Dict } from './index.ts';
import { LANGS, type Lang } from '../data/site.ts';

const RAW: Record<Lang, Dict> = { en, fr, it, ja, es, de };

export const DICTS = Object.fromEntries(LANGS.map((l) => [l, prepare(l, RAW[l])])) as Record<Lang, Dict>;
export { RAW };

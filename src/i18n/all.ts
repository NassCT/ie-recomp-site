// Server side and checks: every dictionary, ready to use.
import en from './en.ts';
import fr from './fr.ts';
import it from './it.ts';
import ja from './ja.ts';
import es from './es.ts';
import de from './de.ts';
import { prepare, type Dict } from './index.ts';
import { LANGS, type Lang } from '../data/site.ts';
import { DESKTOP_SHOWN, IE3_SHOWN } from '../data/next-release.ts';
import { applyNext } from './next.ts';
import { NEXT_TEXTS } from './next/all.ts';
import { applyReleased } from './released.ts';

const RAW: Record<Lang, Dict> = { en, fr, it, ja, es, de };

const texts = (l: Lang): Dict => {
  const dict = applyNext(RAW[l], NEXT_TEXTS[l], { desktop: DESKTOP_SHOWN, ie3: IE3_SHOWN });
  return DESKTOP_SHOWN && IE3_SHOWN ? applyReleased(dict, l) : dict;
};
export const DICTS = Object.fromEntries(LANGS.map((l) => [l, prepare(l, texts(l))])) as Record<Lang, Dict>;
export { RAW };

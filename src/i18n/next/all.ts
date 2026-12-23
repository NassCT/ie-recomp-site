// Every language's next-release texts, for the prerender and the checks (the browser loads one).
import en from './en.ts';
import fr from './fr.ts';
import it from './it.ts';
import ja from './ja.ts';
import es from './es.ts';
import de from './de.ts';
import type { Lang } from '../../data/site.ts';
import type { NextTexts } from '../next.ts';

export const NEXT_TEXTS: Record<Lang, NextTexts> = { en, fr, it, ja, es, de };

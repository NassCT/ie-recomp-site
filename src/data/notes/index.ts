// Every language's release notes, for the prerender and the checks (the browser loads only one).
import en from './en.ts';
import fr from './fr.ts';
import it from './it.ts';
import ja from './ja.ts';
import es from './es.ts';
import de from './de.ts';
import type { Lang } from '../site.ts';
import type { ReleaseNotes } from '../releases.ts';

export const NOTES: Record<Lang, ReleaseNotes> = { en, fr, it, ja, es, de };

// Every language's release notes, for the prerender and the checks (the browser loads only one).
import en from './en.ts';
import fr from './fr.ts';
import it from './it.ts';
import ja from './ja.ts';
import es from './es.ts';
import de from './de.ts';
import type { Lang } from '../site.ts';
import { SHOW_DRAFTS, type ReleaseNotes } from '../releases.ts';
import { DRAFT_NOTES } from '../drafts.ts';

const PUBLISHED: Record<Lang, ReleaseNotes> = { en, fr, it, ja, es, de };
const withDrafts = (lang: Lang): ReleaseNotes => ({ ...DRAFT_NOTES[lang], ...PUBLISHED[lang] });

/** Notes of the shown releases (drafts only in a SHOW_DRAFTS=1 preview). */
export const NOTES: Record<Lang, ReleaseNotes> = SHOW_DRAFTS
  ? { en: withDrafts('en'), fr: withDrafts('fr'), it: withDrafts('it'), ja: withDrafts('ja'), es: withDrafts('es'), de: withDrafts('de') }
  : PUBLISHED;
/** Notes of the published releases only, for the checks. */
export const PUBLISHED_NOTES = PUBLISHED;

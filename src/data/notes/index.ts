// Every language's release notes, for the prerender and the checks (the browser loads only one).
import en from './en.ts';
import fr from './fr.ts';
import it from './it.ts';
import ja from './ja.ts';
import es from './es.ts';
import de from './de.ts';
import type { Lang } from '../site.ts';
import type { ReleaseNotes } from '../releases.ts';
import { DESKTOP_SHOWN, IE3_SHOWN } from '../next-release.ts';
import { DRAFT_NOTES } from '../drafts.ts';

const PUBLISHED: Record<Lang, ReleaseNotes> = { en, fr, it, ja, es, de };
const withDrafts = (lang: Lang): ReleaseNotes => ({ ...DRAFT_NOTES[lang], ...PUBLISHED[lang] });

/** Notes of the shown releases (those of the next one only once its switch is on). */
export const NOTES: Record<Lang, ReleaseNotes> = DESKTOP_SHOWN || IE3_SHOWN
  ? { en: withDrafts('en'), fr: withDrafts('fr'), it: withDrafts('it'), ja: withDrafts('ja'), es: withDrafts('es'), de: withDrafts('de') }
  : PUBLISHED;
/** Notes of the published releases only, for the checks. */
export const PUBLISHED_NOTES = PUBLISHED;

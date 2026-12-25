// Prints the prepared notes of the next release as the launcher and the engine keep them, to paste
// under `## X.Y.Z` on release day: node scripts/print-notes.ts launcher|kitDs <lang> [ie3]
// (`ie3`: Inazuma Eleven 3 comes out at the same time).
import { draftNotes } from '../src/data/drafts.ts';
import type { Lang } from '../src/data/site.ts';

const [product, lang, ie3] = process.argv.slice(2);
// As in the notes already published there.
const HEADINGS: Record<Lang, [string, string, string]> = {
  en: ['Added', 'Changed', 'Fixed'],
  fr: ['Ajouts', 'Changé', 'Corrigé'],
  it: [product === 'kitDs' ? 'Novità' : 'Aggiunte', 'Modifiche', 'Correzioni'],
  ja: ['追加', '変更', '修正'],
  es: ['Añadido', product === 'kitDs' ? 'Modificado' : 'Cambiado', 'Corregido'],
  de: ['Hinzugefügt', 'Geändert', 'Behoben'],
};
if ((product !== 'launcher' && product !== 'kitDs') || !(lang in HEADINGS)) {
  console.error('usage: node scripts/print-notes.ts launcher|kitDs en|fr|it|ja|es|de [ie3]');
  process.exit(1);
}
const notes = draftNotes(lang as Lang, product, ie3 === 'ie3');
(['added', 'changed', 'fixed'] as const).forEach((kind, i) => {
  const list = notes[kind] ?? [];
  if (list.length) console.log(`### ${HEADINGS[lang as Lang][i]}\n${list.map((x) => `- ${x}`).join('\n')}\n`);
});

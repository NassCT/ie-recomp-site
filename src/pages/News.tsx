import { Btn, PageHero, Pill } from '../components/ui.tsx';
import { NoteText } from '../components/Notes.tsx';
import { useSite } from '../lib/context.tsx';
import { fill, frenchTypography } from '../i18n/index.ts';
import { LINKS, type Lang } from '../data/site.ts';
import { RELEASES, type NoteKind } from '../data/releases.ts';

const KINDS: NoteKind[] = ['added', 'changed', 'fixed'];
const ALL_NOTES = 'https://github.com/NassCT/ie-recomp/releases';

/** "20 December 2026" in the page's language (UTC, so the server and the browser agree). */
function formatDate(lang: Lang, day: string): string {
  return new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${day}T12:00:00Z`));
}


export function News() {
  const { lang, t, notes: allNotes } = useSite();
  const n = t.news;
  const typo = (s: string) => (lang === 'fr' ? frenchTypography(s) : s);
  return (
    <>
      <PageHero title={n.h1} lead={n.lead}>
        <p className="note">{n.selection}</p>
      </PageHero>
      <section className="sec sec-tight">
        <div className="wrap narrow">
          <nav className="toc" aria-label={n.listAria}>
            <ol>
              {RELEASES.map((r) => (
                <li key={r.id}><a href={`#${r.id}`}>{n.products[r.product]} {r.version}</a></li>
              ))}
            </ol>
          </nav>
          <ol className="releases" aria-label={n.listAria}>
            {RELEASES.map((r, i) => {
              const notes = allNotes[r.id] ?? {};
              const id = r.id;
              return (
                <li key={id}>
                  <article id={id} className="card release" aria-labelledby={`h-${id}`}>
                    <header className="release-head">
                      <h2 id={`h-${id}`}>
                        <span>{n.products[r.product]}</span> <span className="release-v">{r.version}</span>
                      </h2>
                      <div className="release-meta">
                        {/* Only seen in a SHOW_DRAFTS=1 preview, so it is not translated. */}
                        {r.draft && <Pill kind="dev">Draft</Pill>}
                        {!r.draft && RELEASES.findIndex((x) => x.product === r.product && !x.draft) === i && <Pill kind="ok">{n.latest}</Pill>}
                        <time dateTime={r.date}>{fill(n.published, { date: formatDate(lang, r.date) })}</time>
                      </div>
                    </header>
                    {r.product !== 'launcher' && i === RELEASES.findIndex((x) => x.product === r.product) && (
                      <p className="small">{n.kitNote}</p>
                    )}
                    {KINDS.filter((k) => notes[k]?.length).map((k) => (
                      <section key={k} className={`release-sec release-${k}`}>
                        <h3>{n.kinds[k]}</h3>
                        <ul>
                          {notes[k]!.map((line) => <li key={line}><NoteText text={typo(line)} /></li>)}
                        </ul>
                      </section>
                    ))}
                  </article>
                </li>
              );
            })}
          </ol>
          <div className="cta-row">
            <Btn href={LINKS.releases} kind="act" icon="download">{n.download}</Btn>
            <Btn href={ALL_NOTES} icon="github">{n.allNotes}</Btn>
          </div>
        </div>
      </section>
    </>
  );
}

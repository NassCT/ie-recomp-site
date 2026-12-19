import { Icon } from '../components/Icon.tsx';
import { Linkify, PageHero } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { LEGAL_SECTIONS } from '../data/site.ts';

export function Legal() {
  const { t } = useSite();
  const l = t.legal;
  return (
    <>
      <PageHero title={l.h1} lead={l.lead} />
      <section className="sec sec-tight">
        <div className="wrap narrow legal">
          <nav className="toc" aria-label={l.h1}>
            <ol>
              {l.sections.map((s, i) => (
                <li key={s.title}><a href={`#${LEGAL_SECTIONS[i].id}`}>{s.title}</a></li>
              ))}
            </ol>
          </nav>
          {l.sections.map((s, i) => (
            <section key={s.title} id={LEGAL_SECTIONS[i].id} className="card legal-sec" aria-labelledby={`h-${LEGAL_SECTIONS[i].id}`}>
              <h2 id={`h-${LEGAL_SECTIONS[i].id}`}><Icon name={LEGAL_SECTIONS[i].icon} />{s.title}</h2>
              {s.paragraphs.map((p) => <p key={p}><Linkify text={p} /></p>)}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

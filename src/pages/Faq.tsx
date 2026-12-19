import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon.tsx';
import { PageHero } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { FAQ_GROUPS } from '../data/site.ts';

const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function Faq() {
  const { t } = useSite();
  const f = t.faq;
  const [query, setQuery] = useState('');
  const q = norm(query.trim());
  const match = (x: { q: string; a: string }) => !q || norm(`${x.q} ${x.a}`).includes(q);
  // Opens the question named in the address (#ios, #saves…).
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id ? document.getElementById(id) : null;
    if (el instanceof HTMLDetailsElement) {
      el.open = true;
      el.scrollIntoView();
    }
  }, []);
  const total = f.groups.reduce((n, g) => n + g.items.filter(match).length, 0);

  return (
    <>
      <PageHero title={f.h1} lead={f.lead}>
        <label className="search js-only">
          <Icon name="search" />
          <span className="sr-only">{f.searchAria}</span>
          <input type="search" value={query} placeholder={f.searchPlaceholder} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </PageHero>
      <section className="sec sec-tight">
        <div className="wrap narrow">
          {total === 0 && <p className="empty" role="status">{f.noResults}</p>}
          {f.groups.map((group, gi) => {
            const items = group.items.map((x, i) => ({ ...x, id: FAQ_GROUPS[gi].ids[i] })).filter(match);
            if (!items.length) return null;
            return (
              <section key={group.title} className="faq-group" aria-labelledby={`faq-g${gi}`}>
                <h2 id={`faq-g${gi}`}><span className="tile tile-cyan"><Icon name={FAQ_GROUPS[gi].icon} /></span>{group.title}</h2>
                <div className="qa">
                  {items.map((x) => (
                    <details key={x.id} id={x.id} open={q ? true : undefined}>
                      <summary><span>{x.q}</span><Icon name="chevron" className="ic chev" /></summary>
                      <p>{x.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </>
  );
}

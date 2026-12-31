import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon.tsx';
import { PageHero } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { FAQ_GROUPS } from '../data/site.ts';
import { fill } from '../i18n/index.ts';
import { containsTerms, decodeAnchor, searchTerms } from '../lib/search.ts';

const questionIds = new Set(FAQ_GROUPS.flatMap((group) => group.ids));

export function Faq() {
  const { lang, t } = useSite();
  const f = t.faq;
  const [query, setQuery] = useState('');
  const terms = searchTerms(query);
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);
  // A deep link from the guide or browser history opens the right question, even when a
  // previous search hid it. An unrelated or malformed fragment stays a normal page visit.
  useEffect(() => {
    const request = () => {
      const id = decodeAnchor(location.hash);
      if (id && questionIds.has(id)) { setQuery(''); setPendingAnchor(id); }
    };
    request();
    window.addEventListener('hashchange', request);
    return () => window.removeEventListener('hashchange', request);
  }, []);
  useEffect(() => {
    if (!pendingAnchor) return;
    const el = document.getElementById(pendingAnchor);
    if (el instanceof HTMLDetailsElement) { el.open = true; el.scrollIntoView(); }
    setPendingAnchor(null);
  }, [pendingAnchor]);
  const groups = f.groups.flatMap((group, gi) => {
    const items = group.items.map((x, i) => ({ ...x, id: FAQ_GROUPS[gi].ids[i] }))
      .filter((x) => containsTerms(`${x.q} ${x.a}`, terms));
    return items.length ? [{ group, gi, items }] : [];
  });
  const total = groups.reduce((n, group) => n + group.items.length, 0);
  const allQuestions = f.groups.reduce((n, group) => n + group.items.length, 0);
  const number = new Intl.NumberFormat(lang);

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
          <div className="faq-summary js-only">
            <p role="status" aria-live="polite" aria-atomic="true">{fill(f.resultCount, { count: number.format(total), total: number.format(allQuestions) })}</p>
            {query && <button className="btn btn-glass btn-sm compat-reset" onClick={() => { setQuery(''); document.querySelector<HTMLInputElement>('.search input')?.focus(); }} type="button"><span className="btn-tx">{f.clearSearch}</span></button>}
          </div>
          {total === 0 && <p className="empty">{f.noResults}</p>}
          {groups.length > 1 && <nav className="faq-topics" aria-label={f.topicNav}>
            {groups.map(({ group, gi }) => <a href={`#faq-g${gi}`} key={gi}>{group.title}</a>)}
          </nav>}
          {groups.map(({ group, gi, items }) => (
              <section key={group.title} className="faq-group" aria-labelledby={`faq-g${gi}`}>
                <h2 id={`faq-g${gi}`}><span className="tile tile-cyan"><Icon name={FAQ_GROUPS[gi].icon} /></span>{group.title}</h2>
                <div className="qa">
                  {items.map((x) => (
                    <details key={x.id} id={x.id} open={terms.length ? true : undefined}>
                      <summary><span>{x.q}</span><Icon name="chevron" className="ic chev" /></summary>
                      <p>{x.a}</p>
                    </details>
                  ))}
                </div>
              </section>
          ))}
        </div>
      </section>
    </>
  );
}

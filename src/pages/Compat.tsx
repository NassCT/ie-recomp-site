import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon.tsx';
import { compatibilityAnchor, filterCompatibility, filtersForCompatibilityAnchor, NO_FILTERS, normalizeSearch, type CompatibilityFilters } from '../lib/compatibility.ts';
import { Btn, PageHero, PlatformBadge, Pill, regionLabel, stateKind } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { href } from '../lib/site-url.ts';
import { fill } from '../i18n/index.ts';
import { GAMES, LINKS, type Cartridge, type State } from '../data/site.ts';
import { latestVersion } from '../data/releases.ts';
import { FeatureTable } from '../components/NextRelease.tsx';
import { DESKTOP_SHOWN } from '../data/next-release.ts';

const STATES: State[] = ['playable', 'preview', 'soon'];
const ALL: Cartridge[] = GAMES.flatMap((g) => g.cartridges);
// Only the statuses some cartridge has.
const USED = STATES.filter((s) => ALL.some((x) => x.state === s));

function Row({ cart }: { cart: Cartridge }) {
  const { t } = useSite();
  const c = t.compat;
  const edition = t.names.editions[cart.edition];
  const sub = normalizeSearch(edition) === normalizeSearch(cart.title) ? null : edition;
  return (
    <tr id={`cart-${cart.code}`} className="compat-row">
      <th scope="row" data-label={c.cols[0]}>
        <span lang={cart.langs.length === 1 ? cart.langs[0] : 'en'} className="compat-title">{cart.title}</span>
        {sub && <small className="compat-sub">{sub}</small>}
      </th>
      <td data-label={c.cols[1]}>{regionLabel(t, cart)}</td>
      <td data-label={c.cols[2]}><a className="cart-code" href={`#cart-${cart.code}`} aria-label={`${t.ui.gameCode}: ${cart.code}`}><code>{cart.code}</code></a></td>
      <td data-label={c.cols[3]}><Pill kind={stateKind(cart.state)}>{t.games.states[cart.state]}</Pill></td>
      <td data-label={c.cols[4]} className="compat-note">{c.notes[cart.note]}</td>
    </tr>
  );
}

export function Compat() {
  const { lang, t } = useSite();
  const c = t.compat;
  const [filters, setFilters] = useState<CompatibilityFilters>(NO_FILTERS);
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);
  // The target may be hidden by filters when coming from browser history. Only
  // a known published cartridge can reset them; a visible one keeps the filters.
  useEffect(() => {
    const request = () => {
      const id = compatibilityAnchor(GAMES, window.location.hash);
      if (!id) { setPendingAnchor(null); return; }
      setFilters((current) => filtersForCompatibilityAnchor(GAMES, t, current, id));
      setPendingAnchor(id);
    };
    request();
    window.addEventListener('hashchange', request);
    return () => window.removeEventListener('hashchange', request);
  }, [t]);
  useEffect(() => {
    if (!pendingAnchor) return;
    document.getElementById(pendingAnchor)?.scrollIntoView();
    setPendingAnchor(null);
  }, [pendingAnchor]);
  const visible = filterCompatibility(GAMES, t, filters);
  const matches = visible.flatMap((group) => group.cartridges);
  const active = Boolean(filters.query.trim() || filters.game || filters.state);
  const number = new Intl.NumberFormat(lang);
  const versions = { launcher: latestVersion('launcher') ?? '', kit: latestVersion('kitDs') ?? '', kit3ds: latestVersion('kit3ds') ?? '' };
  return (
    <>
      <PageHero title={c.h1} lead={c.lead}>
        <p className="note">{fill(c.current, versions)} · <a href={href(lang, 'news')}>{t.nav.news}</a></p>
      </PageHero>
      <section className="sec sec-tight">
        <div className="wrap">
          <div className="compat-filter js-only" role="group" aria-label={c.filter.title}>
            <label className="compat-field compat-query">
              <span>{c.filter.search}</span>
              <span className="search">
                <Icon name="search" />
                <input type="search" value={filters.query} placeholder={c.filter.placeholder}
                  onChange={(e) => setFilters({ ...filters, query: e.target.value })} />
              </span>
            </label>
            <label className="compat-field">
              <span>{c.filter.game}</span>
              <select value={filters.game} onChange={(e) => setFilters({ ...filters, game: e.target.value as CompatibilityFilters['game'] })}>
                <option value="">{c.filter.allGames}</option>
                {GAMES.map((game) => <option value={game.id} key={game.id}>{game.name}</option>)}
              </select>
            </label>
            <label className="compat-field">
              <span>{c.cols[3]}</span>
              <select value={filters.state} onChange={(e) => setFilters({ ...filters, state: e.target.value as CompatibilityFilters['state'] })}>
                <option value="">{c.filter.allStates}</option>
                {USED.map((state) => <option key={state} value={state}>{t.games.states[state]}</option>)}
              </select>
            </label>
            <button type="button" className="btn btn-glass btn-sm compat-reset" onClick={() => setFilters(NO_FILTERS)} disabled={!active}>
              <span className="btn-tx">{c.filter.reset}</span>
            </button>
          </div>
          <p className="compat-count js-only" role="status" aria-live="polite" aria-atomic="true">{fill(c.filter.count, { count: number.format(matches.length), total: number.format(ALL.length) })}</p>
          <ul className="compat-sum" aria-label={c.legendH}>
            {USED.map((s) => (
              <li key={s}>
                <Pill kind={stateKind(s)}>{t.games.states[s]}</Pill>
                <b>{matches.filter((x) => x.state === s).length}</b>
              </li>
            ))}
          </ul>
          {matches.length ? <div className="table-wrap compat-wrap" role="region" aria-labelledby="compat-caption" tabIndex={0}>
            <table className="table compat">
              <caption id="compat-caption" className="sr-only">{c.h1}</caption>
              <thead>
                <tr>{c.cols.map((col) => <th key={col} scope="col">{col}</th>)}</tr>
              </thead>
              {visible.map(({ game, cartridges }) => (
                <tbody key={game.id} id={`compat-${game.id}`}>
                  <tr className="compat-game">
                    <th scope="rowgroup" colSpan={5}>
                      <span lang="en">{game.name}</span>
                      <PlatformBadge platform={game.platform} />
                    </th>
                  </tr>
                  {cartridges.map((cart) => <Row key={cart.code} cart={cart} />)}
                </tbody>
              ))}
            </table>
          </div> : <p className="empty compat-empty">{c.filter.noResults}</p>}
          <p className="note">{c.codeHelp}</p>
        </div>
      </section>

      {DESKTOP_SHOWN && <FeatureTable />}

      <section className="sec" aria-labelledby="h-legend">
        <div className="wrap">
          <div className="sec-head"><h2 id="h-legend">{c.legendH}</h2></div>
          <ul className="grid grid-3">
            {USED.map((s) => (
              <li key={s} className="card">
                <div className="row"><Pill kind={stateKind(s)}>{t.games.states[s]}</Pill></div>
                <p>{c.legend[s]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="band">
            <div>
              <h2>{c.needH}</h2>
              <p>{c.needP}</p>
            </div>
            <div className="cta-row">
              <Btn href={href(lang, 'guide')} icon="book">{c.needGuide}</Btn>
              <Btn href={href(lang, 'download')} kind="act" icon="download">{t.nav.download}</Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="band">
            <div>
              <h2>{c.reportH}</h2>
              <p>{c.reportP}</p>
            </div>
            <div className="cta-row">
              <Btn href={LINKS.discord} kind="blue" icon="discord">Discord</Btn>
              <Btn href={href(lang, 'faq')} icon="alert">{t.nav.faq}</Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


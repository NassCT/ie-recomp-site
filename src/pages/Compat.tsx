import { Btn, PageHero, PlatformBadge, Pill, regionLabel, stateKind } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { href } from '../lib/site-url.ts';
import { fill } from '../i18n/index.ts';
import { GAMES, LINKS, type Cartridge, type State } from '../data/site.ts';
import { latestVersion } from '../data/releases.ts';
import { FeatureTable } from '../components/NextRelease.tsx';
import { DESKTOP_SHOWN } from '../data/next-release.ts';

const STATES: State[] = ['playable', 'preview', 'soon'];
const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
const ALL: Cartridge[] = GAMES.flatMap((g) => g.cartridges);
// Only the statuses some cartridge has.
const USED = STATES.filter((s) => ALL.some((x) => x.state === s));

function Row({ cart }: { cart: Cartridge }) {
  const { t } = useSite();
  const c = t.compat;
  const edition = t.names.editions[cart.edition];
  const sub = norm(edition) === norm(cart.title) ? null : edition;
  return (
    <tr>
      <th scope="row" data-label={c.cols[0]}>
        <span lang={cart.langs.length === 1 ? cart.langs[0] : 'en'} className="compat-title">{cart.title}</span>
        {sub && <small className="compat-sub">{sub}</small>}
      </th>
      <td data-label={c.cols[1]}>{regionLabel(t, cart)}</td>
      <td data-label={c.cols[2]}><code className="cart-code">{cart.code}</code></td>
      <td data-label={c.cols[3]}><Pill kind={stateKind(cart.state)}>{t.games.states[cart.state]}</Pill></td>
      <td data-label={c.cols[4]} className="compat-note">{c.notes[cart.note]}</td>
    </tr>
  );
}

export function Compat() {
  const { lang, t } = useSite();
  const c = t.compat;
  const versions = { launcher: latestVersion('launcher') ?? '', kit: latestVersion('kitDs') ?? '', kit3ds: latestVersion('kit3ds') ?? '' };
  return (
    <>
      <PageHero title={c.h1} lead={c.lead}>
        <p className="note">{fill(c.current, versions)} · <a href={href(lang, 'news')}>{t.nav.news}</a></p>
      </PageHero>
      <section className="sec sec-tight">
        <div className="wrap">
          <ul className="compat-sum" aria-label={c.legendH}>
            {USED.map((s) => (
              <li key={s}>
                <Pill kind={stateKind(s)}>{t.games.states[s]}</Pill>
                <b>{ALL.filter((x) => x.state === s).length}</b>
              </li>
            ))}
          </ul>
          <div className="table-wrap compat-wrap" role="region" aria-labelledby="compat-caption" tabIndex={0}>
            <table className="table compat">
              <caption id="compat-caption" className="sr-only">{c.h1}</caption>
              <thead>
                <tr>{c.cols.map((col) => <th key={col} scope="col">{col}</th>)}</tr>
              </thead>
              {GAMES.map((game) => (
                <tbody key={game.id} id={`compat-${game.id}`}>
                  <tr className="compat-game">
                    <th scope="rowgroup" colSpan={5}>
                      <span lang="en">{game.name}</span>
                      <PlatformBadge platform={game.platform} />
                    </th>
                  </tr>
                  {game.cartridges.map((cart) => <Row key={cart.code} cart={cart} />)}
                </tbody>
              ))}
            </table>
          </div>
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


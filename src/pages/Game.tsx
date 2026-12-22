// One page per game (/games/inazuma-eleven/…): what it is, what the port adds, its cartridges.
import { Compare, type CompareItem } from '../components/Compare.tsx';
import { Cartridges } from '../components/Cartridges.tsx';
import { Icon } from '../components/Icon.tsx';
import { Btn, PageHero, PlatformBadge, Pill, SectionHead } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { href } from '../lib/site-url.ts';
import { GAMES, IE1_SCENES, LINKS, SCENES, type Game, type GameId } from '../data/site.ts';

/** Captures of the game: the home page's for Inazuma Eleven 2 and 3, its own for the first one. */
function useScenes(id: GameId): CompareItem[] {
  const { t } = useSite();
  const home = t.home.compare.scenes;
  if (id === 'ie1') {
    const { beforeLabel, afterLabel } = home[0];
    return IE1_SCENES.map((s, i) => ({ ...s, text: { ...t.gamePages.ie1Scenes[i], beforeLabel, afterLabel } }));
  }
  const platform = id === 'ie2' ? 'ds' : '3ds';
  return SCENES.flatMap((s, i) => (s.platform === platform ? [{ ...s, text: home[i] }] : []));
}

function GameView({ id }: { id: GameId }) {
  const { lang, t } = useSite();
  const g = t.gamePages[id];
  const c = t.gamePages.common;
  const index = GAMES.findIndex((x) => x.id === id);
  const game: Game = GAMES[index];
  const playable = game.status === 'playable';
  return (
    <>
      <PageHero title={g.h1} lead={g.lead}>
        <div className="row game-state">
          <PlatformBadge platform={game.platform} />
          <Pill kind={playable ? 'ok' : 'dev'}>{t.games.cards[index].status}</Pill>
        </div>
        <div className="cta-row">
          {playable
            ? <Btn href={href(lang, 'download')} kind="act" icon="download">{c.play}</Btn>
            : <Btn href={LINKS.discord} kind="blue" icon="discord">{c.follow}</Btn>}
          <Btn href={href(lang, 'compat', `compat-${id}`)} icon="cartridge">{c.carts}</Btn>
        </div>
      </PageHero>

      <section className="sec sec-tight" aria-labelledby="h-compare">
        <div className="wrap">
          <SectionHead id="h-compare" title={c.compareH} />
          <Compare items={useScenes(id)} />
        </div>
      </section>

      <section className="sec" aria-labelledby="h-about">
        <div className="wrap">
          <SectionHead id="h-about" title={c.aboutH} />
          <div className="game-about">{g.about.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-points">
        <div className="wrap">
          <SectionHead id="h-points" title={c.pointsH} />
          <ul className="grid grid-2">
            {g.points.map((p) => (
              <li key={p.title} className="card">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-carts">
        <div className="wrap">
          <SectionHead id="h-carts" title={playable ? c.cartsH : c.cartsSoonH} sub={c.cartsP} />
          <div className={`card game game-${id}`}><Cartridges game={game} /></div>
          <p className="more"><a href={href(lang, 'compat')}>{t.nav.compat}<Icon name="arrow-right" /></a></p>
        </div>
      </section>

      {playable && (
        <section className="sec" aria-labelledby="h-how">
          <div className="wrap">
            <SectionHead id="h-how" title={c.howH} />
            <ol className="pipeline">
              {c.how.map((s, i) => (
                <li key={s.title} className={`step step-${i + 1}`}>
                  <span className="num" aria-hidden="true">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p className="sub">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="more"><a href={href(lang, 'guide')}>{t.guide.h1}<Icon name="arrow-right" /></a></p>
          </div>
        </section>
      )}

      <section className="sec" aria-labelledby="h-faq">
        <div className="wrap narrow">
          <SectionHead id="h-faq" title={c.faqH} />
          <div className="qa">
            {g.faq.map((x, i) => (
              <details key={x.q} open={i === 0}>
                <summary><span>{x.q}</span><Icon name="chevron" className="ic chev" /></summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-others">
        <div className="wrap">
          <SectionHead id="h-others" title={c.othersH} />
          <ul className="grid grid-2">
            {GAMES.map((o, i) => o.id !== id && (
              <li key={o.id} className={`card game-mini game-${o.id}`}>
                <div className="row">
                  <PlatformBadge platform={o.platform} />
                  <Pill kind={o.status === 'playable' ? 'ok' : 'dev'}>{t.games.cards[i].status}</Pill>
                </div>
                <h3><a href={href(lang, o.id)}>{t.gamePages[o.id].h1}</a></h3>
                <p>{t.home.gamesPreview[i].desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export const Ie1 = () => <GameView id="ie1" />;
export const Ie2 = () => <GameView id="ie2" />;
export const Ie3 = () => <GameView id="ie3" />;

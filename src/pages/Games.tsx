import { useState } from 'react';
import { Icon } from '../components/Icon.tsx';
import { PageHero, Picture, PlatformBadge, Pill, SectionHead } from '../components/ui.tsx';
import { Cartridges } from '../components/Cartridges.tsx';
import { useSite } from '../lib/context.tsx';
import { href } from '../lib/site-url.ts';
import { GALLERY, GAMES, gameKind, LINKS, type Game } from '../data/site.ts';

type Filter = 'all' | 'ds' | '3ds' | 'playable' | 'dev';
const FILTERS: Filter[] = ['all', 'ds', '3ds', 'playable', 'dev'];

const keep = (g: Game, f: Filter) => f === 'all' || g.platform === f || g.status === f;

// Cloud saves, online play, Android app: the order of games.roadmap in the dictionaries.
const HORIZON_ICONS = [['lock', 'cyan'], ['globe', 'amber'], ['smartphone', 'green']] as const;

const MARKS: Record<string, string> = { '✓': 'ok', '◐': 'part', '○': 'no' };

/** Matrix cell: the leading ✓ ◐ ○ sign becomes a coloured mark (the sign stays for screen readers). */
function Cell({ text }: { text: string }) {
  const kind = MARKS[text[0]];
  if (!kind) return <>{text}</>;
  return (
    <>
      <span className={`mark mark-${kind}`} aria-hidden="true" />
      <span className="sr-only">{text[0]}</span>
      {text.slice(1).trim()}
    </>
  );
}

export function Games() {
  const { lang, t } = useSite();
  const g = t.games;
  const [filter, setFilter] = useState<Filter>('all');
  return (
    <>
      <PageHero title={g.h1} lead={g.lead} />
      <section className="sec sec-tight">
        <div className="wrap">
          <div className="chips js-only" role="group" aria-label={g.h1}>
            {FILTERS.filter((f) => GAMES.some((game) => keep(game, f))).map((f) => (
              <button key={f} type="button" className={filter === f ? 'on' : undefined} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {g.filters[f]}
              </button>
            ))}
          </div>
          <div className="games">
            {GAMES.map((game, i) => {
              const card = g.cards[i];
              return (
                <article key={game.id} id={game.id} className={`card game game-${game.id}`} hidden={!keep(game, filter)}>
                  <header>
                    <div className="row">
                      <PlatformBadge platform={game.platform} />
                      <Pill kind={gameKind(game)}>{card.status}</Pill>
                    </div>
                    <h2 lang="en">{game.name}</h2>
                    <p className="meta">{card.subtitle}</p>
                  </header>
                  <p>{card.summary}</p>
                  <ul className="tags">
                    {card.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <Cartridges game={game} />
                  <p className="more"><a href={href(lang, game.id)}>{t.gamePages[game.id].h1}<Icon name="arrow-right" /></a></p>
                </article>
              );
            })}
          </div>
          <p className="more"><a href={href(lang, 'compat')}>{t.nav.compat}<Icon name="arrow-right" /></a></p>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-gallery">
        <div className="wrap">
          <SectionHead id="h-gallery" title={g.galleryH} sub={g.gallerySub} />
          <ul className="grid grid-3 gallery">
            {GALLERY.map((item, i) => (
              <li key={item.shot.file}>
                <figure className="card shot">
                  <Picture shot={item.shot} alt={g.gallery[i].alt} sizes="(max-width: 760px) 100vw, 380px" />
                  <figcaption>
                    <span className={`badge badge-${item.platform}`}>{g.gallery[i].badge}</span>
                    <h3>{g.gallery[i].title}</h3>
                    <p>{g.gallery[i].caption}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="more"><a href={href(lang, 'home', 'h-compare')}>{g.galleryCta}<Icon name="arrow-right" /></a></p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead id="h-matrix" title={g.matrixH} sub={g.matrixSub} />
          <div className="table-wrap" role="region" aria-labelledby="h-matrix" tabIndex={0}>
            <table className="table matrix">
              <thead>
                <tr>{g.matrixCols.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
              </thead>
              <tbody>
                {g.matrixRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, j) => (j === 0 ? <th key={j} scope="row">{cell}</th> : <td key={j}><Cell text={cell} /></td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Work in progress, not the next release: always shown, with no date and no promise. */}
      <section className="sec" aria-labelledby="h-horizon">
        <div className="wrap">
          <SectionHead id="h-horizon" title={g.roadmapH} sub={g.roadmapP} />
          <ul className="grid grid-3 features">
            {g.roadmap.map((item, i) => {
              const [icon, accent] = HORIZON_ICONS[i];
              return (
                <li key={item.h} className="card">
                  <span className={`tile tile-${accent}`}><Icon name={icon} /></span>
                  <h3>{item.h}</h3>
                  <p>{item.p}</p>
                  <p className="small">{item.state}</p>
                </li>
              );
            })}
          </ul>
          <div className="cta-row">
            <a className="btn btn-glass" href={LINKS.discord}><span className="btn-box"><Icon name="discord" /></span><span className="btn-tx">Discord</span></a>
            <a className="btn btn-glass" href={LINKS.repo}><span className="btn-box"><Icon name="github" /></span><span className="btn-tx">GitHub</span></a>
          </div>
        </div>
      </section>
    </>
  );
}

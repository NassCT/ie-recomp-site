import { Backdrop } from '../components/Backdrop.tsx';
import { Compare } from '../components/Compare.tsx';
import { Icon } from '../components/Icon.tsx';
import { Btn, Picture, PlatformBadge, Pill, SectionHead } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { href } from '../lib/site-url.ts';
import { fill } from '../i18n/index.ts';
import { FEATURE_ICONS, GAMES, HOME_FACT_ICONS, gameKind, LINKS, PIPELINE_ICONS, SCENES } from '../data/site.ts';
import { latestVersion } from '../data/releases.ts';
import { DESKTOP_SHOWN } from '../data/next-release.ts';
import { WhatsNew } from '../components/NextRelease.tsx';

export function Home() {
  const { lang, t } = useSite();
  const h = t.home;
  return (
    <>
      <section className="hero">
        <Backdrop />
        <div className="speed" aria-hidden="true" />
        <div className="wrap hero-in">
          <div className="hero-tx">
            <a className="news-pill" href={href(lang, 'news')}>
              <Icon name="bolt" />
              <span>{fill(h.newsBadge, { launcher: latestVersion('launcher') ?? '', kit: latestVersion('kitDs') ?? '' })}</span>
              <Icon name="arrow-right" className="ic news-arrow" />
            </a>
            <p className="kicker">{h.kicker}</p>
            <h1>{h.h1}</h1>
            <p className="lead">{h.lead}</p>
            <div className="cta-row">
              <Btn href={href(lang, 'download')} kind="act" icon="download">{h.ctaDownload}</Btn>
              <Btn href={href(lang, 'guide')} icon="book">{h.ctaGuide}</Btn>
            </div>
            <ul className="facts">
              {h.facts.map((f, i) => (
                <li key={f}><Icon name={HOME_FACT_ICONS[i]} />{f}</li>
              ))}
            </ul>
          </div>
          <div className="hero-shot" aria-hidden="true">
            <div className="frame">
              <Picture shot={SCENES[1].after} alt="" eager sizes="(max-width: 960px) 90vw, 560px" />
            </div>
            <div className="frame frame-sm">
              <Picture shot={SCENES[2].after} alt="" sizes="(max-width: 960px) 50vw, 300px" />
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-compare">
        <div className="wrap">
          <SectionHead id="h-compare" title={h.compare.heading} sub={h.compare.sub} />
          <Compare />
        </div>
      </section>

      {DESKTOP_SHOWN && <WhatsNew />}

      <section className="sec" aria-labelledby="h-features">
        <div className="wrap">
          <SectionHead id="h-features" title={h.featuresH} sub={h.featuresSub} />
          <ul className="grid grid-4 features">
            {h.features.map((f, i) => {
              const [icon, accent] = FEATURE_ICONS[i];
              return (
                <li key={f.title} className="card">
                  <span className={`tile tile-${accent}`}><Icon name={icon} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-how">
        <div className="wrap">
          <SectionHead id="h-how" title={h.howH} sub={h.howSub} />
          <ol className="pipeline" aria-label={h.pipelineAria}>
            {h.pipeline.map((s, i) => (
              <li key={s.title} className={`step step-${i + 1}`}>
                <span className="num">{i + 1}</span>
                <Icon name={PIPELINE_ICONS[i]} className="ic step-ic" />
                <h3>{s.title}</h3>
                <p className="sub">{s.sub}</p>
              </li>
            ))}
          </ol>
          <p className="more"><a href={href(lang, 'guide')}>{h.howCta}<Icon name="arrow-right" /></a></p>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-games">
        <div className="wrap">
          <SectionHead id="h-games" title={h.gamesH} sub={h.gamesSub} />
          <ul className="grid grid-3">
            {GAMES.map((g, i) => {
              const p = h.gamesPreview[i];
              return (
                <li key={g.id} className={`card game-mini game-${g.id}`}>
                  <div className="row">
                    <PlatformBadge platform={g.platform} />
                    <Pill kind={gameKind(g)}>{p.status}</Pill>
                  </div>
                  <h3 lang="en"><a href={href(lang, g.id)}>{g.name}</a></h3>
                  <p className="meta">{p.regions}</p>
                  <p>{p.desc}</p>
                </li>
              );
            })}
          </ul>
          <p className="more"><a href={href(lang, 'games')}>{h.gamesCta}<Icon name="arrow-right" /></a></p>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-ie3">
        <div className="wrap">
          <div className="card ie3-teaser">
            <div className="ie3-tx">
              <p className="kicker">{h.ie3.kicker}</p>
              <h2 id="h-ie3">{h.ie3.h}</h2>
              <p>{h.ie3.p}</p>
              <ul className="tags">
                {h.ie3.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <div className="cta-row">
                <Btn href={href(lang, 'compat', 'compat-ie3')} icon="cartridge">{h.ie3.cta}</Btn>
                <Btn href={LINKS.discord} kind="blue" icon="discord">{h.ie3.follow}</Btn>
              </div>
            </div>
            <figure className="ie3-shot">
              <Picture shot={SCENES[2].after} alt={h.ie3.alt} sizes="(max-width: 960px) 100vw, 520px" />
              <figcaption><Pill kind="dev">{t.games.states.preview}</Pill></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="band">
            <div>
              <h2>{h.communityH}</h2>
              <p>{h.communityP}</p>
            </div>
            <div className="cta-row">
              <Btn href={LINKS.discord} kind="blue" icon="discord">{h.communityDiscord}</Btn>
              <Btn href={LINKS.github} icon="github">{h.communityGithub}</Btn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

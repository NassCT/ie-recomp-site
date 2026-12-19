import { Icon } from '../components/Icon.tsx';
import { Btn, PageHero, SectionHead } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { DISCORD_CHANNEL_ICONS, LINKS } from '../data/site.ts';

export function Discord() {
  const { t } = useSite();
  const d = t.discord;
  return (
    <>
      <PageHero title={d.h1} lead={d.lead}>
        <div className="cta-row">
          <Btn href={LINKS.discord} kind="blue" icon="discord">{d.joinCta}</Btn>
        </div>
        <p className="note">{d.inviteNote}</p>
        <p className="note">{d.translateNote}</p>
      </PageHero>

      <section className="sec sec-tight" aria-labelledby="h-channels">
        <div className="wrap">
          <SectionHead id="h-channels" title={d.channelsH} />
          <ul className="grid grid-5">
            {d.channels.map((c, i) => (
              <li key={c.title} className="card">
                <span className="tile tile-cyan"><Icon name={DISCORD_CHANNEL_ICONS[i]} /></span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-bugs">
        <div className="wrap split">
          <div>
            <h2 id="h-bugs">{d.bugsH}</h2>
            <p>{d.bugsP}</p>
          </div>
          <ol className="card numbered">
            {d.bugsSteps.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-rules">
        <div className="wrap split">
          <div className="card">
            <h2 id="h-rules" className="h3"><Icon name="shield" />{d.rulesH}</h2>
            <ul className="ticks">
              {d.rules.map((r) => <li key={r}><Icon name="check" />{r}</li>)}
            </ul>
          </div>
          <div className="card">
            <h2 className="h3"><Icon name="globe" />{d.contribH}</h2>
            <p>{d.contribP}</p>
            <a className="link-cta" href={LINKS.github}>{d.contribCta}<Icon name="arrow-right" /></a>
          </div>
        </div>
      </section>
    </>
  );
}

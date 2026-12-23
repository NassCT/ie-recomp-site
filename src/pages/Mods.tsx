import { Icon } from '../components/Icon.tsx';
import { PageHero, SectionHead } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { LINKS, MOD_EDITOR_ICONS, MOD_PACK_ICONS } from '../data/site.ts';
import { DESKTOP_SHOWN } from '../data/next-release.ts';
import { CodeMods } from '../components/NextRelease.tsx';

export function Mods() {
  const { t } = useSite();
  const m = t.mods;
  return (
    <>
      <PageHero title={m.h1} lead={m.lead} />
      <section className="sec sec-tight" aria-labelledby="h-how">
        <div className="wrap split">
          <div>
            <h2 id="h-how">{m.howH}</h2>
            <p>{m.howP}</p>
            <p className="more"><a href={LINKS.modsGuide}>{m.modGuideCta}<Icon name="external" /></a></p>
          </div>
          <figure className="stack card" aria-labelledby="stack-cap">
            <figcaption id="stack-cap">{m.stackTitle}</figcaption>
            <ol>
              {m.stack.map((layer, i) => (
                <li key={layer.title} className={i === m.stack.length - 1 ? 'top' : undefined}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{layer.title}</strong>
                    <small>{layer.text}</small>
                  </div>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-editors">
        <div className="wrap">
          <SectionHead id="h-editors" title={m.editorsH} />
          <ul className="grid grid-2">
            {m.editors.map((e, i) => {
              const [icon, accent] = MOD_EDITOR_ICONS[i];
              return (
                <li key={e.title} className="card">
                  <span className={`tile tile-${accent}`}><Icon name={icon} /></span>
                  <h3>{e.title}</h3>
                  <p>{e.desc}</p>
                  <ul className="ticks">
                    {e.bullets.map((b) => <li key={b}><Icon name="check" />{b}</li>)}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-packs">
        <div className="wrap">
          <SectionHead id="h-packs" title={m.packsH} />
          <ul className="grid grid-3">
            {m.packs.map((p, i) => (
              <li key={p.title} className="card">
                <span className="tile tile-cyan"><Icon name={MOD_PACK_ICONS[i]} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {DESKTOP_SHOWN && <CodeMods />}

      <section className="sec" aria-labelledby="h-rules">
        <div className="wrap">
          <SectionHead id="h-rules" title={m.rulesH} />
          <div className="grid grid-2">
            <div className="card dodont do">
              <h3><Icon name="check" />{m.doTitle}</h3>
              <ul>{m.doItems.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="card dodont dont">
              <h3><Icon name="close" />{m.dontTitle}</h3>
              <ul>{m.dontItems.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

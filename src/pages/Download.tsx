import { Icon } from '../components/Icon.tsx';
import { Btn, PageHero, Pill, SectionHead } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { fill } from '../i18n/index.ts';
import { href } from '../lib/site-url.ts';
import { latestVersion } from '../data/releases.ts';
import { CATALOGS, LINKS, PLATFORMS, TRUST_ICONS } from '../data/site.ts';

export function Download() {
  const { lang, t } = useSite();
  const d = t.download;
  const target = (h: (typeof PLATFORMS)[number]['href']) =>
    h === 'releases' ? LINKS.releases : h === 'repo' ? LINKS.repo : href(lang, 'faq', 'ios');
  return (
    <>
      <PageHero title={d.h1} lead={d.lead}>
        <div className="cta-row">
          <Btn href={LINKS.releases} kind="act" icon="download">{d.platforms[0].cta}</Btn>
          <Btn href={LINKS.repo} icon="github">{t.footer.githubLauncher}</Btn>
        </div>
        <p className="note">{fill(d.currentNote, { version: latestVersion('launcher') ?? '' })}</p>
        <nav className="platform-jump" aria-label={d.platformNav}>
          {PLATFORMS.map((platform, i) => <a key={platform.id} href={`#platform-${platform.id}`} className="platform-jump-link">
            <Icon name={platform.icon} />
            <span><strong>{d.platforms[i].name}</strong><small>{d.platforms[i].status}</small></span>
          </a>)}
        </nav>
      </PageHero>

      <section className="sec sec-tight">
        <div className="wrap">
          <ul className="grid grid-3 platforms">
            {PLATFORMS.map((p, i) => {
              const text = d.platforms[i];
              return (
                <li key={p.id} id={`platform-${p.id}`} className={`card platform state-${p.state}`}>
                  <div className="row">
                    <span className={`tile tile-${p.state === 'ok' ? 'cyan' : p.state === 'dev' ? 'amber' : 'muted'}`}><Icon name={p.icon} /></span>
                    <Pill kind={p.state}>{text.status}</Pill>
                  </div>
                  <h2 className="h3">{text.name}</h2>
                  <p>{text.desc}</p>
                  <p className="small">{text.note}</p>
                  <a className="link-cta" href={target(p.href)}>{text.cta}<Icon name="arrow-right" /></a>
                </li>
              );
            })}
            <li className="card notice">
              <span className="tile tile-amber"><Icon name="cartridge" /></span>
              <h2 className="h3">{d.cartridgeTitle}</h2>
              <p>{d.cartridgeText}</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-catalogs">
        <div className="wrap">
          <SectionHead id="h-catalogs" title={d.catalogsH} sub={d.catalogsSub} />
          <ul className="grid grid-4">
            {CATALOGS.map((c, i) => (
              <li key={c.href} className="card catalog">
                <a href={c.href}>
                  <Icon name={c.icon} />
                  <h3>{d.catalogs[i].title}</h3>
                  <p>{d.catalogs[i].text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-trust">
        <div className="wrap">
          <SectionHead id="h-trust" title={d.trustH} />
          <ul className="grid grid-4">
            {d.trust.map((x, i) => (
              <li key={x.title} className="card">
                <span className="tile tile-green"><Icon name={TRUST_ICONS[i]} /></span>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

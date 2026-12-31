// Page sections of the next release (src/data/drafts-pages.ts). The pages only render them once its
// switch is on (src/data/next-release.ts), so a normal build drops this file and its texts
// (scripts/check-site.ts checks it). The « Draft » mark is only seen in a preview.
import { Icon, type IconName } from './Icon.tsx';
import { Btn, Pill, SectionHead, type PillKind } from './ui.tsx';
import { useSite } from '../lib/context.tsx';
import { fill, frenchTypography } from '../i18n/index.ts';
import { href } from '../lib/site-url.ts';
import { GAMES, type Accent } from '../data/site.ts';
import { DESKTOP_DRAFT, IE3_SHOWN, NEXT_RELEASE } from '../data/next-release.ts';
import {
  DRAFT_FEATURE_SUPPORT, DRAFT_PAGES, NATIVE_MODS_DOC, NATIVE_MODS_EXAMPLES, type Support,
} from '../data/drafts-pages.ts';

const DraftMark = () => (DESKTOP_DRAFT ? <div className="row"><Pill kind="dev">Draft</Pill></div> : null);

const KIND: Record<Support, PillKind> = { yes: 'ok', part: 'dev', no: 'muted' };

function useDraftTexts() {
  const { lang } = useSite();
  const d = DRAFT_PAGES[lang];
  const typo = (s: string) => (lang === 'fr' ? frenchTypography(s) : s);
  return { lang, d, typo };
}

/** Compatibility page: which feature each game has. */
export function FeatureTable() {
  const { d, typo } = useDraftTexts();
  const f = d.features;
  return (
    <section className="sec">
      <div className="wrap">
        <DraftMark />
        <SectionHead id="h-features" title={typo(f.h)} sub={typo(f.lead)} />
        <div className="table-wrap" role="region" aria-labelledby="h-features" tabIndex={0}>
          <table className="table feature-table" role="table" aria-labelledby="h-features">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">{typo(f.col)}</th>
                {GAMES.map((g) => <th key={g.id} scope="col" role="columnheader" lang="en">{g.name}</th>)}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {f.rows.map((row, i) => (
                <tr key={row.name} role="row">
                  <th scope="row" role="rowheader">
                    {typo(row.name)}
                    {row.note && <small className="compat-sub">{typo(row.note)}</small>}
                  </th>
                  {DRAFT_FEATURE_SUPPORT[i].map((s, j) => (
                    // Inazuma Eleven 3 has nothing to offer before it is out itself.
                    <td role="cell" key={GAMES[j].id} data-game={GAMES[j].name}>
                      {GAMES[j].id === 'ie3' && !IE3_SHOWN
                        ? <Pill kind="muted">{f.unreleased}</Pill>
                        : <Pill kind={KIND[s]}>{f.support[s]}</Pill>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/** Mods page: what code mods are, the trust warning, the examples and the guide. */
export function CodeMods() {
  const { lang, d, typo } = useDraftTexts();
  const c = d.codeMods;
  return (
    <section className="sec" aria-labelledby="h-code-mods">
      <div className="wrap">
        <DraftMark />
        <div className="split">
          <div>
            <h2 id="h-code-mods">{typo(c.h)}</h2>
            <p>{typo(c.p)}</p>
            <ul className="ticks">
              {c.can.map((x) => <li key={x}><Icon name="check" />{typo(x)}</li>)}
            </ul>
            <div className="cta-row">
              <Btn href={NATIVE_MODS_DOC[lang]} kind="act" icon="book">{typo(c.guide)}</Btn>
              <Btn href={NATIVE_MODS_EXAMPLES} icon="github">{typo(c.examplesLink)}</Btn>
            </div>
          </div>
          <div className="card dodont dont">
            <h3><Icon name="alert" />{typo(c.warnH)}</h3>
            <p>{typo(c.warnP)}</p>
          </div>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: 'clamp(40px, 6vw, 72px)' }}>
        <SectionHead title={typo(c.examplesH)} />
        <ul className="grid grid-3">
          {c.examples.map((e) => (
            <li key={e.title} className="card">
              <span className="tile tile-cyan"><Icon name="cpu" /></span>
              <h3>{typo(e.title)}</h3>
              <p>{typo(e.text)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const NEW_ICONS: readonly [IconName, Accent][] = [
  ['widescreen', 'cyan'], ['bolt', 'amber'], ['trophy', 'amber'],
  ['monitor', 'amber'], ['sliders', 'green'], ['shield', 'green'], ['globe', 'green'],
];

/** Home page: what a player gets with this version. */
export function WhatsNew() {
  const { lang, d, typo } = useDraftTexts();
  const n = d.whatsNew;
  const versions = { launcher: NEXT_RELEASE.desktop.launcher, kit: NEXT_RELEASE.desktop.kitDs };
  return (
    <section className="sec" aria-labelledby="h-new">
      <div className="wrap">
        <DraftMark />
        <SectionHead id="h-new" title={typo(n.h)} sub={typo(fill(n.lead, versions))} />
        <ul className="grid grid-3">
          {n.items.map((x, i) => (
            <li key={x.title} className="card">
              <span className={`tile tile-${NEW_ICONS[i][1]}`}><Icon name={NEW_ICONS[i][0]} /></span>
              <h3>{typo(x.title)}</h3>
              <p>{typo(x.text)}</p>
            </li>
          ))}
        </ul>
        <p className="more"><a href={href(lang, 'news')}>{typo(n.more)}<Icon name="arrow-right" /></a></p>
      </div>
    </section>
  );
}

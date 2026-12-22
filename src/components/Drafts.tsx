// Page sections of the next release (src/data/drafts-pages.ts). The pages only render them when
// SHOW_DRAFTS is on, so a normal build drops this file and its texts (scripts/check-site.ts checks it).
// The « Draft » mark is only seen in a preview, so it is not translated.
import { Icon } from './Icon.tsx';
import { Btn, Pill, SectionHead, type PillKind } from './ui.tsx';
import { useSite } from '../lib/context.tsx';
import { frenchTypography } from '../i18n/index.ts';
import { GAMES } from '../data/site.ts';
import {
  DRAFT_FEATURE_SUPPORT, DRAFT_PAGES, NATIVE_MODS_DOC, NATIVE_MODS_EXAMPLES, type Support,
} from '../data/drafts-pages.ts';

const KIND: Record<Support, PillKind> = { yes: 'ok', part: 'dev', no: 'muted' };

function useDraftTexts() {
  const { lang } = useSite();
  const d = DRAFT_PAGES[lang];
  const typo = (s: string) => (lang === 'fr' ? frenchTypography(s) : s);
  return { lang, d, typo };
}

/** Compatibility page: which feature each game has. */
export function FeatureTableDraft() {
  const { d, typo } = useDraftTexts();
  const f = d.features;
  return (
    <section className="sec" aria-labelledby="h-features">
      <div className="wrap">
        <div className="row"><Pill kind="dev">Draft</Pill></div>
        <SectionHead id="h-features" title={typo(f.h)} sub={typo(f.lead)} />
        <div className="table-wrap" role="region" aria-labelledby="h-features" tabIndex={0}>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">{typo(f.col)}</th>
                {GAMES.map((g) => <th key={g.id} scope="col" lang="en">{g.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {f.rows.map((row, i) => (
                <tr key={row.name}>
                  <th scope="row">
                    {typo(row.name)}
                    {row.note && <small className="compat-sub">{typo(row.note)}</small>}
                  </th>
                  {DRAFT_FEATURE_SUPPORT[i].map((s, j) => (
                    <td key={GAMES[j].id}><Pill kind={KIND[s]}>{f.support[s]}</Pill></td>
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
export function CodeModsDraft() {
  const { lang, d, typo } = useDraftTexts();
  const c = d.codeMods;
  return (
    <section className="sec" aria-labelledby="h-code-mods">
      <div className="wrap">
        <div className="row"><Pill kind="dev">Draft</Pill></div>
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

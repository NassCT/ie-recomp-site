import { Icon } from '../components/Icon.tsx';
import { CopyButton, PageHero, SectionHead } from '../components/ui.tsx';
import { useSite } from '../lib/context.tsx';
import { GUIDE_COMMANDS } from '../data/site.ts';

export function Guide() {
  const { t } = useSite();
  const g = t.guide;
  return (
    <>
      <PageHero title={g.h1} lead={g.lead} />
      <section className="sec sec-tight">
        <div className="wrap">
          <ol className="steps">
            {g.steps.map((s, i) => (
              <li key={s.title} className="card gstep">
                <span className="num" aria-hidden="true">{i + 1}</span>
                <div>
                  <h2 className="h3">{s.title}</h2>
                  <p>{s.summary}</p>
                  <ul className="ticks">
                    {s.bullets.map((b) => <li key={b}><Icon name="check" />{b}</li>)}
                  </ul>
                  {GUIDE_COMMANDS[i].length > 0 && (
                    <ul className="cmds">
                      {GUIDE_COMMANDS[i].map((c) => (
                        <li key={c.cmd}>
                          <span className="cmd-label">{c.label}</span>
                          <code translate="no" tabIndex={0}>{c.cmd}</code>
                          <CopyButton text={c.cmd} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className="more"><a href={g.fullGuideUrl}>{g.fullGuideCta}<Icon name="external" /></a></p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead id="h-controls" title={g.controlsH} sub={g.controlsSub} />
          <div className="table-wrap" role="region" aria-labelledby="h-controls" tabIndex={0}>
            <table className="table controls-table" role="table" aria-labelledby="h-controls">
              <thead role="rowgroup">
                <tr role="row">{g.controlsCols.map((c) => <th key={c} scope="col" role="columnheader">{c}</th>)}</tr>
              </thead>
              <tbody role="rowgroup">
                {g.controlsRows.map((row) => (
                  <tr key={row[0]} role="row">
                    {row.map((cell, j) => (j === 0 ? <th key={j} scope="row" role="rowheader">{cell}</th> : <td key={j} role="cell" data-control={g.controlsCols[j]}>{cell}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <aside className="tip">
            <Icon name="widescreen" />
            <div>
              <h3>{g.pipTipTitle}</h3>
              <p>{g.pipTipBody}</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="sec" aria-labelledby="h-trouble">
        <div className="wrap narrow">
          <SectionHead id="h-trouble" title={g.troubleH} sub={g.troubleSub} />
          <div className="qa">
            {g.trouble.map((x) => (
              <details key={x.q}>
                <summary><span>{x.q}</span><Icon name="chevron" className="ic chev" /></summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

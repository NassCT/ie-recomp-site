// Before / after slider over real captures of the games running in the port.
import { useState, type CSSProperties } from 'react';
import { Picture, PlatformBadge } from './ui.tsx';
import { useSite } from '../lib/context.tsx';
import { tabIndexForKey } from '../lib/keyboard.ts';
import { SCENES, type Platform, type Shot } from '../data/site.ts';

export interface CompareItem {
  id: string;
  platform: Platform;
  before: Shot;
  after: Shot;
  text: { tab: string; caption: string; beforeAlt: string; afterAlt: string; beforeLabel: string; afterLabel: string };
}

/** `items`: the captures to compare; by default those of the home page. */
export function Compare({ items }: { items?: readonly CompareItem[] }) {
  const { t } = useSite();
  const c = t.home.compare;
  const scenes: readonly CompareItem[] = items ?? SCENES.map((s, i) => ({ ...s, text: c.scenes[i] }));
  const single = scenes.length === 1; // no tabs for one capture
  const [scene, setScene] = useState(0);
  const [pos, setPos] = useState(50);
  const s = scenes[scene];
  const text = s.text;
  const style = { '--pos': `${pos}%` } as CSSProperties;

  return (
    <div className="cmp">
      {!single && <div className="cmp-tabs js-only" role="tablist" aria-label={t.ui.sceneTabs}>
        {scenes.map((sc, i) => (
          <button
            key={sc.id}
            type="button"
            role="tab"
            id={`cmp-tab-${sc.id}`}
            aria-selected={i === scene}
            aria-controls="cmp-panel"
            tabIndex={i === scene ? 0 : -1}
            className={i === scene ? 'on' : undefined}
            onClick={() => setScene(i)}
            onKeyDown={(e) => {
              const next = tabIndexForKey(e.key, i, scenes.length);
              if (next === null) return;
              e.preventDefault(); // these keys navigate tabs, not the page
              setScene(next);
              (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
            }}
          >
            <span className="tag">{sc.platform === 'ds' ? 'DS' : '3DS'}</span>
            {sc.text.tab}
          </button>
        ))}
      </div>}
      <div id="cmp-panel" {...(single ? {} : { role: 'tabpanel', 'aria-labelledby': `cmp-tab-${s.id}` })}>
      <figure className="cmp-fig">
          <div className="cmp-stage" style={style}>
            <Picture key={`b-${s.id}`} shot={s.before} alt={text.beforeAlt} sizes="(max-width: 1200px) 100vw, 1140px" className="cmp-before" />
            <div className="cmp-after">
              <Picture key={`a-${s.id}`} shot={s.after} alt={text.afterAlt} sizes="(max-width: 1200px) 100vw, 1140px" />
            </div>
            <span className="cmp-label left">{text.beforeLabel}</span>
            <span className="cmp-label right">{text.afterLabel}</span>
            <span className="cmp-handle js-only" aria-hidden="true"><i /></span>
            <input
              className="cmp-range js-only"
              type="range"
              min={0}
              max={100}
              value={pos}
              aria-label={c.rangeAria}
              aria-valuetext={`${pos}%`}
              onChange={(e) => setPos(Number(e.target.value))}
            />
          </div>
          <figcaption>
            <PlatformBadge platform={s.platform} />
            <span>{text.caption}</span>
          </figcaption>
        </figure>
      </div>
      <p className="cmp-note"><span className="hint js-only">{c.hint} · </span>{c.captionRight}</p>
    </div>
  );
}

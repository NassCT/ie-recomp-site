// Before / after slider over real captures of the games running in the port.
import { useState, type CSSProperties } from 'react';
import { Picture, PlatformBadge } from './ui.tsx';
import { useSite } from '../lib/context.tsx';
import { SCENES } from '../data/site.ts';

export function Compare() {
  const { t } = useSite();
  const c = t.home.compare;
  const [scene, setScene] = useState(0);
  const [pos, setPos] = useState(50);
  const s = SCENES[scene];
  const text = c.scenes[scene];
  const style = { '--pos': `${pos}%` } as CSSProperties;

  return (
    <div className="cmp">
      <div className="cmp-tabs js-only" role="tablist" aria-label={t.ui.sceneTabs}>
        {SCENES.map((sc, i) => (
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
              if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
              const next = (i + (e.key === 'ArrowRight' ? 1 : SCENES.length - 1)) % SCENES.length;
              setScene(next);
              (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
            }}
          >
            <span className="tag">{sc.platform === 'ds' ? 'DS' : '3DS'}</span>
            {c.scenes[i].tab}
          </button>
        ))}
      </div>
      <figure className="cmp-fig" id="cmp-panel" role="tabpanel" aria-labelledby={`cmp-tab-${s.id}`}>
        <div className="cmp-stage" style={style}>
          <Picture key={`b-${s.id}`} shot={s.before} alt={text.beforeAlt} sizes="(max-width: 1200px) 100vw, 1140px" className="cmp-before" />
          <div className="cmp-after">
            <Picture key={`a-${s.id}`} shot={s.after} alt={text.afterAlt} sizes="(max-width: 1200px) 100vw, 1140px" />
          </div>
          <span className="cmp-label left">{text.beforeLabel}</span>
          <span className="cmp-label right">{text.afterLabel}</span>
          <span className="cmp-handle" aria-hidden="true"><i /></span>
          <input
            className="cmp-range"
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
      <p className="cmp-note"><span className="hint js-only">{c.hint} · </span>{c.captionRight}</p>
    </div>
  );
}

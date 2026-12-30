// Small shared building blocks: buttons, section headings, badges, pictures, links.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { copyText } from '../lib/clipboard.ts';
import { Icon, type IconName } from './Icon.tsx';
import { useSite } from '../lib/context.tsx';
import { asset } from '../lib/site-url.ts';
import type { Cartridge, Platform, Shot, State } from '../data/site.ts';

type BtnKind = 'act' | 'glass' | 'blue';

/** Slanted button, like the launcher's. External links open in the same tab. */
export function Btn(props: { href: string; kind?: BtnKind; icon?: IconName; children: ReactNode; small?: boolean; className?: string }) {
  const { href, kind = 'glass', icon, children, small, className = '' } = props;
  return (
    <a className={`btn btn-${kind}${small ? ' btn-sm' : ''} ${className}`.trim()} href={href}>
      {icon && <span className="btn-box"><Icon name={icon} /></span>}
      <span className="btn-tx">{children}</span>
    </a>
  );
}

export function SectionHead({ id, title, sub, center }: { id?: string; title: string; sub?: string; center?: boolean }) {
  return (
    <div className={`sec-head${center ? ' center' : ''}`}>
      <h2 id={id}>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function PageHero({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
    </section>
  );
}

export function PlatformBadge({ platform }: { platform: Platform }) {
  const { t } = useSite();
  return <span className={`badge badge-${platform}`}>{t.names.platforms[platform]}</span>;
}

export type PillKind = 'ok' | 'dev' | 'muted';
export function Pill({ kind, children }: { kind: PillKind; children: ReactNode }) {
  return <span className={`pill pill-${kind}`}><i aria-hidden="true" />{children}</span>;
}

export const stateKind = (s: State): PillKind => (s === 'playable' ? 'ok' : 'dev');

/** "Region · Language" label of a cartridge, in the page's language. */
export function regionLabel(t: ReturnType<typeof useSite>['t'], cart: Cartridge): string {
  const langs = cart.langs.map((l) => t.names.languages[l]).join(' / ');
  return `${t.names.regions[cart.region]} · ${langs}`;
}

/** Game screenshot with a phone-sized variant (name-640.webp) and the full 1280 × 720 file. */
export function Picture({ shot, alt, sizes = '(max-width: 760px) 100vw, 640px', eager, className }: {
  shot: Shot; alt: string; sizes?: string; eager?: boolean; className?: string;
}) {
  return (
    <img
      className={className}
      src={asset(`media/${shot.file}.webp`)}
      srcSet={[
        `${asset(`media/${shot.file}-640.webp`)} 640w`,
        ...(shot.mid ? [`${asset(`media/${shot.file}-960.webp`)} 960w`] : []),
        `${asset(`media/${shot.file}.webp`)} 1280w`,
      ].join(', ')}
      sizes={sizes}
      width={shot.width}
      height={shot.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      {...(eager ? { fetchPriority: 'high' as const } : {})}
    />
  );
}

/** Turns bare URLs and the contact address of a sentence into links. */
export function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[\w\-.~:/?#@!$&'*+=%]*[\w/#=-]|[\w.+-]+@ierecomp\.com)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (i % 2 === 0) return p;
        const url = p.includes('@') && !p.startsWith('http') ? `mailto:${p}` : p;
        return <a key={i} className="bare" href={url}>{p.replace(/^https?:\/\//, '')}</a>;
      })}
    </>
  );
}

/** Copy-to-clipboard button for shell commands. */
export function CopyButton({ text }: { text: string }) {
  const { t } = useSite();
  const [state, setState] = useState<'idle' | 'copying' | 'done' | 'failed'>('idle');
  const button = useRef<HTMLButtonElement>(null);
  const active = useRef(true);
  const busy = useRef(false);
  const reset = useRef<number | null>(null);
  useEffect(() => {
    active.current = true;
    return () => { active.current = false; if (reset.current !== null) window.clearTimeout(reset.current); };
  }, []);
  const copy = async () => {
    if (busy.current) return;
    busy.current = true;
    if (reset.current !== null) window.clearTimeout(reset.current);
    setState('copying');
    let copied = false;
    try { copied = await copyText(navigator.clipboard, text); } catch { /* clipboard getter may be unavailable */ }
    busy.current = false;
    if (!active.current) return;
    setState(copied ? 'done' : 'failed');
    if (copied) {
      reset.current = window.setTimeout(() => setState('idle'), 1600);
    } else {
      // A refused clipboard permission must not leave the player guessing: select the command
      // so they can use the keyboard or their device's usual text-copy action.
      const code = button.current?.parentElement?.querySelector('code');
      if (code) {
        code.focus();
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = document.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    }
  };
  const label = state === 'done' ? t.ui.copied : state === 'failed' ? t.ui.copyFailed : t.ui.copy;
  return (
    <button ref={button} type="button" className={`copy js-only${state === 'done' ? ' done' : ''}`} onClick={() => void copy()} disabled={state === 'copying'} aria-label={`${label}: ${text}`}>
      <Icon name={state === 'done' ? 'check' : 'copy'} />
      <span aria-live="polite">{label}</span>
    </button>
  );
}

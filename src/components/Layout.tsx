import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from './Icon.tsx';
import { Btn } from './ui.tsx';
import { useSite } from '../lib/context.tsx';
import { asset, href } from '../lib/site-url.ts';
import { GAMES, LANGS, LANG_INFO, LINKS, NAV, CONTACT_EMAIL, type Lang, type Page } from '../data/site.ts';

/** Closes a <details> menu on Escape or on a click outside it (works without JS as a plain toggle). */
function useDismiss(ref: React.RefObject<HTMLDetailsElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onDown = (e: Event) => {
      if (el.open && !el.contains(e.target as Node)) el.open = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && el.open) {
        el.open = false;
        el.querySelector('summary')?.focus();
      }
    };
    const onFocusOut = (e: FocusEvent) => {
      if (el.open && e.relatedTarget instanceof Node && !el.contains(e.relatedTarget)) el.open = false;
    };
    el.addEventListener('focusout', onFocusOut);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      el.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [ref]);
}

export function Brand() {
  const { lang, t } = useSite();
  return (
    <a className="brand" href={href(lang, 'home')} aria-label={t.ui.homeAria}>
      <img src={asset('logo-mark.webp')} width={66} height={48} alt="" />
      <span className="brand-tx">IE <b>Recomp</b></span>
    </a>
  );
}

/** Where a language link leads: the same page in that language, unless the context says otherwise. */
function useLangHref(): (l: Lang) => string {
  const { page, langHref } = useSite();
  return langHref ?? ((l: Lang) => href(l, page));
}

function LangMenu() {
  const { lang, t } = useSite();
  const langHref = useLangHref();
  const ref = useRef<HTMLDetailsElement>(null);
  useDismiss(ref);
  return (
    <details className="lang-menu" ref={ref}>
      <summary aria-label={`${LANG_INFO[lang].short} · ${t.ui.langLabel}: ${LANG_INFO[lang].native}`}>
        <Icon name="globe" />
        <span>{LANG_INFO[lang].short}</span>
        <Icon name="chevron" className="ic chev" />
      </summary>
      <ul className="lang-pop" aria-label={t.ui.langLabel}>
        {LANGS.map((l) => (
          <li key={l}>
            <a href={langHref(l)} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined}>
              <span>{LANG_INFO[l].native}</span>
              <span className="code">{LANG_INFO[l].short}</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

function NavLinks({ current }: { current: Page }) {
  const { lang, t } = useSite();
  return (
    <ul>
      {NAV.map((p) => (
        <li key={p}>
          <a href={href(lang, p)} aria-current={p === current ? 'page' : p === 'games' && GAMES.some((g) => g.id === current) ? 'true' : undefined}>{t.nav[p]}</a>
        </li>
      ))}
    </ul>
  );
}

function MobileMenu() {
  const { lang, page, t } = useSite();
  const langHref = useLangHref();
  const ref = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);
  useDismiss(ref);
  return (
    <details className="mnav" ref={ref} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary aria-label={open ? t.ui.menuClose : t.ui.menuOpen}>
        <Icon name="menu" className="ic ic-open" />
        <Icon name="close" className="ic ic-close" />
      </summary>
      <div className="mnav-panel">
        <nav aria-label={t.ui.mainNav}>
          <NavLinks current={page} />
        </nav>
        <ul className="mnav-langs" aria-label={t.ui.langLabel}>
          {LANGS.map((l) => (
            <li key={l}>
              <a href={langHref(l)} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined} title={LANG_INFO[l].native}>
                {LANG_INFO[l].short}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export function Header() {
  const { lang, page, t } = useSite();
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Brand />
        <nav className="nav-desk" aria-label={t.ui.mainNav}>
          <NavLinks current={page} />
        </nav>
        <div className="hdr-tools">
          <LangMenu />
          <Btn href={href(lang, 'download')} kind="act" icon="download" small className="hdr-cta">{t.nav.download}</Btn>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { lang, t } = useSite();
  const langHref = useLangHref();
  const link = (p: Page) => <li key={p}><a href={href(lang, p)}>{t.nav[p]}</a></li>;
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div className="ftr-brand">
          <Brand />
          <p>{t.footer.tagline}</p>
          <span className="mit"><Icon name="shield" />{t.footer.mitBadge}</span>
        </div>
        <nav aria-labelledby="f-project">
          <h2 id="f-project">{t.footer.colProject}</h2>
          <ul>{(['home', 'games', 'ie1', 'ie2', 'ie3', 'compat', 'news', 'download', 'guide'] as Page[]).map(link)}</ul>
        </nav>
        <nav aria-labelledby="f-res">
          <h2 id="f-res">{t.footer.colResources}</h2>
          <ul>
            {(['mods', 'faq', 'legal'] as Page[]).map(link)}
            <li><a href={LINKS.repo}>{t.footer.githubLauncher}</a></li>
            <li><a href={LINKS.engine}>{t.footer.githubEngine}</a></li>
            <li><a href={LINKS.engine3ds}>{t.footer.githubEngine3ds}</a></li>
          </ul>
        </nav>
        <nav aria-labelledby="f-com">
          <h2 id="f-com">{t.footer.colCommunity}</h2>
          <ul>
            <li><a href={href(lang, 'discord')}>{t.nav.discord}</a></li>
            <li><a href={LINKS.github}>GitHub</a></li>
            <li><a href={LINKS.contact}>{CONTACT_EMAIL}</a></li>
          </ul>
        </nav>
        <nav aria-labelledby="f-lang">
          <h2 id="f-lang">{t.ui.languagesH}</h2>
          <ul className="ftr-langs">
            {LANGS.map((l) => (
              <li key={l}>
                <a href={langHref(l)} hrefLang={l} lang={l} aria-current={l === lang ? 'true' : undefined}>{LANG_INFO[l].native}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap ftr-legal">
        <p>{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useSite();
  return (
    <>
      <a className="skip" href="#main">{t.ui.skipToContent}</a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}


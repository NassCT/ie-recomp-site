// The 404 page: one file for the whole site, so it speaks the six languages at once. Not hydrated.
import { DICTS } from '../i18n/all.ts';
import { asset, href } from '../lib/site-url.ts';
import { DEFAULT_LANG, LANGS, LANG_INFO } from '../data/site.ts';

export function NotFound() {
  const en = DICTS[DEFAULT_LANG];
  return (
    <>
      <a className="skip" href="#main">{en.ui.skipToContent}</a>
      <header className="hdr">
        <div className="wrap hdr-in">
          <a className="brand" href={href(DEFAULT_LANG, 'home')} aria-label={en.ui.homeAria}>
            <img src={asset('logo-mark.webp')} width={66} height={48} alt="" />
            <span className="brand-tx">IE <b>Recomp</b></span>
          </a>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="nf">
        <div className="wrap narrow">
          <p className="nf-code" aria-hidden="true">404</p>
          <h1>{en.notFound.h1}</h1>
          <p className="lead">{en.notFound.text}</p>
          <ul className="nf-langs">
            {LANGS.map((l) => (
              <li key={l} lang={l}>
                <a className="card" href={href(l, 'home')} hrefLang={l}>
                  <span className="code">{LANG_INFO[l].short}</span>
                  <strong>{DICTS[l].notFound.home}</strong>
                  <small>{l === DEFAULT_LANG ? LANG_INFO[l].native : DICTS[l].notFound.h1}</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}

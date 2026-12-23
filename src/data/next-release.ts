// The next release, prepared before it is out. EVERYTHING that is new in it (release notes, the
// « New in this version » section, the feature table, Inazuma Eleven 3 as playable…) stays out of the
// built site until the switch below is turned on.
//
// Release day: set `out: true`, check the version numbers and the publication day, push to main.
// Inazuma Eleven 3 comes out on its own, so it has its own switch.
export const NEXT_RELEASE = {
  /** Launcher and DS game kit (Inazuma Eleven and Inazuma Eleven 2). */
  desktop: { out: false, date: '2026-12-28', launcher: '0.1.34', kitDs: '0.1.65' },
  /** Inazuma Eleven 3: the first 3DS game kit. */
  ie3: { out: false, date: '2026-12-28', kit3ds: '0.1.0' },
};

export type Part = keyof typeof NEXT_RELEASE;

/** What a build shows. `SITE_RELEASE=desktop,ie3` builds the site as if those switches were on
 * (to check it); `SHOW_DRAFTS=1` previews everything, with a « Draft » mark. */
export function shownParts(env: Record<string, string | undefined>): Record<Part, boolean> {
  const forced = (env.SITE_RELEASE ?? '').split(',');
  const show = (p: Part) => NEXT_RELEASE[p].out || env.SHOW_DRAFTS === '1' || forced.includes(p);
  return { desktop: show('desktop'), ie3: show('ie3') };
}

declare const __NEXT_DESKTOP__: boolean;
declare const __NEXT_IE3__: boolean;
declare const __SHOW_DRAFTS__: boolean;
// Set by vite.config.ts from shownParts(); scripts run by Node see everything off.
export const DESKTOP_SHOWN: boolean = typeof __NEXT_DESKTOP__ !== 'undefined' && __NEXT_DESKTOP__;
export const IE3_SHOWN: boolean = typeof __NEXT_IE3__ !== 'undefined' && __NEXT_IE3__;
/** A preview of something that is not out: it carries the « Draft » mark. */
export const DESKTOP_DRAFT: boolean = typeof __SHOW_DRAFTS__ !== 'undefined' && __SHOW_DRAFTS__ && !NEXT_RELEASE.desktop.out;
export const IE3_DRAFT: boolean = typeof __SHOW_DRAFTS__ !== 'undefined' && __SHOW_DRAFTS__ && !NEXT_RELEASE.ie3.out;

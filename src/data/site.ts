// Language-independent data: languages, pages, links, cartridges and the icons of each list.
// The texts live in src/i18n; lists here and there are matched by position.
import type { IconName } from '../components/Icon.tsx';
import { IE3_SHOWN } from './next-release.ts';

export const LANGS = ['en', 'fr', 'it', 'ja', 'es', 'de'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** Native name, short code and Open Graph locale of each language. */
export const LANG_INFO: Record<Lang, { native: string; short: string; locale: string }> = {
  en: { native: 'English', short: 'EN', locale: 'en_US' },
  fr: { native: 'Français', short: 'FR', locale: 'fr_FR' },
  it: { native: 'Italiano', short: 'IT', locale: 'it_IT' },
  ja: { native: '日本語', short: 'JA', locale: 'ja_JP' },
  es: { native: 'Español', short: 'ES', locale: 'es_ES' },
  de: { native: 'Deutsch', short: 'DE', locale: 'de_DE' },
};

export const PAGES = ['home', 'games', 'ie1', 'ie2', 'ie3', 'compat', 'news', 'download', 'guide', 'mods', 'faq', 'discord', 'legal'] as const;
export type Page = (typeof PAGES)[number];
export const NAV: readonly Page[] = ['games', 'compat', 'news', 'download', 'guide', 'mods', 'faq', 'discord'];

/** Path segment of each page, the same in every language (/fr/games/, /ja/games/…). */
export const PAGE_SLUG: Record<Page, string> = {
  home: '',
  games: 'games/',
  ie1: 'games/inazuma-eleven/',
  ie2: 'games/inazuma-eleven-2/',
  ie3: 'games/inazuma-eleven-3/',
  compat: 'compatibility/',
  news: 'news/',
  download: 'download/',
  guide: 'guide/',
  mods: 'mods/',
  faq: 'faq/',
  discord: 'discord/',
  legal: 'legal/',
};

// Downloads only ever point to these pages: never to a file (browsers warn about .exe links).
export const LINKS = {
  releases: 'https://github.com/NassCT/ie-recomp/releases/latest',
  repo: 'https://github.com/NassCT/ie-recomp',
  engine: 'https://github.com/NassCT/ie-recomp-engine',
  engine3ds: 'https://github.com/NassCT/ie-recomp-engine-3ds',
  github: 'https://github.com/NassCT',
  discord: 'https://discord.gg/wWQhqh8KJU',
  decompBuddy: 'https://decompbuddy.com/games/inazuma-eleven-ie-recomp-nintendo-ds',
  recompLauncher: 'https://recomplauncher.com/game/ie-recomp',
  modsGuide: 'https://github.com/NassCT/ie-recomp-engine/blob/main/docs/modding/MODS.md#your-first-mod-in-5-minutes',
  contact: 'mailto:contact@ierecomp.com',
} as const;

export const CONTACT_EMAIL = 'contact@ierecomp.com';

// ---------------------------------------------------------------- media

export interface Shot {
  file: string; // base name in public/media, without extension
  width: number;
  height: number;
  /** A 960 px wide copy exists (`<file>-960.webp`). Left out for the pixel-art "before" captures,
   *  which a 3:4 downscale would blur. */
  mid?: boolean;
}
const shot = (file: string, mid = false): Shot => ({ file, width: 1280, height: 720, mid });

export const SCENES = [
  { id: 'ds-field', platform: 'ds', before: shot('compare-ds-field-before'), after: shot('compare-ds-field-after', true) },
  { id: 'ds-match', platform: 'ds', before: shot('compare-ds-match-before'), after: shot('compare-ds-match-after', true) },
  { id: 'ie3-field', platform: '3ds', before: shot('compare-ie3-field-before'), after: shot('compare-ie3-field-after', true) },
] as const;

/** Captures of the first game, shown on its own page (texts in gamePages.ie1Scenes). */
export const IE1_SCENES = [
  { id: 'ie1-field', platform: 'ds', before: shot('compare-ie1-field-before'), after: shot('compare-ie1-field-after', true) },
  { id: 'ie1-town', platform: 'ds', before: shot('compare-ie1-town-before'), after: shot('compare-ie1-town-after', true) },
] as const;

export const GALLERY = [
  { platform: 'ds', shot: shot('compare-ds-field-after', true) },
  { platform: 'ds', shot: shot('compare-ds-match-after', true) },
  { platform: '3ds', shot: shot('compare-ie3-field-after', true) },
] as const;

// ---------------------------------------------------------------- games

export type Platform = 'ds' | '3ds';
export type Edition = 'ie1' | 'fire' | 'ice' | 'ogre' | 'bomb' | 'spark';
export type Region = 'FR' | 'EU' | 'IT' | 'ES' | 'JP';
/** Status in the current release: playable, preview (playable, still being tested) or coming soon. */
export type State = 'playable' | 'preview' | 'soon';
/** Short note of the compatibility page (texts in src/i18n, compat.notes). */
export type NoteId = 'ie1Story' | 'ie1Eu' | 'ie1New' | 'ie1Jp' | 'ie2Fr' | 'ie2En' | 'ie2New' | 'ie3First' | 'ie3Next';

export interface Cartridge {
  code: string;
  /** The cartridge's own title, never translated. */
  title: string;
  edition: Edition;
  region: Region;
  langs: readonly Lang[];
  state: State;
  note: NoteId;
}

/** Each game has a page of the same name (PAGES). */
export type GameId = 'ie1' | 'ie2' | 'ie3';

export interface Game {
  id: GameId;
  name: string;
  platform: Platform;
  status: 'playable' | 'dev';
  cartridges: readonly Cartridge[];
}

const c = (code: string, title: string, edition: Edition, region: Region, langs: readonly Lang[], state: State, note: NoteId): Cartridge =>
  ({ code, title, edition, region, langs, state, note });

// Original cartridge titles: the same list as the launcher (src/lib/cartridges.ts in ie-recomp).
export const GAMES: readonly Game[] = [
  {
    id: 'ie1', name: 'Inazuma Eleven', platform: 'ds', status: 'playable',
    cartridges: [
      c('YEEF', 'Inazuma Eleven', 'ie1', 'FR', ['fr'], 'playable', 'ie1Story'),
      c('YEEP', 'Inazuma Eleven', 'ie1', 'EU', ['en'], 'playable', 'ie1Eu'),
      c('YEEI', 'Inazuma Eleven', 'ie1', 'IT', ['it'], 'playable', 'ie1Eu'),
      c('YEES', 'Inazuma Eleven', 'ie1', 'ES', ['es'], 'playable', 'ie1New'),
      c('YEEJ', 'イナズマイレブン', 'ie1', 'JP', ['ja'], 'preview', 'ie1Jp'),
    ],
  },
  {
    id: 'ie2', name: 'Inazuma Eleven 2', platform: 'ds', status: 'playable',
    cartridges: [
      c('BEEF', 'Tempête de Feu', 'fire', 'FR', ['fr'], 'playable', 'ie2Fr'),
      c('BEBF', 'Tempête de Glace', 'ice', 'FR', ['fr'], 'playable', 'ie2Fr'),
      c('BEEP', 'Firestorm', 'fire', 'EU', ['en'], 'playable', 'ie2En'),
      c('BEBP', 'Blizzard', 'ice', 'EU', ['en'], 'playable', 'ie2En'),
      c('BEEI', 'Tempesta di Fuoco', 'fire', 'IT', ['it'], 'playable', 'ie2New'),
      c('BEBI', 'Bufera di Neve', 'ice', 'IT', ['it'], 'playable', 'ie2New'),
      c('BEES', 'Tormenta de Fuego', 'fire', 'ES', ['es'], 'playable', 'ie2New'),
      c('BEBS', 'Ventisca Eterna', 'ice', 'ES', ['es'], 'playable', 'ie2New'),
    ],
  },
  {
    id: 'ie3', name: 'Inazuma Eleven 3', platform: '3ds', status: IE3_SHOWN ? 'playable' : 'dev',
    cartridges: [
      c('AXGP', 'Team Ogre Attacks!', 'ogre', 'EU', ['en', 'fr', 'de'], IE3_SHOWN ? 'playable' : 'soon', 'ie3First'),
      c('AXGZ', 'Team Ogre Attacks!', 'ogre', 'EU', ['en', 'es', 'it'], IE3_SHOWN ? 'playable' : 'soon', 'ie3First'),
      c('AXBP', 'Bomb Blast', 'bomb', 'EU', ['en', 'fr', 'de'], IE3_SHOWN ? 'playable' : 'soon', 'ie3Next'),
      c('AXBZ', 'Bomb Blast', 'bomb', 'EU', ['en', 'es', 'it'], IE3_SHOWN ? 'playable' : 'soon', 'ie3Next'),
      c('AXSP', 'Lightning Bolt', 'spark', 'EU', ['en', 'fr', 'de'], IE3_SHOWN ? 'playable' : 'soon', 'ie3Next'),
      c('AXSZ', 'Lightning Bolt', 'spark', 'EU', ['en', 'es', 'it'], IE3_SHOWN ? 'playable' : 'soon', 'ie3Next'),
    ],
  },
];

/** Colour of a game's status: green only once one of its cartridges is fully playable. */
export const gameKind = (g: Game): 'ok' | 'dev' => (g.cartridges.some((x) => x.state === 'playable') ? 'ok' : 'dev');

// ---------------------------------------------------------------- icons of the text lists

export const HOME_FACT_ICONS: readonly IconName[] = ['shield', 'monitor', 'globe', 'cartridge'];
export const FEATURE_ICONS: readonly [IconName, Accent][] = [
  ['widescreen', 'cyan'], ['monitor', 'cyan'], ['bolt', 'amber'], ['gamepad', 'cyan'],
  ['sliders', 'amber'], ['trophy', 'amber'], ['globe', 'green'], ['shield', 'green'],
];
export type Accent = 'cyan' | 'amber' | 'green';
export const PIPELINE_ICONS: readonly IconName[] = ['cartridge', 'cpu', 'monitor'];

export const PLATFORMS: readonly { id: 'windows' | 'linux' | 'macos' | 'android' | 'ios'; icon: IconName; state: 'ok' | 'dev' | 'muted'; href: 'releases' | 'repo' | 'faqIos' }[] = [
  { id: 'windows', icon: 'windows', state: 'ok', href: 'releases' },
  { id: 'linux', icon: 'terminal', state: 'ok', href: 'releases' },
  { id: 'macos', icon: 'apple', state: 'ok', href: 'releases' },
  { id: 'android', icon: 'smartphone', state: 'dev', href: 'repo' },
  { id: 'ios', icon: 'smartphone', state: 'muted', href: 'faqIos' },
];
export const CATALOGS: readonly { icon: IconName; href: string }[] = [
  { icon: 'external', href: LINKS.decompBuddy },
  { icon: 'external', href: LINKS.recompLauncher },
  { icon: 'github', href: LINKS.repo },
  { icon: 'github', href: LINKS.engine },
];
export const TRUST_ICONS: readonly IconName[] = ['shield', 'check', 'lock', 'cartridge'];

/** Shell commands shown under each guide step (step 3 installs a C++ compiler). */
export const GUIDE_COMMANDS: readonly (readonly { label: string; cmd: string }[])[] = [
  [],
  [],
  [
    { label: 'Ubuntu / Debian / Mint', cmd: 'sudo apt install g++' },
    { label: 'Fedora', cmd: 'sudo dnf install gcc-c++' },
    { label: 'Arch / SteamOS', cmd: 'sudo pacman -S gcc' },
    { label: 'macOS', cmd: 'xcode-select --install' },
  ],
  [],
];

export const FAQ_GROUPS: readonly { icon: IconName; ids: readonly string[] }[] = [
  { icon: 'shield', ids: ['inazuma-eleven-2-pc', 'emulator', 'cartridge', 'free', 'ie-re', 'supported-cartridges'] },
  { icon: 'layers', ids: ['saves', 'save-editor', 'quicksaves'] },
  { icon: 'monitor', ids: ['linux-mac', 'android', 'ios'] },
  { icon: 'wrench', ids: ['smartscreen', 'performance', 'recomplauncher'] },
];

export const MOD_EDITOR_ICONS: readonly [IconName, Accent][] = [['wrench', 'amber'], ['sliders', 'cyan']];
export const MOD_PACK_ICONS: readonly IconName[] = ['layers', 'book', 'globe'];
export const DISCORD_CHANNEL_ICONS: readonly IconName[] = ['bolt', 'book', 'alert', 'puzzle', 'globe'];
export const LEGAL_SECTIONS: readonly { id: string; icon: IconName }[] = [
  { id: 'publisher', icon: 'scale' },
  { id: 'ip', icon: 'shield' },
  { id: 'license', icon: 'book' },
  { id: 'privacy', icon: 'lock' },
  { id: 'donations', icon: 'heart' },
];

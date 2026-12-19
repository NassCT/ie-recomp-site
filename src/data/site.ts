// Language-independent data: languages, pages, links, cartridges and the icons of each list.
// The texts live in src/i18n; lists here and there are matched by position.
import type { IconName } from '../components/Icon.tsx';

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

export const PAGES = ['home', 'games', 'download', 'guide', 'mods', 'faq', 'discord', 'legal'] as const;
export type Page = (typeof PAGES)[number];
export const NAV: readonly Page[] = ['games', 'download', 'guide', 'mods', 'faq', 'discord'];

/** Path segment of each page, the same in every language (/fr/games/, /ja/games/…). */
export const PAGE_SLUG: Record<Page, string> = {
  home: '',
  games: 'games/',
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
}
const shot = (file: string): Shot => ({ file, width: 1280, height: 720 });

export const SCENES = [
  { id: 'ds-field', platform: 'ds', before: shot('compare-ds-field-before'), after: shot('compare-ds-field-after') },
  { id: 'ds-match', platform: 'ds', before: shot('compare-ds-match-before'), after: shot('compare-ds-match-after') },
  { id: 'ie3-field', platform: '3ds', before: shot('compare-ie3-field-before'), after: shot('compare-ie3-field-after') },
] as const;

export const GALLERY = [
  { platform: 'ds', shot: shot('compare-ds-field-after') },
  { platform: 'ds', shot: shot('compare-ds-match-after') },
  { platform: '3ds', shot: shot('compare-ie3-field-after') },
] as const;

// ---------------------------------------------------------------- games

export type Platform = 'ds' | '3ds';
export type Edition = 'ie1' | 'fire' | 'ice' | 'ogre' | 'bomb' | 'spark';
export type Region = 'FR' | 'EU' | 'IT' | 'ES' | 'JP';
export type State = 'playable' | 'next' | 'previewNext' | 'previewDev';

export interface Cartridge {
  code: string;
  /** The cartridge's own title, never translated. */
  title: string;
  edition: Edition;
  region: Region;
  langs: readonly Lang[];
  state: State;
}

export interface Game {
  id: 'ie1' | 'ie2' | 'ie3';
  name: string;
  platform: Platform;
  status: 'playable' | 'dev';
  cartridges: readonly Cartridge[];
}

const c = (code: string, title: string, edition: Edition, region: Region, langs: readonly Lang[], state: State): Cartridge =>
  ({ code, title, edition, region, langs, state });

// Original cartridge titles: the same list as the launcher (src/lib/cartridges.ts in ie-recomp).
export const GAMES: readonly Game[] = [
  {
    id: 'ie1', name: 'Inazuma Eleven', platform: 'ds', status: 'playable',
    cartridges: [
      c('YEEF', 'Inazuma Eleven', 'ie1', 'FR', ['fr'], 'playable'),
      c('YEEP', 'Inazuma Eleven', 'ie1', 'EU', ['en'], 'playable'),
      c('YEEI', 'Inazuma Eleven', 'ie1', 'IT', ['it'], 'playable'),
      c('YEES', 'Inazuma Eleven', 'ie1', 'ES', ['es'], 'next'),
      c('YEEJ', 'イナズマイレブン', 'ie1', 'JP', ['ja'], 'previewNext'),
    ],
  },
  {
    id: 'ie2', name: 'Inazuma Eleven 2', platform: 'ds', status: 'playable',
    cartridges: [
      c('BEEF', 'Tempête de Feu', 'fire', 'FR', ['fr'], 'playable'),
      c('BEBF', 'Tempête de Glace', 'ice', 'FR', ['fr'], 'playable'),
      c('BEEP', 'Firestorm', 'fire', 'EU', ['en'], 'playable'),
      c('BEBP', 'Blizzard', 'ice', 'EU', ['en'], 'playable'),
      c('BEEI', 'Tempesta di Fuoco', 'fire', 'IT', ['it'], 'next'),
      c('BEBI', 'Bufera di Neve', 'ice', 'IT', ['it'], 'next'),
      c('BEES', 'Tormenta de Fuego', 'fire', 'ES', ['es'], 'next'),
      c('BEBS', 'Ventisca Eterna', 'ice', 'ES', ['es'], 'next'),
    ],
  },
  {
    id: 'ie3', name: 'Inazuma Eleven 3', platform: '3ds', status: 'dev',
    cartridges: [
      c('AXGP', 'Team Ogre Attacks!', 'ogre', 'EU', ['en', 'fr', 'de'], 'previewDev'),
      c('AXGZ', 'Team Ogre Attacks!', 'ogre', 'EU', ['en', 'es', 'it'], 'previewDev'),
      c('AXBP', 'Bomb Blast', 'bomb', 'EU', ['en', 'fr', 'de'], 'previewDev'),
      c('AXBZ', 'Bomb Blast', 'bomb', 'EU', ['en', 'es', 'it'], 'previewDev'),
      c('AXSP', 'Lightning Bolt', 'spark', 'EU', ['en', 'fr', 'de'], 'previewDev'),
      c('AXSZ', 'Lightning Bolt', 'spark', 'EU', ['en', 'es', 'it'], 'previewDev'),
    ],
  },
];

// ---------------------------------------------------------------- icons of the text lists

export const HOME_FACT_ICONS: readonly IconName[] = ['shield', 'monitor', 'globe', 'cartridge'];
export const FEATURE_ICONS: readonly [IconName, Accent][] = [
  ['widescreen', 'cyan'], ['monitor', 'cyan'], ['bolt', 'amber'], ['gamepad', 'cyan'],
  ['sliders', 'amber'], ['trophy', 'amber'], ['globe', 'green'], ['shield', 'green'],
];
export type Accent = 'cyan' | 'amber' | 'green';
export const PIPELINE_ICONS: readonly IconName[] = ['cartridge', 'cpu', 'monitor'];

export const PLATFORMS: readonly { icon: IconName; state: 'ok' | 'dev' | 'muted'; href: 'releases' | 'repo' | 'faqIos' }[] = [
  { icon: 'windows', state: 'ok', href: 'releases' },
  { icon: 'terminal', state: 'ok', href: 'releases' },
  { icon: 'apple', state: 'ok', href: 'releases' },
  { icon: 'smartphone', state: 'dev', href: 'repo' },
  { icon: 'smartphone', state: 'muted', href: 'faqIos' },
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
  { icon: 'shield', ids: ['emulator', 'cartridge', 'free', 'ie-re', 'supported-cartridges'] },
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

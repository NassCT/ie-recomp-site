// Checks the six dictionaries: same keys and list lengths as English, no empty text, lists that
// match the data in src/data/site.ts, and French typography. Lists strings left identical to English.
import { DICTS, RAW } from '../src/i18n/all.ts';
import { prepare } from '../src/i18n/index.ts';
import { applyNext } from '../src/i18n/next.ts';
import { NEXT_TEXTS } from '../src/i18n/next/all.ts';
import { PUBLISHED_NOTES } from '../src/data/notes/index.ts';
import { PUBLISHED_RELEASES } from '../src/data/releases.ts';
import { DRAFT_NOTES, DRAFT_RELEASES } from '../src/data/drafts.ts';
import { DRAFT_FEATURE_SUPPORT, DRAFT_PAGES } from '../src/data/drafts-pages.ts';
import { HIDDEN_DRAFT_PAGES, HIDDEN_FEATURE_SUPPORT } from '../src/data/hidden-drafts.ts';
import {
  CATALOGS, DISCORD_CHANNEL_ICONS, FAQ_GROUPS, FEATURE_ICONS, GALLERY, GAMES, GUIDE_COMMANDS, HOME_FACT_ICONS, IE1_SCENES,
  LANGS, LEGAL_SECTIONS, MOD_EDITOR_ICONS, MOD_PACK_ICONS, PAGES, PIPELINE_ICONS, PLATFORMS, SCENES, TRUST_ICONS,
} from '../src/data/site.ts';

const errors: string[] = [];
const err = (msg: string) => errors.push(msg);

function compare(base: unknown, other: unknown, path: string, lang: string) {
  if (Array.isArray(base)) {
    if (!Array.isArray(other)) return err(`${lang}: ${path} should be a list`);
    if (base.length !== other.length) err(`${lang}: ${path} has ${other.length} items, English has ${base.length}`);
    base.forEach((v, i) => compare(v, other[i], `${path}[${i}]`, lang));
  } else if (base && typeof base === 'object') {
    if (!other || typeof other !== 'object' || Array.isArray(other)) return err(`${lang}: ${path} should be an object`);
    const b = base as Record<string, unknown>;
    const o = other as Record<string, unknown>;
    for (const k of Object.keys(b)) {
      if (!(k in o)) err(`${lang}: missing key ${path}.${k}`);
      else compare(b[k], o[k], `${path}.${k}`, lang);
    }
    for (const k of Object.keys(o)) if (!(k in b)) err(`${lang}: extra key ${path}.${k}`);
  } else if (typeof base !== typeof other) {
    err(`${lang}: ${path} should be a ${typeof base}`);
  } else if (typeof other === 'string' && !other.trim()) {
    err(`${lang}: ${path} is empty`);
  }
}

function strings(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, `${path}[${i}]`));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k));
  return [];
}

// Each dictionary as it is today and as it will be once the next release is switched on.
const AFTER = Object.fromEntries(LANGS.map((l) => [l, prepare(l, applyNext(RAW[l], NEXT_TEXTS[l], { desktop: true, ie3: true }))])) as typeof DICTS;
for (const lang of LANGS) {
  if (lang !== 'en') {
    compare(RAW.en, RAW[lang], '', lang);
    compare(NEXT_TEXTS.en, NEXT_TEXTS[lang], 'next', lang);
  }
  for (const t of [DICTS[lang], AFTER[lang]]) {
    const len = (path: string, list: readonly unknown[], data: readonly unknown[]) => {
      if (list.length !== data.length) err(`${lang}: ${path} has ${list.length} items, src/data/site.ts has ${data.length}`);
    };
    len('home.facts', t.home.facts, HOME_FACT_ICONS);
    len('home.features', t.home.features, FEATURE_ICONS);
    len('home.pipeline', t.home.pipeline, PIPELINE_ICONS);
    len('home.compare.scenes', t.home.compare.scenes, SCENES);
    len('home.gamesPreview', t.home.gamesPreview, GAMES);
    len('games.cards', t.games.cards, GAMES);
    len('gamePages.ie1Scenes', t.gamePages.ie1Scenes, IE1_SCENES);
    len('games.gallery', t.games.gallery, GALLERY);
    len('download.platforms', t.download.platforms, PLATFORMS);
    len('download.catalogs', t.download.catalogs, CATALOGS);
    len('download.trust', t.download.trust, TRUST_ICONS);
    len('guide.steps', t.guide.steps, GUIDE_COMMANDS);
    len('faq.groups', t.faq.groups, FAQ_GROUPS);
    t.faq.groups.forEach((g, i) => len(`faq.groups[${i}].items`, g.items, FAQ_GROUPS[i]?.ids ?? []));
    len('mods.editors', t.mods.editors, MOD_EDITOR_ICONS);
    len('mods.packs', t.mods.packs, MOD_PACK_ICONS);
    len('discord.channels', t.discord.channels, DISCORD_CHANNEL_ICONS);
    len('legal.sections', t.legal.sections, LEGAL_SECTIONS);
    for (const p of PAGES) if (!t.seo[p]) err(`${lang}: no seo.${p}`);
    for (const [path, s] of strings(t)) {
      if (/\s$|^\s/.test(s)) err(`${lang}: ${path} starts or ends with a space`);
      if (/ {2}/.test(s)) err(`${lang}: ${path} has a double space`);
      if (/\.exe\b/i.test(s)) err(`${lang}: ${path} mentions an .exe file`);
    }
    for (const p of PAGES) {
      const d = t.seo[p].description.length;
      if (d > 200) err(`${lang}: seo.${p}.description is ${d} characters (keep it under 200)`);
    }
  }
}

// Release notes: every release in every language, with as many bullets of each kind as English.
// Drafts (src/data/drafts.ts) are checked the same way, so they are ready the day they come out.
const RELEASES = [...DRAFT_RELEASES, ...PUBLISHED_RELEASES];
const NOTES = Object.fromEntries(LANGS.map((l) => [l, { ...DRAFT_NOTES[l], ...PUBLISHED_NOTES[l] }])) as typeof PUBLISHED_NOTES;
for (const r of PUBLISHED_RELEASES) if (r.draft) err(`releases.ts: ${r.id} is marked draft`);
for (const lang of LANGS) {
  for (const id of Object.keys(DRAFT_NOTES[lang])) if (id in PUBLISHED_NOTES[lang]) err(`${lang}: ${id} is both a draft and published`);

  const ids = new Set(RELEASES.map((r) => r.id));
  for (const id of Object.keys(NOTES[lang])) if (!ids.has(id)) err(`${lang}: release notes for unknown release ${id}`);
  for (const r of RELEASES) {
    const notes = NOTES[lang][r.id];
    if (!notes) { err(`${lang}: no release notes for ${r.id}`); continue; }
    for (const kind of ['added', 'changed', 'fixed'] as const) {
      const n = notes[kind]?.length ?? 0;
      const base = NOTES.en[r.id]?.[kind]?.length ?? 0;
      if (n !== base) err(`${lang}: ${r.id}.${kind} has ${n} bullets, English has ${base}`);
      for (const line of notes[kind] ?? []) {
        if (!/^\*\*[^*]+\*\*/.test(line)) err(`${lang}: ${r.id}.${kind} bullet without a **title**: ${line.slice(0, 40)}`);
        if (/\.exe\b/i.test(line)) err(`${lang}: ${r.id} mentions an .exe file`);
      }
    }
  }
}

// Draft page sections (src/data/drafts-pages.ts): same shape in every language, one row per feature.
for (const lang of LANGS) {
  if (lang !== 'en') compare(DRAFT_PAGES.en, DRAFT_PAGES[lang], 'drafts-pages', lang);
  if (lang !== 'en') compare(HIDDEN_DRAFT_PAGES.en, HIDDEN_DRAFT_PAGES[lang], 'hidden-drafts', lang);
  const hidden = HIDDEN_DRAFT_PAGES[lang];
  if (hidden.features.map((row) => row.index).join(',') !== HIDDEN_FEATURE_SUPPORT.map((row) => row.index).join(',')) err(`${lang}: hidden feature row mapping changed`);
  if (hidden.features.length + DRAFT_PAGES[lang].features.rows.length !== 17) err(`${lang}: lost a feature row when hiding unpublished options`);
  if (hidden.whatsNew.length + DRAFT_PAGES[lang].whatsNew.items.length !== 9) err(`${lang}: lost a highlight when hiding unpublished options`);
  const rows = DRAFT_PAGES[lang].features.rows.length;
  if (rows !== DRAFT_FEATURE_SUPPORT.length) err(`${lang}: drafts-pages features.rows has ${rows} rows, DRAFT_FEATURE_SUPPORT has ${DRAFT_FEATURE_SUPPORT.length}`);
  for (const [path, s] of strings(DRAFT_PAGES[lang])) {
    if (/\s$|^\s/.test(s) || / {2}/.test(s)) err(`${lang}: drafts-pages ${path} has stray spaces`);
    if (/\.exe\b/i.test(s)) err(`${lang}: drafts-pages ${path} mentions an .exe file`);
  }
}

// French: narrow no-break space before ? ! : ; » and after «, never a plain or wide one.
for (const [path, s] of [...strings(DICTS.fr), ...strings(AFTER.fr)]) {
  if (/[ \u00a0][?!:;»]/.test(s)) err(`fr: ${path} has a plain space before a high sign: ${s}`);
  if (/«(?!\u202f)/.test(s) || /[^\u202f]»/.test(s)) err(`fr: ${path} has « » without a narrow no-break space: ${s}`);
}

// Untranslated strings (same text as English) are listed so a human can check them; names,
// codes and technical labels are expected to stay the same.
const same: string[] = [];
const enStrings = new Map(strings(DICTS.en));
for (const lang of LANGS.filter((l) => l !== 'en')) {
  for (const [path, s] of strings(DICTS[lang])) {
    if (s.length > 24 && enStrings.get(path) === s && !/^https?:/.test(s)) same.push(`${lang}: ${path}`);
  }
}

if (same.length) console.log(`note: ${same.length} long strings are identical to English:\n  ${same.join('\n  ')}`);
if (errors.length) {
  console.error(`check-i18n: ${errors.length} problem(s)\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-i18n: ${LANGS.length} languages, ${strings(DICTS.en).length} strings each, all consistent`);

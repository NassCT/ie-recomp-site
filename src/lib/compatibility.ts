// Search the published catalogue only. No guessed cartridge codes or compatibility claims.
import type { Cartridge, Game, GameId, State } from '../data/site.ts';
import type { Dict } from '../i18n/index.ts';

export interface CompatibilityFilters {
  query: string;
  game: GameId | '';
  state: State | '';
}

export const NO_FILTERS: CompatibilityFilters = { query: '', game: '', state: '' };

/** Width, accents, case and punctuation are immaterial when looking up a label or code. */
export const normalizeSearch = (s: string) => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

function searchable(game: Game, cart: Cartridge, t: Dict): string {
  return normalizeSearch([
    game.id, game.name, game.platform, t.names.platforms[game.platform],
    // The label may give the platform prefix as well as the four-character game code.
    game.platform === 'ds' ? `NTR-${cart.code}` : `CTR-P-${cart.code}`,
    cart.code, cart.title, t.names.editions[cart.edition], cart.region,
    t.names.regions[cart.region], ...cart.langs, ...cart.langs.map((lang) => t.names.languages[lang]),
  ].join(' '));
}

export function filterCompatibility(games: readonly Game[], t: Dict, filters: CompatibilityFilters): { game: Game; cartridges: Cartridge[] }[] {
  const terms = normalizeSearch(filters.query).split(' ').filter(Boolean);
  return games.filter((game) => !filters.game || game.id === filters.game).flatMap((game) => {
    const cartridges = game.cartridges.filter((cart) => {
      if (filters.state && cart.state !== filters.state) return false;
      if (!terms.length) return true;
      const text = searchable(game, cart, t);
      return terms.every((term) => text.includes(term));
    });
    return cartridges.length ? [{ game, cartridges }] : [];
  });
}

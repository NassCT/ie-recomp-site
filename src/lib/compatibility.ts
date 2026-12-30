// Search the published catalogue only. No guessed cartridge codes or compatibility claims.
import type { Cartridge, Game, GameId, State } from '../data/site.ts';
import type { Dict } from '../i18n/index.ts';
import { containsTerms, decodeAnchor, searchTerms } from './search.ts';
export { normalizeSearch } from './search.ts';

export interface CompatibilityFilters {
  query: string;
  game: GameId | '';
  state: State | '';
}

export const NO_FILTERS: CompatibilityFilters = { query: '', game: '', state: '' };

function searchable(game: Game, cart: Cartridge, t: Dict): string {
  return [
    game.id, game.name, game.platform, t.names.platforms[game.platform],
    // The label may give the platform prefix as well as the four-character game code.
    game.platform === 'ds' ? `NTR-${cart.code}` : `CTR-P-${cart.code}`,
    cart.code, cart.title, t.names.editions[cart.edition], cart.region,
    t.names.regions[cart.region], ...cart.langs, ...cart.langs.map((lang) => t.names.languages[lang]),
  ].join(' ');
}

export function filterCompatibility(games: readonly Game[], t: Dict, filters: CompatibilityFilters): { game: Game; cartridges: Cartridge[] }[] {
  const terms = searchTerms(filters.query);
  return games.filter((game) => !filters.game || game.id === filters.game).flatMap((game) => {
    const cartridges = game.cartridges.filter((cart) => {
      if (filters.state && cart.state !== filters.state) return false;
      if (!terms.length) return true;
      return containsTerms(searchable(game, cart, t), terms);
    });
    return cartridges.length ? [{ game, cartridges }] : [];
  });
}

/** Known row anchors only: a malformed or unrelated hash must not change the filters. */
export function compatibilityAnchor(games: readonly Game[], hash: string): string | null {
  const id = decodeAnchor(hash);
  return id && games.some((game) => game.cartridges.some((cart) => id === `cart-${cart.code}`)) ? id : null;
}

/** A valid direct link wins over a filter that hides its target; otherwise keep the user's filters. */
export function filtersForCompatibilityAnchor(games: readonly Game[], t: Dict, filters: CompatibilityFilters, id: string): CompatibilityFilters {
  if (!compatibilityAnchor(games, id)) return filters;
  const present = filterCompatibility(games, t, filters).some(({ cartridges }) => cartridges.some((cart) => id === `cart-${cart.code}`));
  return present ? filters : NO_FILTERS;
}

// List of a game's cartridges: original title, edition in the page's language, region and state.
import { Pill, regionLabel, stateKind } from './ui.tsx';
import { useSite } from '../lib/context.tsx';
import type { Cartridge, Game } from '../data/site.ts';

const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

function CartridgeRow({ cart }: { cart: Cartridge }) {
  const { t } = useSite();
  const translated = t.names.editions[cart.edition];
  // The cartridge keeps its own title; the edition's name in the page's language goes underneath,
  // unless it is the same.
  const sub = norm(translated) === norm(cart.title) ? null : translated;
  return (
    <li className="cart">
      <div className="cart-title">
        <strong lang={cart.langs.length === 1 ? cart.langs[0] : 'en'}>{cart.title}</strong>
        {sub && <small>{sub}</small>}
      </div>
      <span className="cart-region" title={t.ui.regionLanguage}>{regionLabel(t, cart)}</span>
      <code className="cart-code" title={t.ui.gameCode}>{cart.code}</code>
      <Pill kind={stateKind(cart.state)}>{t.games.states[cart.state]}</Pill>
    </li>
  );
}

export function Cartridges({ game }: { game: Game }) {
  const { t } = useSite();
  return (
    <ul className="carts" aria-label={`${game.name} · ${t.ui.regionLanguage}`}>
      {game.cartridges.map((cart) => <CartridgeRow key={cart.code} cart={cart} />)}
    </ul>
  );
}

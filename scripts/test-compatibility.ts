import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GAMES, LANGS } from '../src/data/site.ts';
import { DICTS } from '../src/i18n/all.ts';
import { compatibilityAnchor, filterCompatibility, filtersForCompatibilityAnchor, NO_FILTERS, type CompatibilityFilters } from '../src/lib/compatibility.ts';

const codes = (filters: Partial<CompatibilityFilters>, lang: (typeof LANGS)[number] = 'fr') =>
  filterCompatibility(GAMES, DICTS[lang], { ...NO_FILTERS, ...filters }).flatMap((group) => group.cartridges.map((cart) => cart.code));

test('all published entries and their order remain unchanged without JavaScript filtering', () => {
  const expected = GAMES.flatMap((game) => game.cartridges.map((cart) => cart.code));
  assert.equal(expected.length, 19);
  for (const lang of LANGS) assert.deepEqual(codes({}, lang), expected);
});

test('the cartridge code on a label works in any language, case and character width', () => {
  for (const lang of LANGS) {
    assert.deepEqual(codes({ query: ' NTR-YEEF ' }, lang), ['YEEF']);
    assert.deepEqual(codes({ query: 'ＣＴＲ-Ｐ-ＡＸＧＰ' }, lang), ['AXGP']);
    assert.deepEqual(codes({ query: 'BEBF' }, lang), ['BEBF']);
  }
});

test('original and translated edition names, region and accents can be combined', () => {
  assert.deepEqual(codes({ query: 'tempete de glace fr' }), ['BEBF']);
  assert.deepEqual(codes({ query: 'firestorm' }, 'fr'), ['BEEP']);
  assert.deepEqual(codes({ query: 'IE2 tormenta fuego espanol' }, 'es'), ['BEES']);
  assert.deepEqual(codes({ query: 'イナズマイレブン 日本語', game: 'ie1' }, 'ja'), ['YEEJ']);
});

test('game and published state filters intersect; impossible combinations remain empty', () => {
  assert.deepEqual(codes({ game: 'ie1', state: 'preview' }), ['YEEJ']);
  assert.deepEqual(codes({ game: 'ie2', state: 'preview' }), []);
  assert.deepEqual(codes({ query: 'BEEF', game: 'ie3' }), []);
  assert.deepEqual(codes({ query: 'NOT-A-CARTRIDGE' }), []);
  assert.deepEqual(codes({ game: 'ie3' }), GAMES[2].cartridges.map((cart) => cart.code));
});


test('deep links recover hidden cartridge rows without discarding working filters', () => {
  for (const lang of LANGS) {
    const filtered: CompatibilityFilters = { query: 'BEEF', game: 'ie2', state: 'playable' };
    const id = compatibilityAnchor(GAMES, '#cart-BEBF');
    assert.equal(id, 'cart-BEBF');
    assert.deepEqual(filtersForCompatibilityAnchor(GAMES, DICTS[lang], filtered, id!), NO_FILTERS);
    const visible: CompatibilityFilters = { query: 'BEBF', game: 'ie2', state: 'playable' };
    assert.equal(filtersForCompatibilityAnchor(GAMES, DICTS[lang], visible, id!), visible);
    assert.equal(compatibilityAnchor(GAMES, '#cart-%42%45%42%46'), id);
    for (const bad of ['', '#faq', '#cart-NOTREAL', '#cart-%zz']) {
      assert.equal(compatibilityAnchor(GAMES, bad), null);
      assert.equal(filtersForCompatibilityAnchor(GAMES, DICTS[lang], visible, bad), visible);
    }
  }
});

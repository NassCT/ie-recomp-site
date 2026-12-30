import { test } from 'node:test';
import assert from 'node:assert/strict';
import { containsTerms, decodeAnchor, searchTerms } from '../src/lib/search.ts';
import { DICTS } from '../src/i18n/all.ts';
import { FAQ_GROUPS, LANGS } from '../src/data/site.ts';

const questions = (lang: (typeof LANGS)[number], query: string) => {
  const terms = searchTerms(query);
  return DICTS[lang].faq.groups.flatMap((group, i) => group.items
    .map((x, j) => ({ ...x, id: FAQ_GROUPS[i].ids[j] }))
    .filter((x) => containsTerms(`${x.q} ${x.a}`, terms)).map((x) => x.id));
};

test('all FAQ questions remain accessible without a query', () => {
  for (const lang of LANGS) assert.deepEqual(questions(lang, ''), FAQ_GROUPS.flatMap((x) => x.ids));
});
test('unordered keywords and accents find the real answer without unrelated matches', () => {
  assert.deepEqual(questions('fr', 'module android').includes('android'), true);
  assert.deepEqual(questions('fr', 'ANDROID module'), questions('fr', 'module android'));
  assert.deepEqual(questions('en', 'smartscreen checksum'), ['smartscreen']);
  assert.deepEqual(questions('ja', 'ＳＨＡ－２５６'), ['smartscreen']);
  assert.deepEqual(questions('fr', 'cartouche inexistante 99999'), []);
});
test('valid encoded fragments decode, malformed fragments do not throw', () => {
  assert.equal(decodeAnchor('#ios'), 'ios');
  assert.equal(decodeAnchor('#%69os'), 'ios');
  assert.equal(decodeAnchor('#%E0%A4%A'), null);
  assert.equal(decodeAnchor('#'), null);
  assert.equal(decodeAnchor(''), null);
});

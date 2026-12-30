import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { copyText } from '../src/lib/clipboard.ts';
import { tabIndexForKey } from '../src/lib/keyboard.ts';

test('copy reports success only after the clipboard accepts the exact command', async () => {
  let received = '';
  const command = 'xcode-select --install';
  assert.equal(await copyText({ writeText: async (value) => { received = value; } }, command), true);
  assert.equal(received, command);
});
test('clipboard unavailability or permission denial does not throw or report success', async () => {
  assert.equal(await copyText(undefined, 'test'), false);
  assert.equal(await copyText({ writeText: async () => { throw new Error('Denied'); } }, 'test'), false);
});


test('mobile compatibility cards retain named table headers and visual-only labels', () => {
  const compat = readFileSync(new URL('../src/pages/Compat.tsx', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../src/styles/main.css', import.meta.url), 'utf8');
  assert.match(compat, /<table className="table compat" role="table" aria-labelledby="compat-caption">/);
  assert.match(compat, /role="columnheader" scope="col"/);
  assert.match(compat, /role="rowheader" headers="compat-col-0"/);
  assert.match(compat, /role="cell" headers=\{headers\(2\)\}/);
  assert.match(compat, /className="compat-label" aria-hidden="true"/);
  const hiddenHead = css.match(/\.compat thead\s*\{([^}]*)\}/)?.[1];
  assert.ok(hiddenHead);
  assert.match(hiddenHead, /position:\s*absolute/);
  assert.match(hiddenHead, /clip:\s*rect/);
  assert.doesNotMatch(hiddenHead, /display:\s*none/);
  assert.doesNotMatch(css, /\.compat[^\n]*td::before[^\n]*attr\(data-label\)/);
});


test('comparison tab navigation wraps and supports Home / End', () => {
  assert.equal(tabIndexForKey('ArrowLeft', 0, 3), 2);
  assert.equal(tabIndexForKey('ArrowRight', 2, 3), 0);
  assert.equal(tabIndexForKey('Home', 2, 3), 0);
  assert.equal(tabIndexForKey('End', 0, 3), 2);
  assert.equal(tabIndexForKey('Tab', 1, 3), null);
  assert.equal(tabIndexForKey('ArrowRight', 0, 1), 0);
  assert.equal(tabIndexForKey('Home', 0, 0), null);
});
test('comparison slider and handle are hidden before hydration, and keyboard navigation consumes only its keys', () => {
  const compare = readFileSync(new URL('../src/components/Compare.tsx', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../src/styles/main.css', import.meta.url), 'utf8');
  assert.match(compare, /className="cmp-range js-only"\s+type="range"/);
  assert.match(compare, /className="cmp-handle js-only"/);
  assert.match(compare, /tabIndexForKey\(e.key, i, scenes.length\);[\s\S]*?if \(next === null\) return;\s*e.preventDefault\(\);/);
  assert.match(css, /html:not\(\.js\) \.js-only\s*\{\s*display:\s*none\s*!important/);
});


test('JS-only controls wait for the App mount rather than the async dictionary fetch', () => {
  const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../src/entry-client.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(entry, /classList\.add\('js'\)/);
  assert.match(app, /useEffect\(\(\) => \{\s*document\.documentElement\.classList\.add\('js'\);\s*return \(\) => document\.documentElement\.classList\.remove\('js'\);\s*\}, \[\]\);/);
  assert.match(entry, /const \[dict, notes\] = await Promise\.all/);
  assert.match(entry, /hydrateRoot\(root, app\)/);
});

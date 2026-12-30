import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { copyText } from '../src/lib/clipboard.ts';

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

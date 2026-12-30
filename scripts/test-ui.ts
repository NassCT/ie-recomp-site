import { test } from 'node:test';
import assert from 'node:assert/strict';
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

import { test } from 'node:test'; import assert from 'node:assert/strict';
import { makeForm } from '../harness/load.js';

test('a stored plain day of today can be saved as it is', () => {
  const f = makeForm('2026-03-10');
  assert.equal(f.view().canSave, true);
  assert.equal(f.sent(), '2026-03-10');
});

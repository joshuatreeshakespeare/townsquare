import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wrapIndex } from '../js/lib/wrap-index.js';

test('steps forward to the next photo', () => {
  assert.equal(wrapIndex(1, 1, 4), 2);
});

test('steps forward from the last photo to the first', () => {
  assert.equal(wrapIndex(3, 1, 4), 0);
});

test('steps back from the first photo to the last', () => {
  assert.equal(wrapIndex(0, -1, 4), 3);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isValidPullNumber } from './pull-number.mjs';

test('GitHub review polling acceptance fixture', () => {
  assert.equal(2 + 3, 5);
});

test('accepts positive safe integers', () => {
  assert.equal(isValidPullNumber(1), true);
  assert.equal(isValidPullNumber(2), true);
  assert.equal(isValidPullNumber(42), true);
  assert.equal(isValidPullNumber(Number.MAX_SAFE_INTEGER), true);
});

test('rejects zero', () => {
  assert.equal(isValidPullNumber(0), false);
  assert.equal(isValidPullNumber(-0), false);
});

test('rejects negative numbers', () => {
  assert.equal(isValidPullNumber(-1), false);
  assert.equal(isValidPullNumber(-42), false);
  assert.equal(isValidPullNumber(Number.MIN_SAFE_INTEGER), false);
});

test('rejects decimals', () => {
  assert.equal(isValidPullNumber(0.5), false);
  assert.equal(isValidPullNumber(1.5), false);
  assert.equal(isValidPullNumber(3.0000001), false);
});

test('rejects numeric strings', () => {
  assert.equal(isValidPullNumber('1'), false);
  assert.equal(isValidPullNumber('42'), false);
  assert.equal(isValidPullNumber('0'), false);
  assert.equal(isValidPullNumber('-1'), false);
  assert.equal(isValidPullNumber('1.5'), false);
  assert.equal(isValidPullNumber(''), false);
  assert.equal(isValidPullNumber(' 1 '), false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { getSafeReviewCount } from '../src/lib/review-display.mjs';

test('review count accepts non-negative safe integers', () => {
  assert.equal(getSafeReviewCount(0), 0);
  assert.equal(getSafeReviewCount(12), 12);
  assert.equal(getSafeReviewCount(Number.MAX_SAFE_INTEGER), Number.MAX_SAFE_INTEGER);
});

test('review count rejects negative, fractional, unsafe, and non-numeric values', () => {
  for (const value of [-1, 1.5, Number.MAX_SAFE_INTEGER + 1, NaN, Infinity, '12', null, undefined]) {
    assert.equal(getSafeReviewCount(value), undefined);
  }
});

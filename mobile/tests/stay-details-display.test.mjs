import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getSafeDisplayCount,
  getSafeDisplayPrice,
} from '../src/lib/stay-details-display.mjs';

test('stay detail price display accepts finite non-negative numbers', () => {
  assert.equal(getSafeDisplayPrice(0), 0);
  assert.equal(getSafeDisplayPrice(1250), 1250);
  assert.equal(getSafeDisplayPrice(1250.5), 1250.5);
});

test('stay detail price display omits negative and non-finite values', () => {
  for (const value of [-1, NaN, Infinity, -Infinity, '1250', null, undefined]) {
    assert.equal(getSafeDisplayPrice(value), undefined);
  }
});

test('stay detail counts accept safe non-negative integers', () => {
  assert.equal(getSafeDisplayCount(0), 0);
  assert.equal(getSafeDisplayCount(3), 3);
  assert.equal(getSafeDisplayCount(Number.MAX_SAFE_INTEGER), Number.MAX_SAFE_INTEGER);
});

test('guest capacity must be positive while room counts may be zero', () => {
  assert.equal(getSafeDisplayCount(0, { allowZero: false }), undefined);
  assert.equal(getSafeDisplayCount(1, { allowZero: false }), 1);
});

test('stay detail counts reject negative, fractional, unsafe, and non-numeric values', () => {
  for (const value of [-1, 1.5, Number.MAX_SAFE_INTEGER + 1, NaN, Infinity, '2', null]) {
    assert.equal(getSafeDisplayCount(value), undefined);
  }
});

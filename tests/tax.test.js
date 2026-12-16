import assert from 'node:assert/strict';
import test from 'node:test';
import { computeTax } from '../src/tax.js';

// Happy-path: standard integer inputs — exact in IEEE 754
test('computeTax returns correct tax for standard rate', () => {
  assert.equal(computeTax(100, 10), 10);
});

test('computeTax returns correct tax for 20% rate', () => {
  assert.equal(computeTax(200, 20), 40);
});

test('computeTax returns correct tax for fractional rate', () => {
  assert.equal(computeTax(1000, 5), 50);
});

// Edge-case: zero amount
test('computeTax returns 0 when amount is 0', () => {
  assert.equal(computeTax(0, 10), 0);
});

// Edge-case: zero rate
test('computeTax returns 0 when ratePercent is 0', () => {
  assert.equal(computeTax(100, 0), 0);
});

// Edge-case: 100% rate returns full amount
test('computeTax returns full amount when ratePercent is 100', () => {
  assert.equal(computeTax(250, 100), 250);
});

// Edge-case: rate > 100 (surcharge scenario)
test('computeTax handles ratePercent greater than 100', () => {
  assert.equal(computeTax(100, 150), 150);
});

// Edge-case: non-integer (decimal) amount — use tolerance to avoid IEEE 754 rounding
test('computeTax handles decimal amount with tolerance', () => {
  const result = computeTax(49.99, 10);
  // 49.99 * 10 / 100 is not exactly representable in IEEE 754;
  // assert proximity rather than strict bit-equality.
  assert.ok(
    Math.abs(result - 4.999) < 1e-9,
    `Expected ~4.999 but got ${result}`,
  );
});

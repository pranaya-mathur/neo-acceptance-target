import assert from 'node:assert/strict';
import test from 'node:test';
import { applyDiscount, summarizeCart } from '../src/pricing.js';

test('applyDiscount reduces by percent', () => {
  assert.equal(applyDiscount(100, 10), 90);
});

test('summarizeCart totals line items', () => {
  assert.deepEqual(
    summarizeCart([{ price: 20, qty: 2 }, { price: 5, qty: 1 }]),
    { subtotal: 45, itemCount: 2 },
  );
});

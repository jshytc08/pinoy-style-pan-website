import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCart, loadCart, setQuantity, cartTotal } from '../script/cart.js';
test('rejects corrupted storage and unknown products', () => {
  assert.deepEqual(loadCart({ getItem() { return '{broken'; } }), {});
  assert.deepEqual(loadCart({ getItem() { throw Error('denied'); } }), {});
  assert.deepEqual(normalizeCart({ custard: -1, spinach: '2', unknown: 3 }), {});
  assert.deepEqual(normalizeCart([1, 2]), {});
});
test('quantities are bounded and removal does not mutate the previous cart', () => {
  const original = { custard: 1 };
  assert.deepEqual(setQuantity(original, 'custard', 0), {});
  assert.deepEqual(original, { custard: 1 });
  assert.deepEqual(setQuantity({}, 'chowfan', 1000), { chowfan: 99 });
  assert.deepEqual(setQuantity({}, 'fake', 1), {});
  assert.deepEqual(normalizeCart({ custard: 1000 }), { custard: 99 });
});
test('totals use the catalog prices across multiple items', () => {
  assert.equal(cartTotal({ custard: 2, spinach: 3, chowfan: 1 }), 185);
  assert.equal(cartTotal({}), 0);
});

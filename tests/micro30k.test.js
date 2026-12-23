import test from 'node:test';
import assert from 'node:assert/strict';
import { generate30kOrders, validateToast } from '../src/micro30kLogic.js';

test('generates 30,000 orders quickly and validates toast', () => {
  const start = performance.now();
  const items = generate30kOrders(30000);
  const elapsed = performance.now() - start;
  assert.equal(items.length, 30000);
  assert.ok(elapsed < 1000);
  assert.equal(validateToast('Order dispatched').valid, true);
});

test('edge case: handles empty, very large, and wrong-type input', () => {
  assert.equal(generate30kOrders(0).length, 0);
  assert.equal(validateToast('').valid, false);
  assert.equal(validateToast('x'.repeat(300)).valid, false);
  assert.equal(validateToast(null).valid, false);
});

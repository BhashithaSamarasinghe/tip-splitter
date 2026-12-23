import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitBill } from '../src/calc.js';

test('splits a bill with a tip', () => {
  assert.deepEqual(splitBill(100, 10, 2), { total: 110, perPerson: 55 });
});

test('rounds each share up to the next cent', () => {
  assert.equal(splitBill(10, 0, 3).perPerson, 3.34);
});

test('rejects zero people', () => {
  assert.throws(() => splitBill(100, 10, 0), /People/);
});

test('rejects a negative bill', () => {
  assert.throws(() => splitBill(-1, 10, 2), /Bill/);
});

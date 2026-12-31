import { expect, test } from 'vitest';
import { isValidSale, salePrice } from './sale.js';

test('accepts a normal discount', () => {
  expect(isValidSale([20])).toBe(true);
});

test('refuses a discount that is too big', () => {
  expect(isValidSale([80])).toBe(false);
});

test('takes the discount off the price', () => {
  expect(salePrice(100, 20)).toBe(80);
});

// New: the tests that Stryker showed were missing.
test('refuses the sale when only one discount is wrong', () => {
  expect(isValidSale([20, 80])).toBe(false);
});

test('accepts exactly 1 and exactly 50 percent', () => {
  expect(isValidSale([1, 50])).toBe(true);
});

test('refuses 0 and 51 percent', () => {
  expect(isValidSale([0])).toBe(false);
  expect(isValidSale([51])).toBe(false);
});

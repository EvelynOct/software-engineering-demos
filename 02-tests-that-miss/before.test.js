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

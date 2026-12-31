import { expect, test } from 'vitest';
import { refund } from './refund.js';

test('gives the money back', () => {
  expect(refund(50, false)).toEqual({ voucher: 0, money: 50 });
});

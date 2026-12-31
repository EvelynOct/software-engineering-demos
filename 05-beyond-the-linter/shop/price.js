import { isMember } from './customer.js';

export const MEMBER_DISCOUNT = 10;

export function priceFor(customer, price) {
  return isMember(customer) ? price - (price * MEMBER_DISCOUNT) / 100 : price;
}

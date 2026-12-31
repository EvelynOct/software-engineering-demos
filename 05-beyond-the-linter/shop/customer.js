import { priceFor } from './price.js';

export function isMember(customer) {
  return customer.points >= 100;
}

export function welcomeText(customer) {
  return `Shoes from ${priceFor(customer, 50)} euros`;
}

export function oldWelcomeText() {
  return 'Welcome to our shop';
}

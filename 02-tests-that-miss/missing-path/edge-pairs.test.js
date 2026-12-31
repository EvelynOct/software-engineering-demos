import { expect, test } from 'vitest';

const version = process.env.SHOP === 'before' ? 'before' : 'after';
const { describeSearch } = await import(`./search.${version}.js`);

// Each filter with its neighbor on and off. Together with the two earlier tests,
// these cover every pair of steps in the function.
test.each([
  [{ brand: 'Volt', size: 38, color: 'red' }, 'brand Volt and size 38 and color red'],
  [{}, ''],
  [{ brand: 'Volt' }, 'brand Volt'],
  [{ size: 38 }, 'size 38'],
  [{ color: 'red' }, 'color red'],
  [{ brand: 'Volt', color: 'red' }, 'brand Volt and color red'],
  [{ size: 38, color: 'red' }, 'size 38 and color red'],
])('%o', (filters, text) => {
  expect(describeSearch(filters)).toBe(text);
});

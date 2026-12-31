import { expect, test } from 'vitest';
import { describeSearch } from './search.before.js';

test('uses every filter', () => {
  expect(describeSearch({ brand: 'Volt', size: 38, color: 'red' })).toBe('brand Volt and size 38 and color red');
});

test('works without any filter', () => {
  expect(describeSearch({})).toBe('');
});

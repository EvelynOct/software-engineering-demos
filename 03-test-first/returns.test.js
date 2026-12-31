import { expect, test } from 'vitest';

// Run the same tests on each step: STEP=1-red, 2-green or 3-refactor.
const { canReturn } = await import(`./${process.env.STEP ?? '3-refactor'}.js`);

test('positive: unworn shoes can go back after 10 days', () => {
  expect(canReturn('2026-03-01', '2026-03-11', false)).toBe(true);
});

test('negative: worn shoes can not go back', () => {
  expect(canReturn('2026-03-01', '2026-03-11', true)).toBe(false);
});

test('corner: day 30 is still allowed', () => {
  expect(canReturn('2026-03-01', '2026-03-31', false)).toBe(true);
});

test('corner: day 31 is too late', () => {
  expect(canReturn('2026-03-01', '2026-04-01', false)).toBe(false);
});

test('corner: a date before the purchase is refused', () => {
  expect(canReturn('2026-03-01', '2026-02-28', false)).toBe(false);
});

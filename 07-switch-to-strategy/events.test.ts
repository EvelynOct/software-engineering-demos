import { describe, expect, test } from 'vitest';
import { checkEvent as after } from './after.ts';
import { checkEvent as before } from './before.ts';

// The same checks run on both versions: a refactoring must not change the behavior.
describe.each([['before', before], ['after', after]])('%s', (_name, checkEvent) => {
  test.each([
    ['shipped', { trackingCode: 'JX1' }, []],
    ['shipped', { trackingCode: ' ' }, ['trackingCode is required']],
    ['returned', { reason: 'too small' }, []],
    ['returned', {}, ['reason is required']],
    ['reviewed', { stars: 5 }, []],
    ['reviewed', { stars: 6 }, ['stars must be 1 to 5']],
    ['lost', {}, ['unknown event']],
    ['toString', {}, ['unknown event']],
  ])('%s %o', (type, data, errors) => {
    expect(checkEvent(type, data)).toEqual(errors);
  });
});

test('the forgotten event: before accepts an empty refund, after refuses it', () => {
  expect(before('refunded', {})).toEqual([]);
  expect(after('refunded', {})).toEqual(['reason is required']);
});

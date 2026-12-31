// The same as after.ts, but somebody forgot the rule for "refunded". On purpose, this does not compile.
export type EventType = 'shipped' | 'returned' | 'reviewed' | 'refunded';
type Rule = (data: Record<string, unknown>) => string[];

const required =
  (field: string): Rule =>
  (data) => {
    const value = data[field];
    return typeof value === 'string' && value.trim() !== '' ? [] : [`${field} is required`];
  };

const starsOneToFive: Rule = ({ stars }) =>
  typeof stars === 'number' && stars >= 1 && stars <= 5 ? [] : ['stars must be 1 to 5'];

// One rule per event type. If one is missing, this file does not compile.
const RULES = {
  shipped: required('trackingCode'),
  returned: required('reason'),
  reviewed: starsOneToFive,
} satisfies Record<EventType, Rule>;

export function checkEvent(type: string, data: Record<string, unknown>): string[] {
  if (!Object.hasOwn(RULES, type)) return ['unknown event'];
  return RULES[type as EventType](data);
}

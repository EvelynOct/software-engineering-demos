export type EventType = 'shipped' | 'returned' | 'reviewed' | 'refunded';
const TYPES: EventType[] = ['shipped', 'returned', 'reviewed', 'refunded'];

export function checkEvent(type: string, data: Record<string, unknown>): string[] {
  const errors: string[] = [];
  if (!TYPES.includes(type as EventType)) {
    errors.push('unknown event');
  } else {
    switch (type as EventType) {
      case 'shipped':
        if (typeof data.trackingCode !== 'string' || data.trackingCode.trim() === '') {
          errors.push('trackingCode is required');
        }
        break;
      case 'returned':
        if (typeof data.reason !== 'string' || data.reason.trim() === '') {
          errors.push('reason is required');
        }
        break;
      case 'reviewed':
        if (typeof data.stars !== 'number' || data.stars < 1 || data.stars > 5) {
          errors.push('stars must be 1 to 5');
        }
        break;
      // 'refunded' was added to the types and the list, but its case was forgotten.
    }
  }
  return errors;
}

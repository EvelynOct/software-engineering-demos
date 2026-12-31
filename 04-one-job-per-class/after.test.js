import { expect, test, vi } from 'vitest';
import { LoggingSender } from './after.js';

const message = { to: 'sari@example.com', subject: 'Your order is confirmed' };

test('passes the message to the sender inside', async () => {
  const inner = { send: vi.fn() };
  await new LoggingSender(inner).send(message);
  expect(inner.send).toHaveBeenCalledWith(message);
});

test('throws the very same error, so callers see no difference', async () => {
  const error = new Error('down');
  const inner = { send: vi.fn().mockRejectedValue(error) };
  vi.spyOn(console, 'log').mockImplementation(() => {});
  await expect(new LoggingSender(inner).send(message)).rejects.toBe(error);
});

test('logs once, without the email address', async () => {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {});
  log.mockClear();
  const inner = { send: vi.fn().mockRejectedValue(new Error('down')) };
  await new LoggingSender(inner).send(message).catch(() => {});
  expect(log).toHaveBeenCalledTimes(1);
  expect(log.mock.calls[0][0]).not.toContain('sari@example.com');
});

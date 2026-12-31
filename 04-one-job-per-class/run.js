import * as before from './before.js';
import * as after from './after.js';

// A mail server that is always down, so we can see what gets logged.
const brokenTransport = {
  async deliver() {
    throw Object.assign(new Error('connection refused'), { code: 'ECONNREFUSED' });
  },
};
const order = { id: 17, email: 'sari@example.com' };

console.log('BEFORE: one failed email');
await before.confirmOrder(new before.SmtpSender(brokenTransport), order);

console.log('\nAFTER: one failed email');
await after.confirmOrder(new after.LoggingSender(new after.SmtpSender(brokenTransport)), order);

// Job 1: send the email. Nothing else.
export class SmtpSender {
  constructor(transport) {
    this.transport = transport;
  }

  async send(message) {
    await this.transport.deliver(message);
  }
}

// Job 2: write the log. It wraps any sender, and it can be used like any sender.
export class LoggingSender {
  constructor(inner) {
    this.inner = inner;
  }

  async send(message) {
    try {
      await this.inner.send(message);
    } catch (error) {
      console.log(`WARN  Email failed: "${message.subject}" (${error.code})`);
      throw error; // the caller must still know that it failed
    }
  }
}

export async function confirmOrder(sender, order) {
  try {
    await sender.send({ to: order.email, subject: 'Your order is confirmed' });
  } catch {
    // Already logged once by LoggingSender. The order itself is still valid.
  }
}

// One class, two jobs: it sends the email and it writes the log.
export class SmtpSender {
  constructor(transport) {
    this.transport = transport;
  }

  async send(message) {
    try {
      await this.transport.deliver(message);
    } catch (error) {
      console.log(`WARN  Email to ${message.to} failed`);
      throw error;
    }
  }
}

export async function confirmOrder(sender, order) {
  try {
    await sender.send({ to: order.email, subject: 'Your order is confirmed' });
  } catch {
    // The caller does not know that the sender logged already, so it logs again.
    console.log(`WARN  Could not confirm order ${order.id} for ${order.email}`);
  }
}

import express from 'express';
import helmet from 'helmet';

export function createApp(db) {
  const app = express();

  // Problem 2: Helmet's default policy is made for web pages, not for an API.
  app.use(helmet());
  app.use(express.json());

  app.post('/reviews', async (req, res) => {
    const { text } = req.body ?? {};

    if (typeof text !== 'string' || text.length === 0 || text.length > 500) {
      return res.status(400).json({ message: 'Review must be 1 to 500 characters' });
    }

    // Problem 1: a NUL character passes the check above, then fails here.
    await db.query('INSERT INTO reviews (text) VALUES ($1)', [text]);
    res.status(201).json({ message: 'Thanks for your review!' });
  });

  app.use((err, req, res, next) => {
    // Broken JSON and similar errors already carry their own 4xx status.
    const status = err.status ?? 500;
    if (status >= 500) console.error('Server log:', err.code, err.message);
    res.status(status).json({ message: status >= 500 ? 'Internal server error' : 'Bad request' });
  });

  return app;
}

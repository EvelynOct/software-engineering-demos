import express from 'express';
import helmet from 'helmet';
import { rejectNul } from './reject-nul.js';

export function createApp(db) {
  const app = express();

  // Fix 2: this API only sends data, so the policy allows nothing.
  // base-uri and form-action do not fall back to default-src, so they are listed too.
  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: false,
        directives: {
          defaultSrc: ["'none'"],
          baseUri: ["'none'"],
          formAction: ["'none'"],
          frameAncestors: ["'none'"],
        },
      },
    }),
  );
  app.use(express.json());

  // Fix 1: one check, before all the routes.
  app.use(rejectNul);

  app.post('/reviews', async (req, res) => {
    const { text } = req.body ?? {};

    if (typeof text !== 'string' || text.length === 0 || text.length > 500) {
      return res.status(400).json({ message: 'Review must be 1 to 500 characters' });
    }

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

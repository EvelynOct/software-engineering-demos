import express from 'express';
import { PGlite } from '@electric-sql/pglite';

const version = process.argv[2] === 'after' ? 'after' : 'before';
const ORDERS = 1_000_000;
const CUSTOMERS = 5_000;

const db = new PGlite();
await db.exec(`
  CREATE TABLE orders (id int PRIMARY KEY, customer_id int NOT NULL, total int NOT NULL);
  INSERT INTO orders SELECT n, n % ${CUSTOMERS}, 20 + n % 180 FROM generate_series(1, ${ORDERS}) AS n;
`);
if (version === 'after') {
  // The fix: the database can go straight to one customer's orders.
  await db.exec('CREATE INDEX orders_by_customer ON orders (customer_id) INCLUDE (total)');
}
await db.exec('ANALYZE orders');

const app = express();
app.get('/customers/:id/summary', async (req, res) => {
  const { rows } = await db.query(
    'SELECT count(*)::int AS orders, sum(total)::int AS spent FROM orders WHERE customer_id = $1',
    [Number(req.params.id)],
  );
  res.json(rows[0]);
});
app.listen(3000, '127.0.0.1', async () => {
  const plan = await db.query('EXPLAIN SELECT count(*), sum(total) FROM orders WHERE customer_id = 7');
  console.log(`The "${version}" shop is running with ${ORDERS} orders`);
  for (const row of plan.rows) console.log('  ', row['QUERY PLAN']);
});

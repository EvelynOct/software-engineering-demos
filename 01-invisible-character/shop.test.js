import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createDatabase } from './database.js';

const version = process.env.SHOP === 'before' ? 'before' : 'after';
const { createApp } = await import(`./${version}/app.js`);

let db;
let server;
let url;

before(async () => {
  db = await createDatabase();
  server = await new Promise((resolve) => {
    const s = createApp(db).listen(0, '127.0.0.1', () => resolve(s));
  });
  url = `http://127.0.0.1:${server.address().port}/reviews`;
});

after(async () => {
  server.close();
  await db.close();
});

const send = (body) =>
  fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

const countReviews = async () =>
  (await db.query('SELECT count(*)::int AS total FROM reviews')).rows[0].total;

test('a normal review is saved', async () => {
  const total = await countReviews();
  assert.equal((await send({ text: 'Great shoes' })).status, 201);
  assert.equal(await countReviews(), total + 1);
});

test('an empty review is refused', async () => {
  assert.equal((await send({ text: '' })).status, 400);
});

test('a review with a NUL character is refused with 400 and not saved', async () => {
  const total = await countReviews();
  assert.equal((await send({ text: 'Great shoes\u0000' })).status, 400);
  assert.equal(await countReviews(), total);
});

test('a NUL character hidden in a nested list is refused', async () => {
  const body = { text: 'Great shoes', extra: { tags: ['red\u0000'] } };
  assert.equal((await send(body)).status, 400);
});

test('the content security policy allows nothing', async () => {
  const response = await send({ text: 'Great shoes' });
  assert.equal(
    response.headers.get('content-security-policy'),
    "default-src 'none';base-uri 'none';form-action 'none';frame-ancestors 'none'",
  );
});

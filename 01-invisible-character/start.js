import { createDatabase } from './database.js';

const version = process.argv[2] === 'after' ? 'after' : 'before';
const { createApp } = await import(`./${version}/app.js`);

const app = createApp(await createDatabase());
// 127.0.0.1 keeps the demo on your own computer.
app.listen(3000, '127.0.0.1', () => {
  console.log(`The "${version}" shop is running on http://localhost:3000`);
});

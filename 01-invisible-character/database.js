import { PGlite } from '@electric-sql/pglite';

// PGlite is PostgreSQL running inside Node, so there is nothing to install.
// The data lives in memory and disappears when the program stops.
export async function createDatabase() {
  const db = new PGlite();
  await db.exec('CREATE TABLE reviews (id serial PRIMARY KEY, text text NOT NULL)');
  return db;
}

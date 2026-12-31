// Runs both versions against a pretend warehouse that needs 100 ms for each answer.
import * as after from './after.js';
import * as before from './before.js';

const shoes = Array.from({ length: 10 }, (_, i) => `shoe ${i + 1}`);
const askStock = (shoe) => new Promise((resolve) => setTimeout(() => resolve(`${shoe}: 5 pairs`), 100));

for (const [name, { loadStock }] of Object.entries({ before, after })) {
  const start = performance.now();
  const stock = await loadStock(shoes, askStock);
  console.log(`${name.padEnd(7)}${stock.length} shoes in ${Math.round(performance.now() - start)} ms`);
}

// Asks for one shoe, waits for the answer, then asks for the next one.
export async function loadStock(shoes, askStock) {
  const stock = [];
  for (const shoe of shoes) {
    stock.push(await askStock(shoe));
  }
  return stock;
}

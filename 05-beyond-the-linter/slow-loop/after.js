// Asks for all shoes at once, then waits for all the answers together.
export async function loadStock(shoes, askStock) {
  return Promise.all(shoes.map((shoe) => askStock(shoe)));
}

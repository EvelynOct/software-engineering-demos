// A sale can have several discounts, for example 10 percent on boots and 30 percent on sandals.
// The sale is valid only when every discount is between 1 and 50 percent.
export function isValidSale(discounts) {
  return discounts.every((percent) => percent >= 1 && percent <= 50);
}

export function salePrice(price, percent) {
  return price - (price * percent) / 100;
}

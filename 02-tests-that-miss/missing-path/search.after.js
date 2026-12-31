// Describes a search in words. Every filter is optional.
export function describeSearch({ brand, size, color }) {
  let text = '';
  let and = '';
  if (brand) {
    text += `brand ${brand}`;
    and = ' and ';
  }
  if (size) {
    text += `${and}size ${size}`;
    and = ' and ';
  }
  if (color) {
    text += `${and}color ${color}`;
  }
  return text;
}

// GREEN: just enough code to make the tests pass.
export function canReturn(boughtOn, today, worn) {
  if (worn) {
    return false;
  }
  const days = (new Date(today) - new Date(boughtOn)) / 86400000;
  if (days >= 0 && days <= 30) {
    return true;
  }
  return false;
}

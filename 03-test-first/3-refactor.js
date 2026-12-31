// REFACTOR: the same behavior, easier to read. The tests did not change.
const RETURN_DAYS = 30;
const ONE_DAY = 24 * 60 * 60 * 1000;

const daysBetween = (from, to) => (new Date(to) - new Date(from)) / ONE_DAY;

export function canReturn(boughtOn, today, worn) {
  const days = daysBetween(boughtOn, today);
  return !worn && days >= 0 && days <= RETURN_DAYS;
}

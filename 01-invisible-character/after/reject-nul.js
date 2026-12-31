const NUL = '\u0000';

// Looks for a NUL in any string, key, list or nested object.
export function hasNul(value) {
  if (typeof value === 'string') return value.includes(NUL);
  if (Array.isArray(value)) return value.some(hasNul);
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).some(([key, item]) => key.includes(NUL) || hasNul(item));
  }
  return false;
}

export function rejectNul(req, res, next) {
  if (hasNul(req.body)) {
    return res.status(400).json({ message: 'Text contains a character that is not allowed' });
  }
  next();
}

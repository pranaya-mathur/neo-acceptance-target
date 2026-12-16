/**
 * DEFECT-2 (seeded): display names are not trimmed.
 * Expected fix: return value.trim()
 */
export function formatDisplayName(value) {
  return String(value || '').trim();
}

export function isActive(user) {
  return Boolean(user && user.active !== false);
}

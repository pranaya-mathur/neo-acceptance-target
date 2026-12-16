/**
 * DEFECT-1 (seeded): percent is treated as a multiplier instead of a percentage discount.
 * Expected fix: return amount * (1 - percent / 100)
 */
export function applyDiscount(amount, percent) {
  return amount * (1 - percent / 100);
}

export function summarizeCart(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { subtotal, itemCount: items.length };
}

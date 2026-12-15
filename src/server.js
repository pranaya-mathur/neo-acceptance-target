import { applyDiscount, summarizeCart } from './pricing.js';
import { formatDisplayName } from './users.js';

export function buildQuote(items, discountPercent, customerName) {
  const { subtotal } = summarizeCart(items);
  return {
    customer: formatDisplayName(customerName),
    subtotal,
    total: applyDiscount(subtotal, discountPercent),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(buildQuote([{ price: 100, qty: 1 }], 10, ' Ada '), null, 2));
}

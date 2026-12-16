/**
 * Computes the tax amount for a given price and tax rate.
 *
 * @param {number} amount      - The pre-tax monetary amount.
 * @param {number} ratePercent - The tax rate as a percentage (e.g. 10 for 10 %).
 * @returns {number} The tax portion: amount * ratePercent / 100.
 */
export function computeTax(amount, ratePercent) {
  return amount * ratePercent / 100;
}

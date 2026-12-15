# Acceptance seed map

## Workflow A — Repository intelligence
- Architecture: small Node ESM billing/users helper library with unit tests.
- Capability: cart summarization + discount + display name formatting.
- Key files: `src/pricing.js`, `src/users.js`, `src/server.js`.

## Workflow B — Defect investigation
- Report: "applyDiscount(100, 10) should be 90 but returns 1000"
- Expected evidence: `src/pricing.js` `applyDiscount`.

## Workflow C — Controlled repair
- Repair DEFECT-1; tests in `tests/pricing.test.js` must pass.
- Optional second repair: DEFECT-2 / `tests/users.test.js`.

## Workflow D — Feature implementation
- Requirement: add `computeTax(amount, ratePercent)` in `src/tax.js` returning `amount * ratePercent / 100`.
- Approve exact spec version before implementation.

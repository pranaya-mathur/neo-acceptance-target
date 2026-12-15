# neo-acceptance-target

Isolated non-GovGig fixture for Neo Engineering Platform acceptance (Workflows A–D).

## Seeded expectations

| ID | Kind | Expected root cause / outcome |
|---|---|---|
| DEFECT-1 | Bug | `src/pricing.js` `applyDiscount` multiplies percent instead of applying `1 - percent/100` |
| DEFECT-2 | Bug | `src/users.js` `formatDisplayName` returns leading/trailing spaces (trim missing) |
| FEATURE-1 | Feature | Add `src/tax.js` `computeTax(amount, rate)` with tests; rate as percent |

Do not use this repository for GovGig work.

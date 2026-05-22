# Tech plan — STORY-017: Sponsor Link & Name Signature — 2026-05-23

## Approach summary
Add a Buy Me a Coffee sponsor link to the footer of the Home page, the individual Calculator pages, and at the bottom of the About page. The sponsor link will point to `https://buymeacoffee.com/salauddin.n` and will open in a new tab with appropriate safety attributes (`target="_blank" rel="noopener noreferrer"`). The link will be styled inline next to the existing signature for developer attribution.

## DRY check
- No global Footer component currently exists; footers are individually defined in `src/pages/home.tsx` and `src/pages/calculator.tsx`, and the bottom section of `src/pages/about.tsx` acts as a text link container. We will update these three files directly and keep the inline styling and CSS classes consistent with their surrounding layout.

## Files to change
| File | Change type | Description |
|---|---|---|
| [home.tsx](file:///Users/salauddin/Projects/learning/Personal%20Projects/finance-calculator/src/pages/home.tsx) | Modify | Add Sponsor link next to signature in the footer. |
| [calculator.tsx](file:///Users/salauddin/Projects/learning/Personal%20Projects/finance-calculator/src/pages/calculator.tsx) | Modify | Add Sponsor link next to signature in the footer. |
| [about.tsx](file:///Users/salauddin/Projects/learning/Personal%20Projects/finance-calculator/src/pages/about.tsx) | Modify | Add Developer attribution & Sponsor link in the paragraph next to Disclaimer and Privacy. |

## New files required
None.

## Interface contract changes
None.

## Regression risk assessment
- [ ] Which existing tests could break? None. There are no tests targeting the footers or about page text content.
- [ ] Which integration points does this change touch? None.
- [ ] Is a feature flag needed to deploy safely? No. This is a simple cosmetic change.
- [ ] Are there DB migrations? No.

## Feature flag
Not needed.

## Definition of done (story technical)
- [ ] Acceptance criteria passing (Sponsor link correctly renders on Home, Calculator, and About pages, navigating to `https://buymeacoffee.com/salauddin.n` in a new tab)
- [ ] Regression tests still pass (`npm test` is green)
- [ ] Coverage not decreased from baseline
- [ ] No new patterns introduced without justification
- [ ] Accessibility considerations met (correct `aria-label` indicating external tab navigation, focus indicators)

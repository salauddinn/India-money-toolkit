# Implementation Plan — STORY-017: Sponsor Link & Name Signature

> **Status:** Approved
> **Version:** 1.0.0

## Goal
Add developer attribution ("Built with ❤️ by salauddinn") and a Buy Me a Coffee sponsor link ("Sponsor") directing to `https://buymeacoffee.com/salauddin.n` at the footer of the Home page, Calculator pages, and About page.

## Proposed Changes

### [MODIFY] [home.tsx](file:///Users/salauddin/Projects/learning/Personal%20Projects/finance-calculator/src/pages/home.tsx)
- Update the footer elements to display `Built with ❤️ by salauddinn · Sponsor`.
- Link "salauddinn" to `https://github.com/salauddinn` (opens in new tab).
- Link "Sponsor" to `https://buymeacoffee.com/salauddin.n` (opens in new tab) with an appropriate `aria-label` for accessibility.

### [MODIFY] [calculator.tsx](file:///Users/salauddin/Projects/learning/Personal%20Projects/finance-calculator/src/pages/calculator.tsx)
- Update the inline footer element to display `Built with ❤️ by salauddinn · Sponsor`.
- Link "salauddinn" to `https://github.com/salauddinn` (opens in new tab).
- Link "Sponsor" to `https://buymeacoffee.com/salauddin.n` (opens in new tab) with an appropriate `aria-label` for accessibility.

### [MODIFY] [about.tsx](file:///Users/salauddin/Projects/learning/Personal%20Projects/finance-calculator/src/pages/about.tsx)
- Add developer signature and Sponsor link at the bottom section next to Disclaimer and Privacy links:
  `Built with ❤️ by salauddinn · Sponsor`

## SDLC Gates
1. Critical Review (adversarial quality review)
2. Testing (Vitest suite execution and manual accessibility validation)
3. Code Review (standards compliance)

## Verification
- Running `npm test` to ensure no regression.
- Navigating to Home, Calculator, and About pages manually to verify the look-and-feel of the footers.
- Inspecting page footer links to confirm target is `https://buymeacoffee.com/salauddin.n` and links open in a new tab.
- Checking screen reader announcements / keyboard focusability for the new links.

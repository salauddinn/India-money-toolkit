---
status: TO_DO
milestone: M1
track: A
depends_on: None
---

# STORY-017: Sponsor Link & Name Signature

**Acceptance criteria:**
- Given a user is on the Home page, any Calculator page, or the About page
- When they scroll to the footer
- Then they see the developer signature "Built with ❤️ by salauddinn" followed by a link/button to "Sponsor" or "Buy Me a Coffee"
- Given a user clicks the "Sponsor" link
- When they click it
- Then it opens a new tab navigating to `https://buymeacoffee.com/salauddin.n`

**Tasks:**
- [ ] Add Sponsor/Buy Me a Coffee link next to developer signature in `src/pages/home.tsx` footer
- [ ] Add Sponsor/Buy Me a Coffee link next to developer signature in `src/pages/calculator.tsx` footer
- [ ] Add Developer signature and Sponsor/Buy Me a Coffee link to bottom links section in `src/pages/about.tsx`
- [ ] Ensure all sponsor links have correct `target="_blank" rel="noopener noreferrer"` and accessible `aria-label` properties
- [ ] Run test suite `npm test` to verify no regressions

**Files owned:**
- `src/pages/home.tsx`
- `src/pages/calculator.tsx`
- `src/pages/about.tsx`

**Merge strategy:** Feature branch, squash merge to main
**HITL before starting:** No

---
story_id: STORY-017
status: DONE
agent: Antigravity
model: Gemini 3.5 Flash (High)
started_at: "2026-05-23T01:15:00"
completed_at: "2026-05-23T01:22:00"
elapsed_minutes: 7
hitl_count: 1
tokens_input: 45000
tokens_output: 10000
stage_tokens:
  planning: 35000
  implementation: 15000
  review: 5000
blocked_reason: ""
git_branch: feature/STORY-017-sponsor-link
git_commit_sha: ""
git_merge_status: pending
---

# Workspace: STORY-017

## Context

> **Task:** Add Sponsor link & Name Signature to the application footers.
> **Date:** 2026-05-23
> **Status:** Active
> **Version:** 1.0.0

## Active Context

Implementing sponsor link pointing to `https://buymeacoffee.com/salauddin.n` and developer signature "salauddinn" next to it.

## Relevant Files

- `src/pages/home.tsx`
- `src/pages/calculator.tsx`
- `src/pages/about.tsx`

## Key Constraints

- Maintain WCAG 2.2 AA accessibility target.
- Links must open in a new tab with safety properties.
- Test suite must remain green.

## Acceptance Criteria

- Given a user is on the Home page, any Calculator page, or the About page
- When they scroll to the footer
- Then they see the developer signature "Built with ❤️ by salauddinn" followed by a link/button to "Sponsor" or "Buy Me a Coffee"
- Given a user clicks the "Sponsor" link
- When they click it
- Then it opens a new tab navigating to `https://buymeacoffee.com/salauddin.n`

## Tasks
- [x] Create feature branch: `feature/STORY-017-sponsor-link`
- [x] Add Sponsor/Buy Me a Coffee link next to developer signature in `src/pages/home.tsx` footer
- [x] Add Sponsor/Buy Me a Coffee link next to developer signature in `src/pages/calculator.tsx` footer
- [x] Add Developer signature and Sponsor/Buy Me a Coffee link to bottom links section in `src/pages/about.tsx`
- [x] Run full test suite — confirm no regression
- [x] Security checklist
- [ ] Commit story: `git add . && git commit -m "feat(STORY-017): add sponsor link and signature"`
- [ ] After code-review PASS: squash merge to main and delete branch

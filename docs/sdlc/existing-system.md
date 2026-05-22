# Existing system analysis

> **Status:** Approved
> **Version:** 1.0.0

## Tech stack
| Component | Technology | Version | Notes |
|---|---|---|---|
| Language | TypeScript | 5.9.2 | Strict mode enabled |
| Runtime | Node.js | v24.13.0 | via `.nvmrc` |
| Build Tool / Dev Server | Vite | 7.3.2 | |
| UI Library | React | 19.1.0 | |
| Routing | wouter | 3.3.5 | |
| Styling | TailwindCSS | 4.1.14 | Using `@tailwindcss/vite` integration |
| Database | None | N/A | Local browser storage only |
| Test runner | Vitest | 3.2.4 | Unit + integration |

## Test coverage baseline
- Total tests: 145
- Passing: 145
- Failing: 0
- Coverage: N/A (coverage dependency `@vitest/coverage-v8` not installed)
- Last run: 2026-05-23T01:12:44

**This baseline must not decrease. Any change that drops coverage requires HITL approval.**

## Existing patterns
- Error handling: Inline validation-driven UI errors based on Zod parses.
- Logging: A single styled console log on app load in `src/main.tsx`.
- Input validation: Shared parser/validator modules under `src/lib/validation/`.
- Directory structure: Split into `src/components`, `src/features`, `src/lib`, and `src/pages`.
- Naming: kebab-case files, PascalCase React components.

## Known tech debt
- Double-footer layout where `src/pages/home.tsx` and `src/pages/calculator.tsx` duplicate footer structure.

## Integration points
| Integration | Direction | Protocol | Notes |
|---|---|---|---|
| Browser localStorage | outbound | Web Storage API | Used for theme and calculator defaults |
| GitHub Actions CI | outbound | GitHub Actions | Runs tests, build, and audit |

## Fragile / high-risk areas
- `src/index.css`: Global styles, layout styling and variables are configured here.
- `src/pages/home.tsx` and `src/pages/calculator.tsx`: Primary page files containing layout components.

## Constraints
- Calculator formulas and locked data contracts must remain unchanged unless explicitly re-approved.
- V1 remains frontend-only with no server-side storage or authentication.
- India-first terminology and INR defaults must remain intact.

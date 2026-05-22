# Finance Calculator India

**Live at:** [https://salauddinn.github.io/finance-calculator/](https://salauddinn.github.io/finance-calculator/)

India-first consumer finance calculator web app for personal loans, home loans, SIP growth, and fixed deposits. The app is built for fast calculations, clear assumptions, and browser-local preference persistence without user accounts.

## Features

- Personal loan EMI calculator
- Home loan calculator with simple and advanced planning modes
- SIP growth calculator
- Fixed deposit maturity calculator
- Interactive range sliders for fast numeric input
- Vertical, mobile-friendly component layouts
- Light and dark themes
- Local preference persistence for recent inputs
- Accessible navigation and production security headers

## Stack

- React 19
- Vite 7
- Tailwind CSS v4
- Wouter for routing
- TypeScript 5
- Vitest for unit and integration tests

## Getting started

```bash
nvm use
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Scripts

```bash
npm test
npm run build
```

## Deployment

V1 is designed for GitHub Pages deployment. A production release should pass:

- `npm test`
- `npm run build`
- `npm audit --audit-level=high`

GitHub Actions CI runs these checks on pushes to `main` and on pull requests via [`.github/workflows/ci.yml`](./.github/workflows/ci.yml). Continuous Deployment to GitHub Pages is handled via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

## Project docs

- Product requirements: [docs/product/features/brd.md](./docs/product/features/brd.md)
- Design system: [docs/product/design-system.md](./docs/product/design-system.md)
- Architecture: [docs/architecture/tech-architecture.md](./docs/architecture/tech-architecture.md)
- Existing System state: [docs/architecture/existing-system.md](./docs/architecture/existing-system.md)
- Implementation plan: [docs/sdlc/epics/implementation-plan.md](./docs/sdlc/epics/implementation-plan.md)

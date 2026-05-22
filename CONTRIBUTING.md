# Contributing to Finance Calculator India

First off, thank you for considering contributing to Finance Calculator India! It's people like you that make open source such a great community.

## Development Setup

To set up the project locally for development, follow these steps:

1. **Fork the repository** to your own GitHub account.
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/salauddinn/finance-calculator.git
   cd finance-calculator
   ```
3. **Use the correct Node version**. If you use `nvm`:
   ```bash
   nvm use
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` to view it in the browser.

## Testing

We use Vitest for unit tests and Playwright for end-to-end testing.

- Run unit tests before submitting a PR:
  ```bash
  npm test
  ```
- Run end-to-end tests:
  ```bash
  npm run test:e2e
  ```
- Build the project to ensure no type or compilation errors:
  ```bash
  npm run build
  ```

## Making Changes

1. **Create a branch** for your feature or bug fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
   *(Use prefixes like `feature/`, `bugfix/`, `docs/`, or `refactor/`)*
2. **Commit your changes**. Write clear, concise commit messages.
3. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```
4. **Open a Pull Request** against the `main` branch of this repository.

## Pull Request Process

1. Ensure any new or modified code has appropriate test coverage.
2. Update the `README.md` with details of changes to the interface, if applicable.
3. Follow the PR template and fill out the checklist.
4. Once you open a PR, GitHub Actions will automatically run tests and builds. Ensure they pass.

We will review your PR as soon as possible. Thank you for your contributions!

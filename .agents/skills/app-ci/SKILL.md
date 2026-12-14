---
name: app-ci
description: >-
  Generates, configures, and maintains CI/CD pipelines, GitHub Actions workflows, PR gates, and dependency automation.
  Use this skill whenever the user requests CI/CD setup, GitHub Actions, pipeline automation,
  automated build checks, or runs /ci or /pipeline.
---

# App CI/CD & Pipeline Automation Skill

This skill guides the agent in setting up automated Continuous Integration and Continuous Deployment (CI/CD) pipelines. For a solo developer, an automated CI pipeline functions as a tireless gatekeeper, ensuring every Git push or Pull Request passes type checks, linting, security audits, and tests before production deployment.

---

## Core CI/CD Architecture

```mermaid
graph LR
    A[Git Push / PR] --> B[GitHub Actions Runner]
    B --> C[1. Checkout & Setup Node]
    C --> D[2. Install Dependencies with Cache]
    D --> E[3. Type Check: tsc --noEmit]
    E --> F[4. Lint: npm run lint]
    F --> G[5. Unit & API Tests: npm test]
    G --> H[6. Build: npm run build]
    H --> I[✅ Green Check / Preview Deploy]
```

---

## Workflow Steps

### Step 1: GitHub Actions CI Pipeline Setup
Create `.github/workflows/ci.yml`:

```yaml
name: CI Pipeline

permissions:
  contents: read

on:
  push:
    branches: [ main, dev ]
  pull_request:
    branches: [ main, dev ]

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  validate:
    name: Lint, Typecheck & Test
    runs-on: ubuntu-latest
    timeout-minutes: 15
    permissions:
      contents: read

    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Type Check
        run: npx tsc --noEmit

      - name: Lint Check
        run: npm run lint

      - name: Run Tests
        run: npm test -- --coverage
        env:
          CI: true

      - name: Build Application
        run: npm run build
        env:
          NODE_ENV: production
```

---

> **Least-Privilege Note**: The workflows above grant `contents: read` only. If a step needs to post PR comments, create issues, or publish packages, add the smallest explicit permission required (e.g., `issues: write`, `packages: write`) and document the justification in a comment just above the added permission line. Job-level permissions override top-level defaults; repeat `contents: read` alongside any added permission.

---

### Step 2: Automated Dependency Updates (Dependabot)
Create `.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 5
    reviewers:
      - "${{ github.actor }}"
    commit-message:
      prefix: "chore(deps)"
```

---

### Step 3: Git Branch & Pull Request Protection Strategy
Recommend or enforce standard branching practices:
1. **`main`**: Production-ready branch. Direct pushes should be protected; merges occur only via clean PRs or tagged releases.
2. **`dev`**: Staging/integration branch for continuous testing.
3. **`feat/<feature-name>`**, **`fix/<bug-name>`**: Short-lived feature branches created for specific tasks.

---

### Step 4: Optional Production Deploy Job & PR Template
If the user requests deployment in the pipeline (e.g. `/ci --with-deploy`), pair CI with `app-deploy` by adding a conditional `deploy` job to `.github/workflows/ci.yml` that runs **only** on `push` to `main` after `validate` succeeds:

```yaml
  deploy:
    name: Production Deploy
    needs: validate
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      # Add platform-specific deploy step (see app-deploy):
      # - Vercel:  npx vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
      # - Netlify: npx netlify deploy --prod (with NETLIFY_AUTH_TOKEN & NETLIFY_SITE_ID)
      # - Docker/GHCR: docker/build-push-action to ghcr.io
      # - GitHub Pages: actions/deploy-pages@v4
```

Also create `.github/pull_request_template.md` to link PRs cleanly to tickets (`/ticket` / `/plan` / `/work`):

```markdown
## Summary
<!-- Briefly describe what this PR changes -->

Closes #

## Checklist
- [ ] Typecheck, lint, and tests pass locally
- [ ] Challenger review / self-review completed
```

---

### Step 5: Verification & Delivery Report
1. Verify YAML syntax and indentation in `.github/workflows/ci.yml`.
2. Ensure all scripts referenced in the workflow (`lint`, `test`, `build`) exist in `package.json`.
3. Provide summary report to developer:
```markdown
## 🚀 CI/CD Pipeline Established

- **Pipeline File**: `.github/workflows/ci.yml`
- **Automation Triggers**: Pushes & PRs to `main` and `dev`
- **Gates Enforced**:
  - ✅ Clean dependency installation (`npm ci`)
  - ✅ TypeScript static type checking (`tsc --noEmit`)
  - ✅ ESLint style and quality gate (`npm run lint`)
  - ✅ Automated test suite execution (`npm test`)
  - ✅ Production build verification (`npm run build`)
- **Dependabot Config**: `.github/dependabot.yml` (weekly security updates)
```

---

## Error Handling & Fallbacks

If any step in this CI/CD setup or execution fails:
1. **`npm ci` failure**: Ensure `package-lock.json` is committed and synchronized with `package.json`. Run `npm install` locally and commit lockfile changes.
2. **Action Timeout / Resource Limit**: Add `timeout-minutes: 15` and ensure cache keys are scoped properly to prevent redundant package downloads.
3. **Environment Secrets**: If tests require environment variables, inject dummy test secrets into the workflow via `env:` block (e.g. `JWT_SECRET: test-secret`).
4. **Escalate**: If GitHub runner fails on unfamiliar environment issues, present the raw workflow step logs to the developer.

# ⚡ Agentic Fullstack Development System (Solo Dev Kit)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Architecture: Deterministic Governance](https://img.shields.io/badge/Architecture-Deterministic%20Governance-indigo.svg)](#-architectural-pillars)
[![Stack: TS / JS Framework Agnostic](https://img.shields.io/badge/Stack-TS%2FJS%20Framework%20Agnostic-orange.svg)](#-ts--js-framework-agnostic-scaffolding)
[![Security: OWASP Top 10 Ready](https://img.shields.io/badge/Security-OWASP%20Top%2010%20Ready-emerald.svg)](#-enterprise-grade-quality-gates)
[![Performance: Core Web Vitals](https://img.shields.io/badge/Performance-INP%20%26%20LCP%20Optimized-brightgreen.svg)](#-enterprise-grade-quality-gates)

A production-grade, **TypeScript / JavaScript framework-agnostic Cognitive Development Environment and Governance Template** engineered for developers building fullstack web applications with autonomous AI coding agents (Antigravity, Cursor, Claude Code, Copilot).

---

## 🎯 Executive Summary & Value Proposition

Trained LLMs are exceptionally fast code generators, but without deterministic rails they introduce **architectural drift, security vulnerabilities, and context degradation**. 

Most AI-generated codebases fail in production not because the model writes bad code, but because **the development loop lacks architectural constraints, automated regression gates, and state persistence**.

**Agentic Fullstack Template** bridges the gap between stochastic AI generation ("vibe coding") and disciplined, studio-grade software engineering. It provides a turn-key cognitive operating system that forces AI agents to adhere to strict single-source-of-truth blueprints, automated testing gates, and OWASP security standards from day zero.

### 💼 Engineering Value & Mechanisms

| Problem in Modern AI Development | How This System Solves It | Concrete Mechanism |
| :--- | :--- | :--- |
| **Context Window Degradation ("Context Rot")** | **Targeted State Handoff (`app-memory`)**: Reads only 2–4 essential blueprint files per session via `SESSION_STATE.md`. | **Minimizes token waste** by loading targeted state instead of re-reading the entire repo. |
| **Architectural & Design Drift** | **Single Source of Truth (`.agents/blueprint/`)**: CSS `:root` design tokens, component rules, and unified Zod envelopes. | **Enforces consistent styling and API contracts** across multi-session sprints. |
| **Security & Compliance Blindspots** | **Shift-Left Security Scanner (`app-security`)**: Built-in OWASP Top 10 checks, secret leak detection, and parameterized queries. | **Catches common vulnerabilities** and unvalidated payloads before code is merged. |
| **Unverified AI Changes** | **Bounded Challenger & CI Gates (`app-work`, `app-ci`)**: Clean-context Challenger review (max 2x) + GitHub Actions CI. | **Blocks broken builds, failing tests, and missing criteria** before opening a PR. |

---

## 🏛️ Architectural Pillars

```
.agents/
├── blueprint/          # 📌 Single Source of Truth (PRD, Architecture, Style, Status, Security)
├── rules/              # 🛡️ Non-Negotiable Fullstack Development Standards
└── skills/             # ⚡ 21 Autonomous Agent Capabilities (Execution Workflows)
```

1. **Persistent Single Source of Truth (`.agents/blueprint/`)**:
   Every architectural decision, data contract, visual token, and feature status is grounded in version-controlled markdown specifications. The agent never guesses requirements or invents ad-hoc patterns.
2. **Deterministic Governance (`.agents/rules/fullstack-dev.md`)**:
   Hard constraints that the agent cannot violate: mandatory Zod input validation, standardized `{ success, data, error }` response envelopes, parameterized queries, and mobile-first WCAG 2.1 AA accessibility.
3. **Autonomous Execution Skills (`.agents/skills/`)**:
   21 structured capabilities equipped with validation checklists, error recovery, and tool invocations.

---

## 🔄 The Solo Developer Closed Loop

A disciplined development cycle that maintains high engineering velocity while guaranteeing zero quality regression:

```mermaid
graph TD
    A["🌅 1. /resume<br/>(Restore minimal context: 2–4 files)"] --> R["🔍 2. /research<br/>(Investigate patterns, risks & scope)"]
    R --> P["📋 3. /plan<br/>(Create GitHub Issue or local ticket)"]
    P --> B["🔨 4. /work<br/>(Builder ↔ Challenger loop, max 2x)"]
    B --> C["🧪 5. Verification<br/>(/test browser & /test-unit API)"]
    C -- Defect Detected --> D["🐛 Diagnostics & Fix<br/>(/debug & log to KNOWN_BUGS)"]
    D --> B
    C -- Clean Pass --> E["🔍 6. Quality & Security Gate<br/>(/review, /optimize, /security, /perf)"]
    E --> F["🌆 7. State Checkpoint<br/>(/save session state & dev diary)"]
    F --> G["🚀 8. CI/CD & Deploy<br/>(/ci, /ci --with-deploy, /build)"]
```

### ⚡ Fast Track vs. Full Loop

You don't need all 21 skills for every edit — match the workflow to the task size:
- **Small tweak or quick fix** (e.g., button color, typo, single-file bug): Ask the agent directly, or run `/debug` → `/test`.
- **New feature or multi-file change**: Run the 3-stage ticket loop: `/research` → `/plan` → `/work`.
- **New or existing project setup**: Run `/init` (greenfield) or `/onboard` (existing codebase).

<details>
<summary><strong>Example: What a <code>/work #12</code> run looks like</strong></summary>

```text
1. Branch:    feat/issue-12-password-reset
2. Builder:   Implemented POST /api/auth/reset + Zod schema + ResetForm UI
3. Verifier:  tsc --noEmit (pass), npm run lint (pass), npm test (14/14 pass)
4. Challenger (Round 1):
   FAIL — BLOCKER: Missing rate-limit / token expiry check on /api/auth/reset
5. Builder + Verifier (Fix Round 1):
   Added 15m token TTL + 429 guard; tests updated (16/16 pass)
6. Challenger (Round 2):
   PASS (0 blockers, 1 minor note)
7. PR Ready:  gh pr create --title "feat: password reset flow" --body "Closes #12"
```

</details>

---

## ⚡ Complete Agent Skills & Slash Command Matrix

The system arms your AI coding assistant with **21 production skills** divided into lifecycle automation and specialized engineering domains:

### 🔄 Lifecycle & Governance Skills (14 skills, 15 commands)
| Command | Skill | Domain / Scope | Technical Deliverables |
| :--- | :--- | :--- | :--- |
| `/resume` | `app-memory` | **Session Bootstrapping** | Restores state from `SESSION_STATE.md`; loads only 2–4 targeted files to preserve context window. |
| `/init` | `app-init` | **Project Initialization** | Executes interactive 6-question *Grill-Me* interview, writes blueprint, scaffolds stack. |
| `/onboard` | `app-onboard` | **Codebase Discovery** | Audits legacy or existing repositories; reverse-engineers full `.agents/blueprint/` specifications. |
| `/research` | `app-research` | **Feature Research** | Investigates codebase patterns, affected modules, risks, and edge cases before creating a ticket. |
| `/plan` | `app-plan` | **Ticket Creation** | Turns research into a scoped GitHub Issue (or local ticket) with clear acceptance criteria. |
| `/work` | `app-work` | **Multi-Agent Execution** | Runs Builder -> Verifier -> Challenger loop (max 2 fix rounds) on a ticket and prepares a PR. |
| `/test` | `app-test` | **Automated Browser E2E** | Runs headless browser subagent: validates rendering, console exceptions, responsive layout, and forms. |
| `/test-unit` | `app-test-unit` | **Automated Unit & API Testing** | Configures and runs Vitest/Jest test suites, Zod schema validation, API contracts, and coverage gates. |
| `/ci` | `app-ci` | **Pipeline Engineering** | Generates GitHub Actions (`ci.yml`), optional `main` deploy job (`/ci --with-deploy`), PR template, and Dependabot. |
| `/docs` | `app-docs` | **Documentation Suite** | Generates Standard Readme, Keep a Changelog, REST API reference, and Production Operations Runbook. |
| `/debug` | `app-debug` | **Systematic Diagnostics** | Root-cause analysis for hydration mismatches, auth errors, CORS, and logs to `KNOWN_BUGS.md`. |
| `/review` | `app-review` | **Quality Assurance** | Audits code against WCAG 2.1 AA, Core Web Vitals, modularity, and style drift. |
| `/optimize` | `app-optimize` | **Codebase Refactoring** | Untangles spaghetti code, breaks monolithic files into single-responsibility units, and optimizes architecture. |
| `/save` | `app-memory` | **Session Handoff** | Analyzes session delta, updates `SESSION_STATE.md`, records dev log, and prepares fresh handoff. |
| `/build` | `app-deploy` | **Production Packaging** | Validates production builds, generates containerization configs (Docker), and prepares deployment assets. |

### 🛠️ Specialized Engineering Domain Skills (7)
| Command | Skill | Domain / Scope | Technical Deliverables |
| :--- | :--- | :--- | :--- |
| `/ui` | `app-ui` | **Design System & Components** | Builds accessible UI components strictly adhering to CSS tokens in `STYLE_GUIDE.md` (Light & Dark). |
| `/api` | `app-api` | **Backend Routes & Middleware** | Constructs standardized endpoints with Zod payload validation, auth guards, and `{ success, data, error }`. |
| `/db` | `app-db` | **Database & Migrations** | Relational data modeling, indexed foreign keys, ORM migrations (Prisma/Drizzle/SQL), and seed fixtures. |
| `/ai` | `app-ai` | **Production LLM Integration** | Streaming chat, structured Zod object generation, prompt externalization, and token budget guards. |
| `/email` | `app-email` | **Transactional Email** | React Email templates, multi-provider clients (Resend/SendGrid), and delivery compliance (SPF/DKIM). |
| `/perf` | `app-perf` | **Performance Engineering** | Core Web Vitals profiling (INP < 200ms, LCP < 2.5s), bundle size analysis, dynamic imports, and HTTP caching. |
| `/security` | `app-security` | **Security & Compliance** | OWASP Top 10 vulnerability scanner, hardcoded secret detection, SQL injection checks, and CORS policy audit. |

---

## 🛠️ TS / JS Framework-Agnostic Scaffolding

This template is built for **TypeScript / JavaScript** fullstack projects without locking you into a specific framework. `/init` conducts an architectural interview and scaffolds the stack you choose:

- **Frontend**: Next.js (App Router), Vite + React, SvelteKit, Astro, or vanilla HTML/CSS/JS.
- **Backend**: Next.js Server Actions / Route Handlers, Express, Fastify, Hono, or serverless functions.
- **Data & Persistence**: PostgreSQL, SQLite, Supabase, MongoDB, with Prisma, Drizzle, or raw SQL.
- **Authentication**: NextAuth, Clerk, Supabase Auth, Firebase, or custom JWT with HTTP-only cookies.
- **Deployment**: Vercel, Netlify, Docker multi-stage containers, Railway, Fly.io, or static GitHub Pages.

---

## 🔒 Enterprise-Grade Quality Gates

Every project initialized from this template inherits industrial-strength software engineering standards:

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        BUILT-IN QUALITY GATES                          │
├────────────────────────────────────────────────────────────────────────┤
│ 🛡️  Security:      OWASP Top 10 compliance, Zod sanitization, .env     │
│ ♿  Accessibility: WCAG 2.1 AA compliant, visible focus, ARIA-ready    │
│ ⚡  Performance:    Core Web Vitals (LCP < 2.5s, INP < 200ms, CLS < 0.1) │
│ 🧪  Verification:   Vitest unit testing + automated browser subagent   │
│ 🚨  Resilience:     Ops Runbook, health probes, emergency rollback     │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Option A: Zero-Install via `npx` (New or Existing Projects) — Recommended
Initialize any project directly from GitHub without cloning or copy/pasting `.agents`:
```bash
cd my-project
npx github:Samrude1/agentic-fullstack-template init
```
Then open your AI coding environment (e.g., `agy`) and run `/init` for a new project or `/onboard` for an existing codebase.

To sync an existing project with the latest skills and rules without touching `.agents/blueprint/`:
```bash
npx github:Samrude1/agentic-fullstack-template update
```

### Option B: Install `afs` Globally
Install once to get the short `afs` command everywhere:
```bash
npm install -g github:Samrude1/agentic-fullstack-template
```
*(Or clone this repo and run `npm link` if you are developing/customizing the template locally.)*

Then in any project directory:
```bash
cd my-project
afs init                # Copies .agents/ and AGENTS.md (skips existing files unless --force)
afs init --with-github  # Also copies .github/pull_request_template.md
afs update              # Updates skills, rules, and AGENTS.md; leaves blueprint untouched
afs status              # Checks installed skills and blueprint status
agy                     # Launch Antigravity CLI -> /init or /onboard, then /research -> /plan -> /work
```

### Option C: Clone Directly
```bash
git clone https://github.com/Samrude1/agentic-fullstack-template.git my-app
cd my-app
```
Open the directory in **Antigravity** (`agy`), **Cursor**, or your preferred AI coding environment, and run `/init` in chat.

> **Using Cursor, Claude Code, or GitHub Copilot?**
> `AGENTS.md` and `.agents/skills/` are read natively by Antigravity and Codex. For **Claude Code**, add `@AGENTS.md` to your `CLAUDE.md`; for **GitHub Copilot**, reference `AGENTS.md` in `.github/copilot-instructions.md` so the same rules and blueprint conventions apply.

---

## 📄 License & Attribution

Distributed under the **MIT License**. Free for personal, commercial, enterprise, and client development. Built for high-velocity software engineers who demand production-grade quality.

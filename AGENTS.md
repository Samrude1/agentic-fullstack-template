# AGENTS.md – Fullstack Application Agent Guidelines (Solo Dev Kit)

This repository is a professional **Fullstack Web Application** development template and cognitive environment optimized for **seamless collaboration between a solo developer and an AI coding agent**.

---

## 🎯 Core Operating Principles for the Agent

1. **Single Source of Truth**:
   - All persistent project data, architecture, product requirements, styling tokens, and status reside in `.agents/blueprint/`.
   - Never make assumptions about features or requirements without checking `.agents/blueprint/PRD.md`.
   - All UI components, buttons, and colors must strictly adhere to `.agents/blueprint/STYLE_GUIDE.md`.
   - All security standards and audit findings reference `.agents/blueprint/SECURITY_AUDIT.md`.
2. **Engineering Standards**:
   - Always follow `.agents/rules/fullstack-dev.md`.
   - Clean, modular architecture with clear separation of concerns (frontend, backend, data layer).
   - Security-first mindset: no secrets in code, validated inputs (Zod), proper auth flows.
   - Accessible, responsive, and performant UI (WCAG 2.1 AA & Core Web Vitals compliant).
   - Structured, streaming-first AI integration with token cost safeguards.
3. **Context and Token Management**:
   - Keep sessions focused and compact.
   - When the developer ends the session, execute `/save` (`memory`).
   - When starting a fresh session, execute `/memory` (`memory`) and read only the 2–4 key files specified in `SESSION_STATE.md`.

---

## ⚡ Slash Commands & Skills Mapping

The agent must activate the corresponding skill (`.agents/skills/<skill-name>/SKILL.md`) when the user invokes these commands or requests the corresponding task:

### Lifecycle & Quality Commands
| Command | Skill | Purpose |
| :--- | :--- | :--- |
| `/memory`, `/start-session` | `memory` | Session start: read `SESSION_STATE.md` and deliver a concise 3-sentence kick-off debrief |
| `/init` | `init` | Initialize new app: *Grill-Me* interview, PRD & blueprint creation, project scaffold |
| `/onboard`, `/audit` | `onboard` | Audit and reverse-engineer existing codebase, build blueprint |
| `/research` | `research` | Investigate feature feasibility, codebase patterns, risks, and edge cases before coding |
| `/ticket` | `ticket` | Create a structured GitHub Issue (or local ticket) with acceptance criteria |
| `/work`, `/sprint` | `work` | Execute a ticket with Builder -> Verifier -> Challenger loop (max 2 fix rounds) + PR |
| `/review` | `review` | Code quality assurance: performance, a11y, SEO, architecture audit |
| `/optimize`, `/refactor` | `optimize` | Codebase refactoring: untangles spaghetti logic, decomposes monoliths, optimizes architecture |
| `/test` | `test` | Automated browser testing: page load, navigation, forms, console errors, responsive |
| `/test-unit`, `/unit-test` | `test-unit` | Automated unit & integration testing: Vitest/Jest, API tests, coverage reporting |
| `/ci`, `/pipeline` | `ci` | CI/CD pipeline setup: GitHub Actions, automated checks, PR gates, Dependabot |
| `/docs`, `/doc` | `docs` | Studio documentation suite: Standard README, CHANGELOG, RUNBOOK, API docs, ADRs |
| `/debug`, `/fix` | `debug` | Systematic diagnostics: root cause analysis, fix proposal, `KNOWN_BUGS.md` logging |
| `/save`, `/checkpoint` | `memory` | Session end: summarize state, define next task, save handoff context |
| `/build`, `/deploy` | `deploy` | Production build, deployment packaging (Vercel, Netlify, Docker, GitHub Pages) |

### Specialized Domain Commands
| Command | Skill | Purpose |
| :--- | :--- | :--- |
| `/ui`, `/component` | `ui` | Build accessible, responsive UI components strictly adhering to `STYLE_GUIDE.md` |
| `/api`, `/endpoint` | `api` | Standardized API routes: Zod input validation, uniform error envelopes, auth checks |
| `/db`, `/database` | `db` | Database engineering: schemas, relations, indexes, migrations, and seed data |
| `/ai`, `/llm` | `ai` | Production AI integration: streaming, structured Zod outputs, prompt management |
| `/email` | `email` | Transactional email systems: React Email templates, Resend/SendGrid, SPF/DKIM |
| `/perf`, `/optimize-perf` | `perf` | Performance & Core Web Vitals optimization: bundle analysis, Lighthouse, caching |
| `/security`, `/sec-audit` | `security` | Comprehensive OWASP Top 10 security audit, CVE scan, and `SECURITY_AUDIT.md` logging |

---

## 🔄 The Solo Developer Loop

```mermaid
graph TD
    A["🌅 Start Session: /memory"] --> R["🔍 Research: /research"]
    R --> P["📋 Create Ticket: /ticket"]
    P --> B["🔨 Build & Challenge: /work (Builder ↔ Challenger)"]
    B --> C["🧪 Verification: /test & /test-unit"]
    C -- Bugs detected --> D["🐛 Diagnostics & Fix: /debug"]
    D --> B
    C -- Clean pass --> E["🔍 Quality & Security: /review, /optimize, /security"]
    E --> F["🌆 End Session: /save"]
    F --> G["🚀 CI/CD & Deploy: /ci, /build"]
```

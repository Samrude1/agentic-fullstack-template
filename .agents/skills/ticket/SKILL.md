---
name: ticket
description: >-
  Turns a researched feature or requirement into a structured GitHub Issue (or local ticket fallback)
  with clear acceptance criteria, scope, and implementation steps. Use whenever the user wants to
  create a ticket, plan a feature, or runs /ticket.
---

# App Ticket Planning Skill (`/ticket`)

This skill converts a feature idea or `/research` brief into a crisp, testable ticket ready for `/work`.

---

## Workflow

### Step 1: Gather Context
- Use the preceding `/research` brief if available in the conversation, or read `.agents/blueprint/PRD.md` and relevant files to confirm scope.
- Keep scope **small and shippable** (one cohesive feature or fix per ticket). If the request is large, propose splitting it into 2–4 ordered tickets.

### Step 2: Draft Ticket Content
- Prefix the title based on type: `feat: ...` for features or `fix: ...` for bugs.
- Structure every ticket with:
  - **Title**: Concise imperative summary (e.g., `feat: add password reset flow` or `fix: prevent double form submit`).
  - **Context**: 1–2 sentences on why this is needed (or root cause for bugs).
  - **Acceptance Criteria**: Concrete, verifiable checkboxes (`- [ ] ...`).
  - **Technical Scope**: Affected files/endpoints/components and any DB or env changes.
  - **Out of Scope**: Explicit guardrails to prevent scope creep.

### Step 3: Create the Ticket Immediately (No Confirmation Prompt)
**Execute immediately** when `/ticket` is invoked — do NOT ask the user for confirmation before creating the ticket.
1. Check if GitHub CLI is available and authenticated (`gh auth status`).
2. **If `gh` is ready**:
   - Create the issue right away using `gh issue create --title "..." --body "..."` (add `--label bug` or `--label enhancement` only if that label exists in `gh label list`).
   - Return the created issue number and URL.
3. **If `gh` is unavailable or this is a local-only project**:
   - Append the ticket to `.agents/blueprint/TICKETS.md` with a sequential ID (e.g., `T-001`, status `TODO`) so `/work` can still consume it seamlessly.

### Step 4: Handoff
Report the created ticket number and URL, and tell the user:
> Run `/work #<issue-number>` (or simply `/work`) to build, challenge, and open a PR for this ticket.

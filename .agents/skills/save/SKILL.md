---
name: save
description: >-
  Saves persistent project memory and cross-session handoff state before ending a session:
  updates SESSION_STATE.md, DEV_LOG.md, and PROJECT_STATUS.md. Use whenever the user runs
  /save or /checkpoint.
---

# App Session Save & Handoff Skill (`/save`)

This skill checkpoints your current progress so the next fresh session (`/recall`) can resume immediately without losing context.

---

## Workflow

### Step 1: Session Analysis
Analyze changes made during the session:
- What features were built, refactored, or fixed?
- What files were modified?
- Is the codebase in a working, stable state?

### Step 2: Update `.agents/blueprint/SESSION_STATE.md`
Write a concise, structured handoff snapshot:
1. Timestamp.
2. Key achievements completed in this session.
3. Code stability (test status, what was verified).
4. **Immediate Next Task** for the incoming agent and files to be touched.
5. **Key Files to Read (2–4 max)** for the fresh session.

### Step 3: Append Entry to `.agents/blueprint/DEV_LOG.md`
Append a chronological diary entry summarizing architectural decisions and milestones. (If `DEV_LOG.md` is missing, recreate it with the current date and summary.)

### Step 4: Update `.agents/blueprint/PROJECT_STATUS.md`
Update feature matrix statuses and estimated completion percentage.

### Step 5: Developer Sign-off
Deliver a clean sign-off message:
> ✅ **Session safely saved!**
> - **Next in queue**: [Brief description of the next task]
> - You can now safely close this chat to conserve tokens. When you open a fresh session, type `/recall` to pick up right here!

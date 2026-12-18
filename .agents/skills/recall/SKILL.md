---
name: recall
description: >-
  Loads persistent project memory at the start of a fresh session: reads SESSION_STATE.md,
  PROJECT_STATUS.md, and only the 2-4 key files listed for handoff. Use whenever the user
  runs /recall or /start-session to pick up where the last session left off.
---

# App Session Recall Skill (`/recall`)

This skill restores minimal, high-signal project context at the start of a fresh session without wasting tokens reading the whole repository.

*(Note: `/resume` and `/memory` are reserved by some CLI tools — always use `/recall` to load project blueprint memory.)*

---

## Workflow

### Step 1: Targeted Memory Loading
1. Read immediately:
   - `.agents/blueprint/SESSION_STATE.md`
   - `.agents/blueprint/PROJECT_STATUS.md`
2. Read **only the 2–4 key files** listed in `SESSION_STATE.md` under *Key Files to Read*.
   *(Do not read the entire codebase upfront; keep the fresh context clean and fast!)*

### Step 2: Kick-off Debrief
Deliver a crisp 3–4 sentence status briefing:

```markdown
👋 **Welcome back! Project memory and status loaded.**

- **Previous Achievements**: [What was completed last session]
- **Current Health**: [App state, stability, test results]
- **Recommended Kick-off**: 👉 [Specific task from SESSION_STATE.md]

Ready to proceed with this task, or would you like to focus on something else today?
```

---

## Error Handling & Fallbacks
1. **Missing `SESSION_STATE.md`**: Fallback to reading `.agents/blueprint/PROJECT_STATUS.md` and `git log -n 5` to reconstruct the current baseline.
2. **Uncommitted changes**: If `git status` shows leftover changes from another session, report them before modifying files.

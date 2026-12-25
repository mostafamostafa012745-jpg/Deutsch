# Deutsch — Start Here

This is the mandatory session recovery procedure for every AI agent and contributor.

## Start of every session

### 1. Verify the workspace
- Confirm this is the Deutsch repository.
- Inspect the current branch, Git status, and recent commits.
- Preserve all uncommitted changes and existing work.
- Never run destructive reset/clean operations to make the workspace appear tidy.

### 2. Read the durable project context
Read these files in order:
1. AGENTS.md
2. PROJECT_VISION.md
3. PROJECT_STATE.md
4. TASKS.md
5. docs/ARCHITECTURE.md
6. docs/ROADMAP.md
7. docs/agents/OWNERSHIP.md when work is delegated
8. Relevant records in docs/adr/

### 3. Verify facts against reality
Compare documentation with actual source files, dependencies, Git history, migrations, tests, and current CI results. A task is not complete merely because a note says it is complete. If documentation and implementation disagree, report the discrepancy and reconcile it carefully.

### 4. Resume the correct work
- Identify the one primary active task in TASKS.md.
- Confirm its scope, owner, dependencies, authorized files, acceptance criteria, tests, and out-of-scope items.
- Inspect the relevant code before editing.
- Continue from the exact next action in PROJECT_STATE.md.
- Do not restart completed work or switch to unrelated work simply because this is a new conversation.
- If the task is clearly READY and safe, proceed without asking the owner to repeat known details.

### 5. Startup report
Before significant work, briefly report:
- Repository and branch.
- Working-tree status.
- Current phase.
- Active task ID and status.
- Last verified commit and test status.
- Exact next action.
- Any relevant discrepancy or blocker.

## End of every session

1. Review the complete diff.
2. Run the task's required tests; inspect actual output.
3. Update TASKS.md with truthful status.
4. Update PROJECT_STATE.md with verified facts, blockers, and exact next action.
5. Update CHANGELOG.md for meaningful changes.
6. Update affected architecture or product documentation.
7. Report files changed, tests run, results, unresolved issues, and next task.

## Explicit owner approval is required before
- A material architecture or product-scope change.
- Adding a paid service or recurring cost.
- Changing the minimum learner age or safeguards.
- Launching social, messaging, or real-time features.
- Destructive data migrations, deletion, force-push, or history rewriting.
- Removing a major capability from the product vision.

## Recovery rule
When conversation context is missing, do not invent a new project plan. Repeat this procedure and continue from the verified repository state.

# Deutsch — Canonical Agent Instructions

These rules apply to every AI agent and contributor. They are mandatory; detailed procedures are in `START_HERE.md`.

## Mission lock
Build Deutsch as a reliable, international German-learning platform. Preserve the complete product vision in `PROJECT_VISION.md`. Features may be phased, but do not silently replace the product with a different direction.

## Source of truth
The repository is the durable project memory. Before implementation, read `START_HERE.md`, `PROJECT_VISION.md`, `PROJECT_STATE.md`, `TASKS.md`, `docs/ARCHITECTURE.md`, and `docs/ROADMAP.md`. Verify claims against actual files, Git history, implementation, and executed tests. Never invent progress.

## Mandatory session startup
1. Confirm the opened directory is the Deutsch repository.
2. Inspect branch, Git status, and recent commits; preserve all uncommitted work.
3. Read the project files listed above and relevant ADRs.
4. Identify the single primary active task in `TASKS.md`.
5. Inspect relevant code, dependencies, tests, and the last verified state.
6. Report material discrepancies, then continue the task if safe and clear.

Do not restart or redesign because a new session began. Do not ask the owner to repeat facts already recorded here.

## Scope lock
Work only within the active task's objective, authorized files, and acceptance criteria. Record newly discovered work in `TASKS.md`; do not abandon the current task for unrelated work. Preserve existing valid work.

## Architecture lock
Decisions marked `APPROVED` in `docs/ARCHITECTURE.md` and accepted ADRs are binding. `PROVISIONAL`, `NEEDS TESTING`, `OWNER DECISION`, and `DEFERRED` are not approvals. Before a material architecture change, prepare a documented proposal, obtain explicit owner approval, and record the accepted decision in `docs/adr/`. Never silently promote a proposal to an approved decision.

## Task discipline
Each implementation task must define an ID, objective, scope, owner, dependencies, acceptance criteria, required tests, authorized files, and out-of-scope work. Allowed statuses: `BACKLOG`, `READY`, `IN_PROGRESS`, `BLOCKED`, `REVIEW`, `TESTING`, `DONE`. Keep one primary active task. `DONE` requires implementation, acceptance criteria, required tests, and documentation to be verified.

## Engineering, privacy, and spending guardrails
- Current available budget is effectively zero. Do not incur paid APIs, hosting, storage, subscriptions, licenses, or recurring costs without explicit owner approval.
- Prefer mature, reputable packages where appropriate, but assess maintenance, compatibility, security, and licensing before adding them.
- Never commit secrets, credentials, private learner data, or real recordings. Keep provider secrets server-side.
- Design access controls, retention, deletion, and export for personal data and audio.
- Record source, license, and attribution for linguistic and educational content. Do not import copyrighted materials without a lawful basis.
- The minimum learner age is unresolved. Do not assume an 18+ audience or enable minor-facing social features without a policy.
- Public community, messaging, and real-time features are later-phase work requiring age-safety, moderation, reporting, blocking, privacy, and anti-abuse design.
- Do not run destructive migrations, force-push, delete branches, overwrite user work, or rewrite Git history without explicit approval.

## Multi-agent coordination
Follow `docs/agents/OWNERSHIP.md`. Define file ownership and acceptance criteria before delegation. One agent edits a file at a time. Shared contracts, database schemas, architecture docs, and project-state files require primary-agent coordination. Review every contribution and run relevant tests before integration.

## Verification and honest reporting
Never claim a test, build, deployment, migration, feature, or review succeeded unless it was actually executed and its result inspected. Inspect the final diff and report failures and limitations.

## Required handoff
At the end of each meaningful session, update `TASKS.md`, `PROJECT_STATE.md`, `CHANGELOG.md`, and affected documentation. Report changed files, tests actually run, outcomes, unresolved issues, and the next task.

## Conflict rule
If documents disagree, inspect code and Git history; do not select whichever instruction is convenient. Resolve material product, cost, legal/privacy, security, or irreversible-change conflicts with explicit owner input.

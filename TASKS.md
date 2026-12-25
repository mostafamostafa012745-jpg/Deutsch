# Deutsch — Task Register

Statuses: `BACKLOG`, `READY`, `IN_PROGRESS`, `BLOCKED`, `REVIEW`, `TESTING`, `DONE`.

## CTRL-001 — Establish persistent project-control system
- Status: **DONE**
- Objective: establish canonical instructions, product memory, state tracking, roadmap, architecture status, and agent ownership.
- Scope: documentation and Antigravity workspace rule only.
- Acceptance evidence:
  - Canonical AGENTS.md and session recovery procedure are committed.
  - Product vision, project state, task register, and changelog are committed.
  - Architecture register, roadmap, governance ADR, and multi-agent ownership rules are committed.
  - Antigravity workspace rule is committed at .agents/rules/project-continuity.md with valid `trigger: always_on` frontmatter.
  - All root and nested bootstrap files were read back from GitHub main successfully.
  - GitHub main branch exists and the resulting commit chain was checked.
- Out of scope and not performed: application code, final technology selection, paid infrastructure, deployment.
- Verification note: documentation/bootstrap only. No application build or test was applicable.

## ARCH-001 — Reconcile architecture assessments and submit decision proposal
- Status: **READY**
- Objective: reconcile the architecture assessments supplied by the owner into one evidence-based recommendation.
- Scope: docs/ARCHITECTURE.md and proposed ADRs; no application code.
- Required analysis: consensus vs disagreement; verify support/compatibility of candidate packages; compare Fastify, Hono, and NestJS; web/admin/CMS choices; auth/session options; Drizzle and alternatives; pg-boss and alternatives; mobile offline synchronization; dictionary provenance/licensing; AI budget controls; privacy/security; observability; backups; deletion/export; and zero-budget development constraints.
- Acceptance: each choice has a clear status; trade-offs, costs, migration impact, and owner decisions are explicit; no candidate silently becomes approved.
- Out of scope: dependency installation, service scaffolding, paid subscriptions, production deployment.

## PROD-001 — Define minimum learner age and safety policy
- Status: **BLOCKED**
- Blocker: explicit owner decision is required.
- Objective: record the approved minimum age and corresponding safeguards.
- Out of scope: assuming 18+ or enabling minor-facing social/real-time features.

## FOUND-001 — Implement approved technical foundation
- Status: **BACKLOG**
- Dependencies: ARCH-001 and required owner decisions.
- Acceptance criteria: define after architecture approval.

## LEARN-001 — Deliver first end-to-end A1 learning loop
- Status: **BACKLOG**
- Dependencies: FOUND-001.
- Acceptance criteria: define before implementation.

## Task governance
Every implementation task must define ID, objective, scope, owner, dependencies, authorized files, acceptance criteria, required tests, and out-of-scope work. Keep one primary implementation task active. Never mark work DONE without evidence. Record discoveries as tasks instead of silently changing scope.

# Deutsch — Task Register

Statuses: `BACKLOG`, `READY`, `IN_PROGRESS`, `BLOCKED`, `REVIEW`, `TESTING`, `DONE`.

## CTRL-001 — Establish persistent project-control system
- Status: **DONE**
- Objective: establish canonical instructions, product memory, state tracking, roadmap, architecture status, and agent ownership.
- Acceptance evidence:
  - Canonical AGENTS.md and session recovery procedure are committed.
  - Product vision, project state, task register, and changelog are committed.
  - Architecture register, roadmap, governance ADR, and multi-agent ownership rules are committed.
  - Antigravity workspace rule is committed at .agents/rules/project-continuity.md with valid `trigger: always_on` frontmatter.
  - All root and nested bootstrap files were read back from GitHub main.
  - Main branch and bootstrap commit chain were verified.
- Out of scope and not performed: application code, final technology selection, paid infrastructure, deployment.

## ARCH-001 — Reconcile architecture assessments and submit decision proposal
- Status: **REVIEW**
- Objective: reconcile the architecture candidates preserved in the owner's project context and submit one evidence-based proposal.
- Deliverables:
  - docs/architecture/ARCH-001-proposal.md
  - docs/adr/0002-proposed-technology-baseline.md (proposed, not accepted)
  - Updated docs/ARCHITECTURE.md
- Completed analysis:
  - Reconciled consensus and areas of disagreement.
  - Compared NestJS NodeAdapter, Fastify, and Hono.
  - Evaluated REST/OpenAPI/Zod, Drizzle vs alternatives, PostgreSQL 18 vs 19, Better Auth, Payload CMS, Expo offline storage, FSRS, pg-boss, search/cache, storage, and zero-budget deployment implications.
  - Recorded official documentation/release sources checked 2026-12-26.
  - Defined required local proof-of-concept tests and explicit owner decisions.
- Acceptance state: proposal is prepared and recorded; awaiting owner review. It is not approved architecture.
- Out of scope and not performed: dependency installation, application scaffolding, database creation, paid services, production deployment.

## POC-API-01 — Compare NestJS NodeAdapter and Fastify 5
- Status: **BLOCKED** pending owner approval to begin local POCs and approval of the foundation candidate.
- Acceptance: representative API routes, middleware, upload/streaming, graceful shutdown, latency, throughput, memory, and DB-pool measurements documented.

## POC-DB-01 — Validate PostgreSQL 18 and Drizzle stable
- Status: **BLOCKED** pending owner approval.
- Acceptance: real migrations, relational constraints, indexes, transaction/outbox, concurrent writes, and backup/restore tests pass.

## POC-AUTH-01 — Validate Better Auth with Expo SDK 58
- Status: **BLOCKED** pending owner approval.
- Acceptance: native sign-in, secure session restore, deep links, session revocation, web CSRF/cookie behavior, and deletion flow verified on actual clients.

## POC-MOBILE-01 — Validate Expo SQLite and FSRS scheduling
- Status: **BLOCKED** pending owner approval.
- Acceptance: offline review, restart recovery, duplicate sync, two-device conflicts, Hermes runtime, and time-zone behavior verified.

## POC-CMS-01 — Validate optional Payload editorial studio
- Status: **BLOCKED** pending owner decision whether to adopt an editorial CMS.
- Acceptance: content versioning/workflow, role boundaries, identity integration, and database isolation verified.

## POC-API-CONTRACT-01 — Validate REST/OpenAPI/Zod contract generation
- Status: **BLOCKED** pending owner approval.
- Acceptance: Zod validation, OpenAPI 3.1 generation, typed client generation, standard error format, and mobile backward compatibility verified.

## POC-JOBS-01 — Validate pg-boss reliability
- Status: **BLOCKED** pending owner approval.
- Acceptance: retry, duplicate handling, graceful shutdown, scheduling, worker concurrency, and queue recovery verified.

## PROD-001 — Define minimum learner age and safety policy
- Status: **BLOCKED**
- Blocker: explicit owner decision is required.
- Objective: record the approved minimum age and safeguards.
- Out of scope: assuming 18+ or enabling minor-facing social/real-time features.

## FOUND-001 — Implement approved technical foundation
- Status: **BACKLOG**
- Dependencies: ARCH-001 approval and POC results.
- Acceptance criteria: define after baseline decisions are approved.

## LEARN-001 — Deliver first end-to-end A1 learning loop
- Status: **BACKLOG**
- Dependencies: FOUND-001.
- Acceptance criteria: define before implementation.

## Task governance
Every implementation task must define ID, objective, scope, owner, dependencies, authorized files, acceptance criteria, required tests, and out-of-scope work. Keep one primary implementation task active. Never mark work DONE without evidence. Record discoveries as tasks instead of silently changing scope.

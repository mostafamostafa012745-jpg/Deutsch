# Deutsch — Task Register

Statuses: `BACKLOG`, `READY`, `IN_PROGRESS`, `BLOCKED`, `REVIEW`, `TESTING`, `DONE`.

## CTRL-001 — Establish persistent project-control system
- Status: **DONE**
- Acceptance evidence:
  - Canonical AGENTS.md and session recovery procedure committed.
  - Product vision, project state, task register, changelog, architecture register, roadmap, governance ADR, and multi-agent rules committed.
  - Antigravity always-on workspace rule committed with valid `trigger: always_on` frontmatter.
  - All bootstrap files read back from GitHub main.
- Out of scope: application code, final technology selection, paid infrastructure, deployment.

## ARCH-001 — Reconcile architecture assessments and submit decision proposal
- Status: **IN_PROGRESS**
- Objective: reconcile the architecture candidates preserved in the owner's project context and prepare an evidence-based recommendation.
- Deliverables:
  - docs/architecture/ARCH-001-proposal.md
  - docs/adr/0002-proposed-technology-baseline.md (proposed, not accepted)
  - Updated docs/ARCHITECTURE.md
  - experiments/architecture-poc/api/ — isolated API and DB proof-of-concept harness
  - docs/domain/linguistics-domain-model.md — technology-neutral normalized dictionary model proposal
  - .github/workflows/architecture-poc.yml — runner smoke test, API POC, and PostgreSQL 18/19 matrix
- Completed:
  - Compared NestJS NodeAdapter, Fastify, Hono, REST/OpenAPI/Zod, Drizzle, PostgreSQL 18/19, Better Auth, Payload, Expo offline, FSRS, pg-boss, search/cache, storage, AI/speech, and cost implications.
  - Added representative API contract tests, informational HTTP benchmark, SQL/Drizzle idempotency/outbox/rollback test.
  - Added GitHub Actions matrix for PostgreSQL 18 and 19, gated behind runner smoke test.
  - Updated POC runtime to Node.js 26.15.1 or later after identifying the critical JSON.parse fix.
  - Added official version references and explicit limits to the proposal.
  - Added a domain model proposal for lexemes, senses, forms, glosses, examples, grammar, pronunciation, licensing, and editorial provenance.
- Verification:
  - Static JavaScript syntax checks previously passed using the available local Node.js 22.16.0 host runtime. This is syntax-only, not dependency/runtime verification.
  - GitHub Actions runner smoke currently fails before runner allocation: runner_id=0, empty runner name, no steps/logs. API and DB dependent jobs were skipped.
  - No Nest/Fastify runtime tests, HTTP benchmark, PostgreSQL/Drizzle tests, or package installation have run.
- Acceptance state: proposal and test harness are prepared; technology decision and POC results are not complete. Do not mark DONE until real tests pass and open decisions are resolved.
- Out of scope: production application scaffolding, paid services, production deployment.

## CI-001 — Restore GitHub-hosted Actions runner availability
- Status: **BLOCKED**
- Objective: make the hosted Ubuntu runner smoke test allocate a runner and execute its first shell step.
- Observed evidence:
  - Multiple workflow runs fail within seconds before the first step.
  - Job metadata reports runner_id=0 and empty runner_name.
  - Steps array and logs are empty; API/database jobs are skipped by dependency.
  - The connector cannot retrieve the single failure annotation, so the exact GitHub-side reason is not known.
- Required next diagnostic: inspect repository Settings → Actions → General to confirm GitHub Actions are enabled and hosted runner usage is permitted for this repository/account; check any organization/account policy or billing/usage restrictions. Then rerun the workflow.
- Acceptance: runner-smoke job completes on ubuntu-24.04 and dependent API/DB jobs start.
- No code change can conclusively resolve this infrastructure/configuration block without the missing GitHub runner error detail.

## POC-API-01 — Compare NestJS NodeAdapter and Fastify 5
- Status: **BLOCKED** by CI-001.
- Scope: same health, dictionary, and review-event routes; correctness tests; upload/streaming/middleware compatibility and benchmark.
- Acceptance: API contract tests pass for both adapters; benchmark results and environment are captured; no framework is chosen on synthetic hello-world results alone.

## POC-DB-01 — Validate PostgreSQL 18 and 19 with Drizzle
- Status: **BLOCKED** by CI-001.
- Scope: real migration, 24 concurrent duplicate idempotency writes, transactional outbox, rollback verification.
- Acceptance: test passes on PostgreSQL 18 and 19; exact server/driver versions recorded. Backup/restore drill remains a later production-readiness test.

## POC-API-CONTRACT-01 — Validate REST/OpenAPI/Zod client generation
- Status: **BACKLOG**
- Dependencies: POC-API-01.
- Acceptance: Zod validation, OpenAPI 3.1 generation, typed client generation, standardized errors, and backward-compatibility test pass.

## POC-AUTH-01 — Validate Better Auth with Expo SDK 58
- Status: **BACKLOG**
- Dependencies: POC-DB-01 and POC-MOBILE-01.
- Acceptance: native sign-in, secure session restore, deep links, revocation, web CSRF/cookie behavior, and deletion flow verified on actual clients.

## POC-MOBILE-01 — Validate Expo SQLite and FSRS scheduling
- Status: **BACKLOG**
- Dependencies: POC-DB-01.
- Acceptance: offline review, restart recovery, duplicate sync, two-device conflicts, Hermes runtime, and time-zone behavior verified.

## POC-CMS-01 — Validate optional Payload editorial studio
- Status: **BACKLOG**
- Dependency: owner decision whether to adopt an editorial CMS.
- Acceptance: content versioning/workflow, role boundaries, identity integration, and database isolation verified.

## POC-JOBS-01 — Validate pg-boss reliability
- Status: **BACKLOG**
- Dependencies: POC-DB-01.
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

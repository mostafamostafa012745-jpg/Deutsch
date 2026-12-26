# Deutsch — Task Register

Statuses: BACKLOG, READY, IN_PROGRESS, BLOCKED, REVIEW, TESTING, DONE.

## CTRL-001 — Establish persistent project-control system
- Status: DONE
- Canonical instructions, session recovery, product vision, project state, task register, changelog, architecture register, roadmap, ADR, multi-agent rules, and Antigravity continuity rule are committed and verified.

## ARCH-001 — Reconcile architecture assessments and submit decision proposal
- Status: REVIEW
- Deliverables: docs/architecture/ARCH-001-proposal.md, docs/adr/0002-proposed-technology-baseline.md (proposed, not accepted), and docs/domain/linguistics-domain-model.md.
- Status note: the proposal remains subject to owner review. The first backend slice uses the preferred reversible candidate; it does not approve the full future architecture, CMS, clients, hosting, or vendors.

## CI-001 — Restore GitHub-hosted Actions runner availability
- Status: BLOCKED
- Evidence: earlier runner smoke jobs failed before runner assignment (runner_id=0, no name, no steps/logs).
- Next diagnostic: repository Settings → Actions → General and account/org hosted-runner policy.

## FOUND-001 — Implement initial backend vertical slice
- Status: IN_PROGRESS
- Objective: establish the first application foundation with health routes, database integration, and a working dictionary lookup.
- Implemented in repository:
  - Root pnpm workspace and patched Node.js runtime policy.
  - apps/api — NestJS NodeAdapter API, environment validation, Zod validation pipe, health and dictionary modules.
  - packages/contracts — shared Zod request/response contracts.
  - packages/database — Drizzle schema, PostgreSQL SQL migration, checksum-aware migration runner, and draft-only development seed.
  - docker-compose.yml — local PostgreSQL 18.7.
  - .github/workflows/ci.yml — build, typecheck, migration, seed, and API integration pipeline.
  - docs/implementation/MILESTONE-001-backend-foundation.md.
- Acceptance criteria still open:
  - Generate and commit pnpm-lock.yaml.
  - Install and build with Node 26.15.1 and pnpm 12.31.0.
  - Typecheck all workspace packages.
  - Apply migration to a clean PostgreSQL 18.7 database.
  - Verify migration repeat-run and checksum drift handling.
  - Run seed twice and prove idempotency.
  - Pass API integration tests.
  - Verify draft content is never exposed in production.
  - Capture one green CI run.
- Out of scope: authentication, billing, public content publishing, AI/speech, social, realtime, production hosting, paid providers.

## CI-002 — Establish reproducible dependency lockfile
- Status: READY
- Objective: install workspace packages with pnpm 12.31.0 and commit pnpm-lock.yaml.
- Dependencies: Node 26.15.1 environment with package registry access.
- Acceptance: clean pnpm install --frozen-lockfile succeeds.

## DATA-001 — Curate and review first A1 dictionary batch
- Status: READY
- Objective: replace local demo-only examples with linguistically reviewed A1 entries whose source/license and attribution are accepted.
- Acceptance: lemma/sense/form/gloss/example records have traceable sources, grammar review, CEFR rationale, and publication approval.

## POC-AUTH-01 — Validate authentication for web and mobile
- Status: BACKLOG
- Dependencies: API/database foundation and exact client SDK selection.

## POC-MOBILE-01 — Validate Expo SQLite and offline review sync
- Status: BACKLOG
- Dependencies: domain contracts and API foundation.

## POC-CMS-01 — Validate optional Payload editorial studio
- Status: BACKLOG
- Owner decision required before adopting a CMS.

## PROD-001 — Define minimum learner age and safety policy
- Status: BLOCKED
- Explicit owner decision required before enabling minor-facing social or realtime functionality.

## LEARN-001 — Deliver first end-to-end A1 learning loop
- Status: BACKLOG
- Dependencies: FOUND-001 and DATA-001.

## Task governance
Every implementation task must define ID, objective, scope, owner, dependencies, authorized files, acceptance criteria, required tests, and out-of-scope work. Keep one primary implementation task active. Never mark work DONE without evidence.

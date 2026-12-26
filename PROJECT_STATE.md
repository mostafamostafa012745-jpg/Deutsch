# Deutsch — Current Project State

Last updated: 2026-12-26

## Repository
- Repository: mostafamostafa012745-jpg/Deutsch
- Default branch: main
- Current phase: Phase 0 — Foundation validation, with the first application slice implemented in the repository.

## Durable project memory
- AGENTS.md — canonical contributor/AI instructions.
- START_HERE.md — mandatory session recovery.
- PROJECT_VISION.md — product scope and requirements.
- TASKS.md — authoritative task register.
- CHANGELOG.md — verified changes.
- docs/ARCHITECTURE.md — architecture register and approval status.
- docs/architecture/ARCH-001-proposal.md — architecture reconciliation.
- docs/domain/linguistics-domain-model.md — normalized dictionary model.
- docs/implementation/MILESTONE-001-backend-foundation.md — first backend milestone.
- docs/adr/0001-project-control-and-initial-status.md — governance ADR.
- docs/adr/0002-proposed-technology-baseline.md — proposed technology ADR, not accepted.
- apps/api — NestJS application.
- packages/contracts — shared Zod contracts.
- packages/database — Drizzle schema, SQL migrations, migration runner, and demo seed.
- .github/workflows/ci.yml — application CI.
- .github/workflows/architecture-poc.yml — architecture POC workflow.

## Implemented application slice
- NestJS API using NodeAdapter.
- Node.js runtime minimum: 26.15.1.
- pnpm workspace baseline: 12.31.0.
- API prefix: /api/v1.
- Health liveness and database readiness routes.
- Development Swagger UI at /docs.
- Dictionary endpoint by lemma or known inflected form.
- PostgreSQL schema for lexemes, senses, glosses, forms, examples, translations, and source provenance.
- Local PostgreSQL 18.7 Docker Compose service.
- Checksum-aware SQL migration runner.
- Five original A1 demo entries, intentionally marked draft and visible only outside production.
- Integration test definitions for health, validation, readiness, lemma lookup, and inflected-form lookup.
- CI workflow for build, typecheck, migration, seed, and API integration tests.

## Important implementation/security notes
- TypeScript 6.0.3 is pinned for the initial Nest legacy decorator/metadata build path. Revisit TypeScript 7 only after validating Nest/compiler integration.
- No production authentication, authorization, billing, AI, speech, social, or real-time features are implemented yet.
- No paid provider or production host is selected.
- Demo dictionary source uses license code REVIEW_REQUIRED and commercialUseAllowed=false. Do not publish demo entries or use them in a commercial dataset without rights/editorial approval.
- PostgreSQL credentials in docker-compose.yml are local development only.
- pnpm-lock.yaml has not yet been generated/committed. Exact direct package versions are pinned, but transitive dependency reproducibility is still pending CI-002.
- GitHub-hosted Actions runners previously failed before allocation. The new application CI workflow must produce an executed green run before runtime verification can be claimed.

## Current task status
- CTRL-001: DONE.
- ARCH-001: REVIEW — proposed architecture remains subject to owner review.
- CI-001: BLOCKED — hosted runner allocation issue.
- FOUND-001: IN_PROGRESS — first app slice committed; runtime verification and lockfile remain.
- CI-002: READY — generate and commit lockfile.
- DATA-001: READY — curate/approve first real A1 dataset.
- POC-AUTH-01, POC-MOBILE-01, POC-CMS-01: BACKLOG.
- PROD-001: BLOCKED — minimum age decision.
- LEARN-001: BACKLOG — full learner loop follows backend and data acceptance.

## Exact next action
Run the application foundation with Node 26.15.1 and pnpm 12.31.0 in a package-registry-enabled workspace. Generate pnpm-lock.yaml, install with a clean frozen-lockfile check, build/typecheck, start PostgreSQL 18.7, apply migrations, seed draft demo content, and run API integration tests. Fix all errors and record actual results before expanding into authentication, mobile, or public learning flows.

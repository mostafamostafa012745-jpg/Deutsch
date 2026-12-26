# Changelog

All entries describe verified repository changes, not future plans.

## 2026-12-25 — Initial project-control bootstrap
- Added canonical AI and contributor instructions.
- Added mandatory session recovery and handoff procedure.
- Recorded the long-term product vision and key unresolved policy decisions.
- Added task tracking, phased roadmap, architecture status register, and ADR process.
- Added multi-agent ownership and integration rules.
- Added Antigravity workspace continuity rule.
- No application code, dependencies, infrastructure, or paid services were added.


## 2026-12-26 — ARCH-001 architecture review
- Added the detailed architecture reconciliation and technology recommendation.
- Added ADR-0002 as a proposed, unaccepted technology baseline.
- Updated the architecture register with the current recommended candidates and approval status.
- Compared backend framework, API contract, database/ORM, auth/CMS, mobile offline, queue, search, cache, storage, AI/speech, cost, and operational choices against official documentation and release information.
- Added explicit proof-of-concept tasks and owner approval gates.
- No dependencies were installed; no application code, database, paid services, or deployment were added.


## 2026-12-26 — Architecture POC harness and runner diagnostics
- Added isolated NestJS NodeAdapter vs Fastify API candidates and common Zod contract tests.
- Added an informational HTTP benchmark.
- Added PostgreSQL review-event and outbox migration plus Drizzle idempotency, atomic outbox, and rollback proof.
- Added GitHub Actions runner smoke test and PostgreSQL 18/19 matrix.
- Corrected POC Node requirement to 26.15.1 or newer after identifying the critical JSON.parse security fix; removed the earlier unsafe 26.13.1 pin.
- Aligned Drizzle smallint/default declarations with the SQL migration.
- GitHub Actions hosted runner currently fails before allocation (runner_id=0, no steps/logs); API and DB jobs are skipped. No dependency installation, runtime API benchmark, or database test has executed.


## 2026-12-26 — German dictionary domain model proposal
- Added a technology-neutral model that separates lexemes, senses, inflected forms, grammatical features, glosses, examples, valency frames, pronunciation, and lexical relations.
- Defined source/license/provenance tracking and editorial revision safeguards so imports cannot silently overwrite human corrections.
- Documented German homograph, morphology, case-government, search-normalization, and publication-version constraints.
- Linked the proposal from the architecture register and ARCH-001 report.
- No production schema, migration, or database dependency was created.


## 2026-12-26 — First application backend foundation
- Added a pnpm workspace with API, contracts, and database packages.
- Added NestJS API using the NodeAdapter, health endpoints, environment validation, Zod request validation, and development Swagger documentation.
- Added PostgreSQL/Drizzle schema and initial SQL migration for lexemes, senses, glosses, inflected forms, examples, and source provenance.
- Added a checksum-aware migration runner and idempotent development-only A1 demo seed.
- Added dictionary lookup by lemma or inflected form, including multiple lexical matches.
- Added local PostgreSQL 18.7 Docker Compose service.
- Added application CI workflow for build, typecheck, migration, seed, and API integration tests.
- Runtime verification, dependency lockfile generation, and a green CI run remain pending. No production authentication, AI, speech, community, paid service, or production deployment was added.

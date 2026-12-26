# Milestone 001 — Initial Backend Foundation

- Started: 2026-12-26
- Status: IMPLEMENTED IN REPOSITORY — runtime verification pending.
- Scope: first reversible working slice, not the complete platform.

## What this milestone establishes

1. A pnpm monorepo with a dedicated API app and shared contracts/database packages.
2. A NestJS backend using the NodeAdapter.
3. Health liveness and database-readiness endpoints.
4. REST API versioning and development-only OpenAPI documentation.
5. Zod contracts for German dictionary lookup and response payloads.
6. PostgreSQL schema for lexemes, senses, locale-specific glosses, inflected forms, examples, translations, and source/license provenance.
7. A checksum-aware SQL migration runner that refuses to silently accept modified applied migrations.
8. A repeatable development-only sample seed with draft A1 entries for gehen, lernen, Buch, Haus, and Frau.
9. Lookup by lemma and known inflected forms, including multiple lexical matches.
10. CI workflow for build, typecheck, migrations, seed, and API integration tests.

## Local behavior

- Demo content is draft and visible only when NODE_ENV is not production.
- Production dictionary lookup reads published content only.
- The demo source rights state remains REVIEW_REQUIRED and commercialUseAllowed=false.
- No AI, speech, billing, community, real-time, or paid external provider is enabled.
- PostgreSQL credentials in docker-compose.yml are local-only development credentials.

## Verification still required

- Install exact workspace dependencies and generate/commit pnpm-lock.yaml.
- Run build and typecheck under Node.js 26.15.1.
- Apply migration to a clean PostgreSQL 18.7 database.
- Verify repeat migration does not reapply SQL and detects checksum drift.
- Seed demo data twice and prove idempotency.
- Run API integration tests for health, validation, lemma lookup, and inflected-form lookup.
- Test production draft filtering.
- Run security/dependency/license checks.
- Perform a backup/restore drill before production readiness.

A green CI run is required before calling this milestone runtime-verified.

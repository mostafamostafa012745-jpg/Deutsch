# Deutsch — Architecture Baseline and Decision Register

Last reviewed: 2026-12-26

## 1. Decision status model

- APPROVED — explicitly accepted by the project owner and recorded in an ADR.
- PROVISIONAL — preferred direction, not final.
- NEEDS TESTING — requires proof of concept, compatibility checks, or evidence.
- OWNER DECISION — requires an explicit project-owner decision.
- DEFERRED — intentionally postponed.

Technology mentioned in an assessment is not approved by implication. The current backend work uses a provisional, reversible foundation; it does not lock the full future platform.

## 2. Initial direction and current implementation

| Area | Current status | Direction / implementation |
|---|---|---|
| Application architecture | PROVISIONAL | Modular monolith initially |
| Repository organization | IN IMPLEMENTATION | pnpm monorepo with apps/api, packages/contracts, packages/database |
| Node runtime | PROVISIONAL | Node.js 26.15.1 or newer patched 26.x |
| Package manager | PROVISIONAL | pnpm 12.31.0 |
| Backend | IN IMPLEMENTATION / NEEDS TESTING | NestJS 12.7.6 + NodeAdapter |
| Alternative backend | NEEDS TESTING | Fastify 5.12.10 remains a comparison fallback |
| TypeScript | PROVISIONAL | TypeScript 6.0.3 for Nest legacy decorator metadata compatibility |
| API contract | IN IMPLEMENTATION | REST /api/v1 + Zod 4.6.7 + Swagger/OpenAPI |
| Database | IN IMPLEMENTATION / NEEDS TESTING | PostgreSQL 18.7 local development |
| Data access | IN IMPLEMENTATION / NEEDS TESTING | Drizzle ORM 0.45.4 |
| Dictionary model | IN IMPLEMENTATION | Normalized lexemes, senses, glosses, forms, examples, and provenance |
| Public web | NEEDS TESTING | Evaluate Next.js after API/data baseline |
| Mobile | NEEDS TESTING | Evaluate Expo SDK 58 / React Native 0.88 |
| Mobile offline | NEEDS TESTING | expo-sqlite, idempotent review sync |
| Authentication | NEEDS TESTING | Better Auth candidate; no auth implemented yet |
| Editorial CMS | OWNER DECISION / NEEDS TESTING | Payload optional; not installed |
| Background jobs | NEEDS TESTING | pg-boss candidate; not installed |
| Search | PROVISIONAL | PostgreSQL exact/form lookup first |
| Cache | DEFERRED | No external cache in the initial slice |
| AI/speech | DEFERRED | No provider selected or called |
| Hosting/deployment | OWNER DECISION | Local Docker only; no production provider selected |

## 3. Principles

1. Start with a modular, testable system; extract services only when evidence justifies it.
2. Keep domain logic independent of HTTP framework, database driver, and vendor SDK.
3. Treat PostgreSQL as the transactional source of truth.
4. Define explicit API contracts and mobile-client compatibility expectations.
5. Design offline review and sync before implementing learner progress.
6. Track provenance, license, attribution, and editorial overrides for all linguistic sources.
7. Version published lessons and assessments.
8. Route AI and speech through provider adapters, quotas, usage accounting, bounded retries, and quality evaluation.
9. Keep binary media outside relational rows.
10. Plan observability, backups, restore drills, deletion, and export before production.
11. Do not claim scale without load tests and operational evidence.
12. Do not incur paid service costs without explicit owner approval.

## 4. Logical modules

- identity and account security
- profiles, locale, consent, and preferences
- linguistics and dictionary
- curriculum and content publishing
- learning progress and spaced repetition
- assessment and exams
- AI tutor and evaluations
- speech and audio
- media and external resources
- billing and usage quotas
- administration and audit
- community and moderation (later phase)
- real-time coordination (later phase)

These are logical domains, not a microservices deployment plan.

## 5. Initial API implementation

The initial application slice is in:
- apps/api — NestJS NodeAdapter REST API.
- packages/contracts — shared Zod contracts.
- packages/database — Drizzle schema, PostgreSQL SQL migrations, migration runner, and development seed.

Implemented routes:
- GET /api/v1/health/live
- GET /api/v1/health/ready
- GET /api/v1/dictionary/:lemma?locale=ar
- GET /docs in non-production environments.

The dictionary supports normalized lemma lookup and exact inflected-form lookup. Multiple lexical identities can be returned for homographs. Demo records remain draft and are filtered from production.

## 6. Domain integrity and provenance

The production dictionary must distinguish lexeme from sense, lemma from inflected forms, definitions from locale-specific glosses, grammar patterns from translations, examples from translations, source records from editorial revisions, and draft content from published snapshots.

The current SQL baseline implements the first relational subset. It does not yet implement all advanced grammatical relations, valency, IPA/audio, lexical relations, editorial revision history, or publication snapshots. See docs/domain/linguistics-domain-model.md and docs/implementation/MILESTONE-001-backend-foundation.md.

## 7. Approval and implementation gates

1. The current stack is a reversible implementation baseline, not final production architecture.
2. Run and pass build, typecheck, migration, idempotent seed, and API integration tests.
3. Generate and commit pnpm-lock.yaml; require frozen installs after that.
4. Validate realistic API/database workload and security boundaries.
5. Record final technology choices in accepted ADRs only after evidence and owner approval.
6. No production host, paid service, AI/speech vendor, CMS, or real-time provider is approved.

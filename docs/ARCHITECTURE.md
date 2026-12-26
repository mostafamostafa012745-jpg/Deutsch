# Deutsch — Architecture Baseline and Decision Register

Last reviewed: 2026-12-25

## 1. Decision status model

- **APPROVED** — explicitly accepted by the project owner and recorded in an ADR.
- **PROVISIONAL** — preferred direction, not final.
- **NEEDS TESTING** — requires proof of concept, compatibility checks, or evidence.
- **OWNER DECISION** — requires an explicit project-owner decision.
- **DEFERRED** — intentionally postponed.

A technology mentioned in an assessment is not approved by implication. No specific framework, CMS, authentication provider, ORM, hosting provider, queue, or production topology is approved by this bootstrap document.

## 2. Initial direction

| Area | Status | Current candidate/direction |
|---|---|---|
| Application architecture | PROVISIONAL | Modular Monolith initially; avoid premature microservices |
| Repository organization | PROVISIONAL | Monorepo |
| Main application language | PROVISIONAL | TypeScript |
| Primary transactional store | PROVISIONAL | PostgreSQL |
| External service integrations | PROVISIONAL | Ports/adapters to limit vendor lock-in |
| Mobile client | PROVISIONAL | Expo / React Native |
| Offline learning/revision | NEEDS TESTING | Local SQLite, idempotent sync, cached assets |
| Public web | NEEDS TESTING | Evaluate Next.js for SEO-rich dictionary/content |
| Backend framework | NEEDS TESTING | Compare Fastify, Hono, and NestJS |
| CMS/admin | NEEDS TESTING | Evaluate Payload CMS and scoped alternatives |
| Authentication | NEEDS TESTING | Evaluate Better Auth and cross-client alternatives |
| ORM/data access | NEEDS TESTING | Evaluate Drizzle and alternatives; allow explicit SQL |
| Background jobs | NEEDS TESTING | Evaluate PostgreSQL-backed queue options, including pg-boss 12.43.0 |
| Object storage | PROVISIONAL | S3-compatible storage; R2 is a candidate |
| Search | PROVISIONAL | PostgreSQL FTS/trigram first; dedicated engine only if measured need |
| Linguistic ETL | PROVISIONAL | Python batch tooling where it has clear value |
| Real-time calls | DEFERRED | Evaluate WebRTC/SFU later |
| Hosting/deployment | OWNER DECISION / NEEDS TESTING | Development must not assume paid commitments |

## 3. Core architecture principles

1. Begin with a modular, testable system. Extract services only when scaling, reliability, ownership, or deployment needs justify it.
2. Keep domain logic independent of HTTP framework, database driver, and vendor SDK.
3. Treat PostgreSQL as the proposed transactional source of truth; do not duplicate authoritative state without a consistency plan.
4. Define explicit API contracts and mobile-client compatibility expectations.
5. Design offline review and sync before implementing learner progress.
6. Track provenance, license, attribution, and editorial overrides for every imported or curated linguistic source.
7. Version published lessons and assessments.
8. Route AI and speech through server-side adapters, quotas, usage accounting, bounded retries, and quality evaluation.
9. Keep binary media outside relational rows; store metadata and lifecycle separately.
10. Plan observability, backups, restore drills, deletion, and export before production.
11. Do not claim a scale tier without load tests and operational evidence.
12. Do not add paid services without explicit owner approval.

## 4. Proposed domain boundaries

These are logical modules, not an instruction to deploy separate services:
- identity and account security
- profile, locale, consent, and preferences
- dictionary and linguistic engine
- curriculum and publishing
- learning progress and spaced repetition
- assessment and exams
- AI tutor and evaluations
- speech and audio workflows
- media and external resources
- billing, entitlements, and usage quotas (when monetization is implemented)
- administration and audit
- community and moderation (later phase)
- real-time room coordination (later phase)

Each module needs an explicit responsibility, owned data, public interfaces, dependencies, and tests.

## 5. Technology evaluation criteria

### Backend framework
Compare Fastify, Hono, and NestJS on supported runtime versions, plugin/module boundaries, validation/OpenAPI, DI/testability, streaming, ecosystem compatibility, maintenance, and operational complexity.

### Web, CMS, and admin
Determine whether a CMS should own editorial workflows while the learner API remains the application boundary. Avoid duplicate user/permission models and uncontrolled database access. Compare Payload CMS with a custom admin only after reviewing security, hosting constraints, editor workflows, and total cost.

### Authentication
Evaluate browser, mobile, and admin sessions separately. Check secure storage, revocation, refresh behavior, MFA/passkeys, email verification, account recovery, and supported integrations. Avoid storing long-lived secrets in mobile clients.

### Database and background jobs
Check PostgreSQL support across the selected host, ORM, extensions, and queue. Verify queue transaction semantics, retries, idempotency, and operational impact. Avoid a separate cache/queue service until metrics justify it.

### Offline mobile
Specify local schema, sync protocol, idempotency keys, ordering, conflict policy, deletion propagation, and stale-content behavior. Test duplicate requests, interrupted sync, multiple devices, and long offline periods.

### Linguistics and data ingestion
Model lemmas, senses, forms, locale-specific glosses, examples, grammar relations, audio, sources, licenses, and editorial overrides separately. Use batch ETL tooling only where it improves reliability and reproducibility.

### AI and speech
Use capability-based provider interfaces. Validate structured outputs. Track provider/model/prompt versions and usage. Enforce server-side budgets and emergency limits. Build German-specific evaluation sets; validate pronunciation claims with expert review.

## 6. Privacy and data requirements
- Separate interface locale, explanation locale, and target learning language.
- Support RTL and locale-aware search.
- Minimize personal data; set retention periods and access boundaries.
- Define audio consent, retention, access, and deletion.
- Support learner export and erasure.
- Audit privileged administrative actions.
- Avoid sending unnecessary identifiers to AI providers.
- Keep minimum learner age as an unresolved owner decision.
- Obtain qualified jurisdiction-specific legal review before launch; this engineering document is not legal advice.

## 7. Approval workflow
For each material decision:
1. Create/update a focused ADR in docs/adr/.
2. Explain context, options, evidence, decision, consequences, and status.
3. Mark APPROVED only after explicit owner approval.
4. Update this register and affected instructions.
5. Implement only after approval and required compatibility tests.

## 8. Next decision task
ARCH-001: reconcile the architecture assessments supplied by the owner and prepare one evidence-based decision proposal. Do not scaffold application services or install dependencies before the foundation is agreed.


## 9. ARCH-001 proposal — reviewed 2026-12-26

The detailed recommendation is in [docs/architecture/ARCH-001-proposal.md](architecture/ARCH-001-proposal.md), with a proposed, unaccepted decision record in [ADR-0002](adr/0002-proposed-technology-baseline.md).

The leading recommendation is:
- Node.js 26.15.1 LTS or newer patched 26.x + pnpm workspaces.
- NestJS 12.7.6 with NodeAdapter as the primary backend candidate; compare against Fastify 5.12.10 standalone before locking.
- REST + OpenAPI 3.1 + Zod 4.6.7.
- Compare PostgreSQL 18.7 and 19.0 (both supported) + Drizzle ORM stable 0.45.x; do not adopt the Drizzle 1.0 release-candidate line as the production baseline.
- Next.js 16.x public web; Expo SDK 58 / React Native 0.88 mobile with expo-sqlite.
- Better Auth 1.7.32 1.7.x only after native Expo SDK 58 proof.
- Payload 3.97.0 only as an optional editorial CMS after its data and identity boundaries are proven.
- pg-boss as the initial PostgreSQL-backed jobs candidate.
- PostgreSQL search first; defer Valkey and dedicated search until measured need.
- S3-compatible storage and AI/speech provider adapters; no production vendor or paid service is selected.

These are proposal recommendations, not APPROVED decisions. The POCs, trade-offs, version compatibility, owner decisions, and supporting official sources are recorded in the linked proposal. No application dependencies have been installed.


### POC execution and security update (2026-12-26)

The API and database experiment harness is stored under `experiments/architecture-poc/api/`. It compares NestJS NodeAdapter and Fastify with identical route contracts and configures PostgreSQL 18/19 database checks.

GitHub Actions has not successfully allocated a hosted runner: the runner smoke job fails before step execution with `runner_id=0`, no runner name, and no logs. Therefore the framework and database runtime comparisons have not been executed. Local Node 22.16.0 static syntax checks passed, but do not establish Node 26/runtime/package compatibility.

The workflow and POC now require Node.js 26.15.1 or newer. Node 26.13.1 and earlier versions were below the critical JSON.parse security fix shipped in 26.15.1. See the official [security notice](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability).

All technology choices remain proposal status until the POCs pass and the project owner accepts the related ADR.


### Linguistics domain model proposal

The technology-neutral German dictionary model is documented in [docs/domain/linguistics-domain-model.md](domain/linguistics-domain-model.md). It separates lexemes, senses, inflected forms, grammatical features, glosses, examples, valency frames, pronunciation, source/licensing, and editorial revisions. This is a domain proposal, not an approved schema or migration.

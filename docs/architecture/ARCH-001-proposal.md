# ARCH-001 — Architecture Reconciliation and Technology Proposal

- Prepared: 2026-12-26
- Task: ARCH-001
- Status: **IN_PROGRESS — POCs are partially implemented; GitHub-hosted runner allocation is blocked**
- Scope: architecture review and isolated proof-of-concept harness only. No production application code, production dependencies, production schema, paid services, or deployment were added.
- Evidence reviewed: the current Deutsch repository documents; the architecture candidates recorded from the owner's earlier assessment; official documentation/release material linked below.
- Important limitation: the original long-form external architecture assessment is not itself stored in this repository. This proposal reconciles the technology candidates and risks preserved in the project context. If the owner has additional competing reports, they should be added under `docs/architecture/assessments/` before a final lock.

## 1. Executive recommendation

Build Deutsch as a **TypeScript monorepo with a modular monolith backend**, backed by PostgreSQL, an Expo mobile client, and a Next.js public web experience. Use explicit module boundaries and stable API contracts. Do not split into microservices, deploy separate caches/queues/search engines, or choose a production cloud before actual workload, cost, and reliability needs are measured.

### Recommended baseline (not yet approved)

| Area | Recommendation | Status |
|---|---|---|
| Runtime | Node.js 26.15.1 LTS or newer patched 26.x release (26.15.1 fixes a critical JSON.parse memory-corruption issue) | RECOMMENDED — verify host/package compatibility |
| Package manager | pnpm workspace | RECOMMENDED |
| Repository | Monorepo | PROVISIONAL |
| Backend | NestJS 12.7.6 with its NodeAdapter | NEEDS POC |
| Alternative backend | Fastify 5.12.10 standalone if NodeAdapter compatibility or package needs fail | FALLBACK |
| Edge/runtime-specific APIs | Hono only when a true multi-runtime/edge use case exists | DEFERRED |
| Public web | Next.js 16.x + React 19.x (exact versions must satisfy Payload's peer requirements if Payload is used) | NEEDS POC |
| Mobile | Expo SDK 58 / React Native 0.88 | RECOMMENDED — pin Expo-compatible packages together |
| Editorial CMS | Payload 3.97.0, limited to content/editor workflows | OPTIONAL — NEEDS POC |
| API contract | REST + OpenAPI 3.1 + Zod 4.6.7 | RECOMMENDED |
| Database | Compare PostgreSQL 18.7 and 19.0; both are supported. Prefer 18.7 only if provider/extension maturity is materially better; run the POC against both | RECOMMENDED |
| Data access | Drizzle ORM 0.45.4 + Drizzle Kit 0.31.11; no 1.0 RC in production baseline | NEEDS POC |
| Authentication | Better Auth 1.7.32 stable | NEEDS POC, especially Expo SDK 58 compatibility |
| Background jobs | pg-boss 12.43.0 on PostgreSQL | NEEDS POC |
| Mobile local data | expo-sqlite | RECOMMENDED |
| Spaced repetition | ts-fsrs 6.0.1 / FSRS-7 (verify Hermes and persistence behavior) | NEEDS POC on React Native/Hermes |
| Search | PostgreSQL indexes, full-text search and trigram search first | RECOMMENDED |
| Cache | No external cache initially; evaluate Valkey only from measured need | DEFERRED |
| Object storage | S3-compatible provider adapter; Cloudflare R2 is a candidate, not a lock-in | PROVISIONAL |
| Linguistic ETL | Python batch/ETL tools, separate from online API runtime | PROVISIONAL |
| Observability | OpenTelemetry-compatible traces/metrics + structured JSON logs | RECOMMENDED |
| CI | GitHub Actions for repository checks | RECOMMENDED |

"Recommended" in this document means the preferred proposal. It does **not** mean the architecture has been approved. Only an explicit owner-approved ADR can change the status to APPROVED.

## 2. What the earlier assessments agree on

The main points of consensus are sound and should be preserved:

1. **Start as a modular monolith.** A well-separated codebase can serve a real first release without distributed transactions, service discovery, network retries, or the operational burden of microservices.
2. **Use a monorepo.** Backend, web, mobile, shared API contracts, database schema, and language/learning logic need controlled versioning.
3. **Use PostgreSQL as the transactional source of truth.** It supports relational linguistic data, learner progress, assessments, transactional workflows, and a PostgreSQL-backed job queue.
4. **Keep provider boundaries.** AI, speech, media, storage, email, and payment vendors should be replaceable adapters, not dependencies of the domain model.
5. **Design mobile offline behavior early.** Review history and synchronization must be safe against duplicate requests, app restarts, interrupted sync, and multiple devices.
6. **Model the dictionary linguistically.** A lemma, its senses, inflected forms, translations, examples, grammatical relations, pronunciation assets, and sources are distinct records.
7. **Use explicit API contracts.** A separately deployed web/mobile client needs a stable, versionable API rather than relying only on TypeScript code sharing.
8. **Build AI cost and safety controls before turning on provider calls.** Server-side usage accounting, quotas, rate limits, bounded retries, quality evaluation, and a kill switch are necessary.
9. **Defer social and real-time features.** They create moderation, privacy, age-safety, and abuse-prevention obligations beyond the first learning loop.
10. **Do not optimize for hypothetical billions of users today.** Design clean module boundaries and measure real learner workflows before adding infrastructure.

## 3. Reconciliation of the major disagreements

### 3.1 Fastify versus NestJS versus Hono

**Recommendation: NestJS 12.x with NodeAdapter, subject to a small compatibility/performance proof of concept.**

The previous report preferred Fastify 5, primarily for speed and a lean runtime. Fastify remains a strong option: its plugin encapsulation provides scoped extensions, and its schema-based validation/serialization compiles schemas for requests and responses. However, the latest NestJS documentation now recommends its NodeAdapter (introduced in Nest 12.3) and reports, in its own simple HTTP benchmark, roughly 5% more requests per second than its Fastify adapter and roughly 50% more than its Express adapter. This is a framework benchmark, not a promise about Deutsch production throughput.

For Deutsch, maintainability and consistent module boundaries are more important than a small difference in a synthetic route benchmark. NestJS supplies a conventional module, provider/DI, guard, and testing structure that can reduce architecture drift as contributors and AI agents grow.

**Proof-of-concept required before approval:**
- Confirm the NodeAdapter works with required middleware, cookies, multipart/file uploads, streaming responses, rate limiting, OpenAPI generation, health checks, and graceful shutdown.
- Benchmark realistic routes: dictionary lookup, course retrieval, review sync, and authenticated writes against PostgreSQL 18.
- Measure p50/p95/p99 latency, throughput, CPU, memory, database pool behavior, and error rate.
- Compare the same workload with Fastify 5 standalone.
- Do not select a framework from a hello-world benchmark.

**Fallback:** if NodeAdapter compatibility or testability is poor, choose Fastify 5 standalone and enforce module/DI conventions in project architecture. Do not introduce Nest plus Fastify merely to combine both ecosystems without a concrete need.

**Hono:** its small Web-standards-first design and multi-runtime support are attractive for Workers/edge code. Its own docs describe Node.js as an adapter-supported runtime. It is not the first choice for the central Node application because Deutsch does not currently need edge portability enough to outweigh the benefits of a strongly structured application framework.

### 3.2 REST/OpenAPI versus tRPC

**Recommendation: REST as the public application contract, documented with OpenAPI 3.1.**

Deutsch has independent mobile, web, and admin clients, plus possible future external integrations. REST with explicit request/response schemas is easier to version, inspect, test, document, and consume outside TypeScript. tRPC is useful for tightly coupled TypeScript products but would make the primary public contract more dependent on the TypeScript application ecosystem.

Use a generated typed client from the OpenAPI contract. Do not duplicate request models manually in every client. Keep the API versioning strategy explicit; avoid breaking released mobile clients.

**Validation:** Zod 4 is stable and provides native JSON Schema conversion. Restrict public API schemas to constructs with a valid JSON Schema representation. Zod transformations, JavaScript Date objects, custom types, and other non-representable constructs need explicit handling; do not assume every Zod schema converts losslessly to OpenAPI.

### 3.3 Drizzle versus Prisma

**Recommendation: Drizzle ORM stable 0.45.4 as the leading candidate, with ordinary SQL migrations under source control.**

Drizzle's SQL-like, TypeScript-typed approach fits a relational linguistic model and allows explicit SQL for specialized indexes, full-text/trigram search, constraints, and reporting. The stable 0.45.4 release is available; the 1.0 line remains a release-candidate series with migration/relations changes. Do not use the 1.0 RC in the initial production baseline.

Compare Prisma in the proof of concept for migration UX, developer productivity, query correctness, and maintenance cost. There is no reason to run two ORMs in one domain.

**Migration rules regardless of ORM:**
- Check generated SQL into Git.
- Review all destructive or data-rewriting migrations manually.
- Run migrations in CI against real PostgreSQL.
- Apply forward-only migrations during deployment; never depend on an ORM schema-push command against production.
- Use explicit SQL for database features the ORM cannot represent well.
- Keep one migration owner and test rollback/recovery procedures.

### 3.4 PostgreSQL 18 versus 19

**Recommendation: PostgreSQL 18.x for the first baseline; review 19.x after the ecosystem catches up.**

PostgreSQL 19.0 is released and supported, and PostgreSQL 18.7 is also supported. The choice is not a question of whether 19 exists; it is a maturity/compatibility trade-off. Compare both with the same schema and workload, then consider the actual hosting provider, driver, backup tools, monitoring, extensions, and migration safety. The initial production major remains an owner-approved choice after the POC.

Do not hardwire a provider-specific extension or feature until it is verified on the actual deployment candidate.

### 3.5 Authentication and CMS boundary

**Authentication recommendation: Better Auth is the leading candidate, not an approved dependency yet.**

Better Auth documents both PostgreSQL and Drizzle integrations and an Expo integration that stores mobile session material with Expo SecureStore. However, its published Expo guide currently documents Expo SDK 55, while Deutsch's mobile recommendation is SDK 58. That gap is material. Do a working proof of concept on the exact Expo SDK 58 / React Native / Hermes combination before approving it.

The proof must cover:
- Email signup/sign-in and email verification.
- Secure session storage and restoration after process restart.
- Deep links and OAuth callback handling if used.
- Session revocation, password reset, account recovery, rate limiting, and anti-enumeration.
- Passkeys/MFA only after server/browser/mobile support is proven.
- Cross-origin cookies and CSRF for web; secure token/cookie handling on mobile.
- User deletion and session invalidation.
- Compatibility with Drizzle migrations and PostgreSQL.

Use the current stable Better Auth 1.7.32 line, not a beta. The official Expo guide currently documents Expo SDK 55 rather than SDK 58; that gap remains a hard POC gate. Keep authentication behind an identity module so the underlying library can be replaced.

**Payload CMS recommendation: optional editorial CMS only.**

Payload provides a generated admin panel, content management features, authentication, access control, migrations, and Postgres support. Its current installation docs require a recent Node 26 patch, Next.js 16.4.5+, React 19.3.1+, and TypeScript 6.0.3+. This gives a clear compatible stack candidate, but it also creates framework/version coupling and a second admin identity boundary.

Use Payload only for editorial content operations if a proof of concept confirms:
- Its database schema can be isolated from core learning data.
- Editorial roles and approvals match Deutsch's content workflow.
- Content publication can create immutable/versioned content records consumed by the main API.
- Payload access controls cannot expose learner private data.
- Editor login integrates safely with central identity or is intentionally restricted to a separately secured editorial identity.
- The application does not accidentally use Payload as the source of truth for learner progress, review history, or permissions.

If these boundaries are awkward, build a small admin UI that calls the main API rather than adding a CMS.

### 3.6 Mobile offline and spaced repetition

**Recommendation: Expo SDK 58 + expo-sqlite; evaluate ts-fsrs v6 on actual devices.**

Expo SDK 58 targets React Native 0.88. expo-sqlite persists its database across app restarts. This is a suitable starting point for offline vocabulary review and cached lessons.

Use an append-only review-event model plus a derived current scheduling state:
- A review event has a unique client-generated idempotency key.
- The client queues pending events locally and retries safely.
- The server deduplicates and becomes the authoritative synchronized state.
- Store algorithm/model version, rating, event time, device, and sync status.
- Define deterministic conflict behavior when two devices review the same card offline.
- Version the learning content so old offline caches do not corrupt current course progress.

ts-fsrs 6.0.1 supports FSRS-7 and requires Node >=24; its Node requirement does not prove React Native/Hermes compatibility. That runtime requirement does not prove the package works in React Native/Hermes; test actual device execution and time-zone/date behavior before adoption. Keep the scheduler replaceable and persist its model/version.

### 3.7 Background jobs, cache, and search

**Jobs:** pg-boss is the preferred first queue candidate because it is PostgreSQL-backed and supports retries, scheduling, and asynchronous work without operating Redis/Valkey as another service. It requires Node 22.12+ and PostgreSQL 13+ according to its documentation. Separate worker concurrency from web request concurrency and use idempotent job handlers. A retryable job queue does not remove the need for an application outbox and deduplication strategy.

Use jobs for email, media processing, dictionary import, scheduled review notifications, AI requests, and content publishing. Do not place a slow third-party AI request on the critical learner request path.

**Cache:** do not add a cache server on day one. Use database indexes, sensible query limits, immutable published-content caching, and small in-process caches where safe. Valkey 9.2.2 is a viable open-source option later, but only add it when metrics demonstrate a cache/session/rate-limit need. It must not become the source of truth.

**Search:** start in PostgreSQL:
- Exact and normalized lookup for lemmas and inflected forms.
- B-tree indexes for exact form lookup.
- Trigram indexes for typo-tolerant lookup.
- PostgreSQL text search for lesson/article content.
- Store language and normalization metadata so German morphology and Arabic gloss search are not reduced to a generic word substring.

Only evaluate a dedicated search engine when a measured relevance/latency test shows PostgreSQL is insufficient. A separate index must be rebuildable from canonical data.

### 3.8 Object storage and cloud

Use an S3-compatible storage interface for audio, images, and generated media. Cloudflare R2 is a candidate with a published free monthly allowance and no internet-egress charge, but it is not free at unlimited scale and storage/operation usage can incur charges. Keep local development storage and a provider adapter; select production provider only after reviewing region, privacy, backups, lifecycle, and total cost.

Do not deploy the primary NestJS API to Cloudflare Workers merely because Hono and R2 are available. Workers provide Node compatibility APIs in a supported subset, not an identical full Node runtime. Keep the central API on a conventional Node LTS runtime unless an actual Worker compatibility test justifies a specific edge workload.

### 3.9 AI and speech governance

Do not select an LLM, transcription, TTS, or pronunciation provider in this phase. The budget is effectively zero and the product must not rely on paid calls for core dictionary correctness or essential learning access.

Build a provider-independent interface later with:
- Per-user and global quotas.
- Cost/usage ledger by provider, model, prompt version, and operation.
- Daily/monthly hard caps and kill switch.
- Rate limits, concurrency limits, timeouts, retries with jitter, and circuit breakers.
- Idempotency for job-backed generation.
- Strict schema validation and output safety.
- German-specific offline evaluation set and editorial review.
- Data minimization and retention controls for voice recordings.

Speech-to-text is not pronunciation scoring. Do not display proficiency scores until there is a validated German benchmark and expert agreement.

## 4. Proposed repository shape

Keep this structure intentionally small. Add packages only when they have a real shared boundary:

```text
apps/
  api/          # NestJS modular monolith, REST/OpenAPI
  web/          # Next.js public dictionary and learning web
  mobile/       # Expo / React Native
  studio/       # Optional Payload editorial workspace, if approved
packages/
  contracts/    # Zod schemas and generated API client/contracts
  domain/       # Shared domain primitives, no framework imports
  database/     # Drizzle schema, reviewed SQL migrations, repositories
  linguistics/  # German lemma/sense/form/grammar model
  learning/     # review events, scheduling contracts, learning rules
  config/       # shared lint/type/test configuration where useful
tools/
  linguistic-etl/  # Python import/normalization/validation jobs
docs/
infrastructure/
```

Do not create every package empty in advance. Create each boundary when its first real task needs it. The API is the owner of learner and learning business rules. Web/mobile clients do not connect directly to PostgreSQL. The editorial studio must not become a second learner application backend.

## 5. Minimum data architecture before feature code

The language-domain design is expanded in [docs/domain/linguistics-domain-model.md](../domain/linguistics-domain-model.md). It is a technology-neutral proposal covering lexemes, senses, forms, grammatical features, glosses, examples, valency, pronunciation, licensing, provenance, and editorial revisions.

The first schema proposal should account for these groups:

### Identity and account
Users, credentials/accounts, sessions, email verification, external identities, roles, permissions, consent, locale/preferences, account recovery, and audit events. Do not mix identity with learner progress.

### Linguistics
- `lemma`: canonical headword, language, part of speech, canonical metadata.
- `sense`: meaning/definition, usage, domain/register, level, sense order.
- `inflected_form`: surface form, lemma relation, grammatical features, source.
- `gloss`: translation/explanation per locale and per sense.
- `example`: sentence, translation, level/register, source, review status.
- `grammar_relation`: valency, preposition/case, separability/reflexivity, irregular patterns.
- `pronunciation_asset`: IPA variant, audio object, speaker/accent metadata and license.
- `source_record` / `license_record`: origin, rights, attribution, retrieval/version, permitted uses.
- `editorial_revision`: review state, author/editor, version, published snapshot.

Do not use one untyped JSON column as the only place for core grammar facts. JSON is appropriate for genuinely variable metadata, not replacing relational constraints.

### Courses and learner progress
Course/lesson/content versions; enrollment/goal; exercise/attempt; answer/feedback; saved items; review events; derived scheduling state; notes; sync cursor/outbox. Published content must be versioned and learner review events must be deduplicable.

## 6. Security, privacy, and reliability baseline

Before public launch, define and test:
- Authentication and account recovery rate limits.
- Resource-level authorization on every protected API route.
- Administrative MFA and auditable privileged operations.
- CSRF/CORS/cookie rules for browser clients.
- Secure mobile token/session storage.
- Server-side secret management; no API keys in client bundles.
- Input size limits, abuse controls, upload validation, and malware scanning where appropriate.
- PII and voice-data minimization, consent, retention, export, and erasure.
- Database backups and a successful restore drill.
- Migration safety and recovery.
- Outbox/idempotency for payments, emails, AI jobs, and progress sync where relevant.
- Structured logs and OpenTelemetry traces/metrics without sensitive payloads.
- Dependency/license inventory and security update process.
- Moderation/age safeguards before community features.

The minimum learner age is still an owner decision. Do not enable child-facing functionality until this policy is resolved and applicable legal review is complete.

## 7. Cost and operational reality

The current development budget is effectively zero:
- Develop locally with containers and a local PostgreSQL database.
- Use open-source libraries and the public-repository GitHub Actions allowance for CI where applicable.
- Keep object-storage usage within any free allowance only for early experiments, with billing alerts and hard caps.
- Do not depend on free-tier hosting for production reliability, backups, or availability guarantees.
- Do not enable AI/speech provider billing without explicit owner approval and a cost/usage cap.

A truly global production service with uptime, backups, monitoring, storage, and support will eventually have operating costs. The architecture should minimize and expose these costs, not pretend they can be eliminated.

## 8. Required proof-of-concept before technology lock

The following small spikes are required before an ADR can mark the choices APPROVED:

| POC | Scope | Pass criteria |
|---|---|---|
| POC-API-01 | Nest 12 NodeAdapter vs Fastify 5 | Real dictionary/review endpoints; latency, memory, middleware, uploads, streaming, graceful shutdown tested |
| POC-DB-01 | PostgreSQL 18 + Drizzle stable | Schema constraints, JSON/array behavior, migrations, concurrent writes, transaction/outbox, backup/restore |
| POC-AUTH-01 | Better Auth + PostgreSQL/Drizzle + Expo 58 | Complete native sign-in/session/secure storage/deep-link/revocation flow on Android and iOS; web cookies/CSRF tests |
| POC-MOBILE-01 | Expo 58 + SQLite + ts-fsrs | Offline review, restarts, interrupted sync, two devices, Hermes execution, time-zone behavior |
| POC-CMS-01 | Payload 3 + Next 16 + PostgreSQL | Content drafts/review/publish/version, editorial RBAC, DB boundary, identity integration |
| POC-API-CONTRACT-01 | Zod 4 -> OpenAPI 3.1 -> client generation | Contract parity, validation, error schema, mobile client generation, backward compatibility |
| POC-JOBS-01 | pg-boss with PostgreSQL | Retry, duplicate delivery handling, graceful shutdown, worker concurrency, schedule and queue recovery |

POCs should use the smallest representative workload, run with committed scripts, and record exact runtime/package versions and test evidence. No paid provider is required for these local tests.

## 9. Owner decisions requested

The following items need explicit acceptance before the architecture baseline is locked:

1. Backend: approve NestJS 12 + NodeAdapter as the primary candidate, subject to POC-API-01; or prefer Fastify 5 standalone.
2. Database: approve PostgreSQL 18.x as the initial major baseline.
3. Data access: approve Drizzle stable 0.45.x as the candidate; keep 1.0 RC excluded.
4. API: approve REST + OpenAPI 3.1 + Zod 4 as the public contract.
5. Mobile: approve Expo SDK 58 + expo-sqlite, with ts-fsrs conditional on POC-MOBILE-01.
6. Authentication: allow Better Auth POC, but do not lock it until SDK 58 integration passes.
7. CMS: decide whether to run Payload as a separate editorial-only studio or delay it and begin with a small custom admin.
8. Monorepo tooling: approve pnpm workspaces and Node 26 LTS baseline.
9. Learner age: separately decide minimum age and safeguards; this remains blocking for any minor-facing features.

Recommended default: approve items 1–5 and 8 as **POC candidates**, not as unconditional production lock; authorize local proofs only. Keep items 6–7 pending their dedicated POCs. No paid service or application code is authorized by this proposal.

## 10. Sources checked (2026-12-26)

- [Node.js release schedule](https://nodejs.org/en/about/previous-releases) — Node 26 LTS status.
- [NestJS HTTP adapters and performance](https://docs.nestjs.com/techniques/performance) — NodeAdapter, FastifyAdapter and documented benchmark.
- [NestJS releases](https://github.com/nestjs/nest/releases) — current 12.x maintenance release.
- [Fastify v5 migration guide](https://fastify.dev/docs/latest/Guides/Migration-Guide-V5/) and [plugin encapsulation](https://fastify.dev/docs/v5.7.x/Reference/Plugins/).
- [Hono Node.js adapter](https://hono.dev/docs/getting-started/nodejs).
- [pnpm workspaces](https://pnpm.io/workspaces).
- [Zod 4](https://zod.dev/) and [JSON Schema conversion](https://zod.dev/json-schema).
- [PostgreSQL versioning policy](https://www.postgresql.org/support/versioning/).
- [Drizzle ORM PostgreSQL](https://orm.drizzle.team/docs/get-started-postgresql) and [Drizzle releases](https://github.com/drizzle-team/drizzle-orm/releases).
- [Better Auth Expo integration](https://better-auth.com/docs/integrations/expo), [PostgreSQL adapter](https://better-auth.com/docs/adapters/postgresql), [Drizzle adapter](https://better-auth.com/docs/adapters/drizzle), and [releases](https://github.com/better-auth/better-auth/releases).
- [Payload requirements](https://payloadcms.com/docs/getting-started/installation) and [admin panel](https://payloadcms.com/docs/admin/overview).
- [Expo SDK 58 release](https://expo.dev/changelog/sdk-58), [Expo SDK compatibility table](https://docs.expo.dev/versions/), and [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/).
- [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs).
- [pg-boss requirements and documentation](https://pgboss.io/introduction).
- [Valkey release information](https://valkey.io/).
- [Cloudflare Workers Node compatibility](https://developers.cloudflare.com/workers/runtime-apis/nodejs/) and [R2 pricing](https://developers.cloudflare.com/r2/pricing/).
- [GitHub Actions billing and public repository usage](https://docs.github.com/en/actions/concepts/billing-and-usage).

## 11. Outcome

This is a decision proposal, not an accepted production architecture. ARCH-001 remains in REVIEW until the owner responds to the decisions above. After approval, create final accepted ADRs for the selected baseline, then implement POCs before application scaffolding.


## 12. Version and security audit — 2026-12-26

The following are the latest or currently selected versions verified from official release pages/package metadata during this review. These numbers are evidence for POC pinning, not approval to lock production dependencies.

| Component | Version/status verified | Notes |
|---|---|---|
| Node.js | 26.15.1 LTS | Security minimum for current POC; 26.15.1 fixes a critical JSON.parse memory-corruption vulnerability affecting earlier Node 26 releases. Do not use 26.13.1 or 26.15.0. |
| pnpm | 12 stable line | Official compatibility table lists Node 26 support. Choose and commit an exact pnpm patch when the monorepo workspace is initialized. |
| NestJS | 12.7.6 | Includes `@nestjs/platform-node` 12.7.6. |
| Fastify | 5.12.10 | Current stable v5 release verified; v6 was not used as a stable baseline in this POC. |
| PostgreSQL | 18.7 and 19.0 supported | Both lines are supported. POC matrix is configured for both. |
| Drizzle ORM | 0.45.4 | Stable candidate. |
| Drizzle Kit | 0.31.11 | Stable migration CLI candidate. |
| Zod | 4.6.7 | Stable 4.x candidate. |
| Better Auth | 1.7.32 | Stable line; native Expo proof still required. |
| Payload | 3.97.0 | Contains security fixes; match its Next/React/TypeScript peer requirements exactly. |
| Expo | SDK 58 / React Native 0.88 | SDK-specific packages must use Expo's compatibility matrix. |
| pg-boss | 12.43.0 | PostgreSQL-backed worker queue candidate. |
| ts-fsrs | 6.0.1 | Supports FSRS-7; actual Hermes compatibility is unverified. |

### Critical Node.js correction

The original POC configuration requested Node.js 26.13.1. That version is below the security fix released in Node.js 26.15.1 on 2026-12-17. The official Node.js security notice says all earlier Node 26 releases are affected by a critical memory-corruption issue in `JSON.parse`, with potential denial of service and remote code execution under certain conditions. The POC package engine and GitHub Actions setup have now been corrected to require 26.15.1 or newer. Do not use Node 26.13.1 or 26.15.0 for Deutsch.

### POC execution status

- The API comparison harness and PostgreSQL 18/19 matrix are committed.
- The CI workflow first checks allocation of a GitHub-hosted Ubuntu runner.
- The latest observed runner-smoke job failed before runner assignment: `runner_id=0`, empty runner name, no steps, and no logs. The API and database jobs were skipped because they depend on the smoke job.
- This does **not** demonstrate that NestJS, Fastify, Drizzle, or PostgreSQL failed. Their runtime tests have not executed.
- Local static syntax checks were previously run using the available Node.js 22.16.0 host runtime and passed for the POC JavaScript modules. This is syntax-only evidence, not a Node 26 dependency/runtime test.
- The current execution blocker is GitHub-hosted Actions runner allocation or repository/account Actions configuration. The available connector cannot inspect the private check annotation that would explain the precise platform failure.

### Official references checked

- [Node.js 26.15.1 release](https://nodejs.org/en/blog/release/v26.15.1)
- [Node.js critical JSON.parse security notice](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability)
- [Node.js release overview](https://nodejs.org/en/blog/release)
- [pnpm 12 compatibility and installation](https://pnpm.io/installation)
- [NestJS platform-node package](https://www.npmjs.com/package/@nestjs/platform-node)
- [Fastify package](https://www.npmjs.com/package/fastify)
- [PostgreSQL versioning policy](https://www.postgresql.org/support/versioning/)
- [Drizzle ORM package](https://www.npmjs.com/package/drizzle-orm)
- [Zod package](https://www.npmjs.com/package/zod)
- [Better Auth release history](https://github.com/better-auth/better-auth/releases)
- [Payload package](https://www.npmjs.com/package/payload)
- [Expo SDK 58 release](https://expo.dev/changelog/sdk-58)
- [pg-boss package](https://www.npmjs.com/package/pg-boss)
- [ts-fsrs package](https://www.npmjs.com/package/ts-fsrs)


## 13. Implementation status after architecture proposal

The project owner asked to begin the application itself. A first backend vertical slice is now committed on `main` under FOUND-001:

- pnpm workspace root with Node.js 26.15.1 minimum.
- NestJS 12.7.6 NodeAdapter API.
- Zod request/response contracts.
- PostgreSQL 18.7 local Docker Compose setup and Drizzle 0.45.4 schema.
- SQL migration runner with checksums.
- Draft-only original A1 dictionary seed entries.
- Health and dictionary lookup routes, including inflected-form lookup.
- API integration test definitions and an application CI workflow.

This implementation does not approve the complete architecture or ADR-0002. It is a small reversible starting point and still requires package installation, lockfile generation, successful build/typecheck, real database migrations, API tests, and a green CI run. Current GitHub-hosted Actions attempts fail before runner allocation; no runtime assertions have executed. See `docs/implementation/MILESTONE-001-backend-foundation.md`, `TASKS.md`, and `PROJECT_STATE.md`.

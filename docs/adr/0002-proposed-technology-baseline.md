# ADR-0002 (Proposed): Initial Deutsch Technology Baseline

- Date: 2026-12-26
- Status: **Proposed — awaiting explicit project-owner approval**
- Related task: ARCH-001
- Full analysis: [ARCH-001 Architecture Proposal](../architecture/ARCH-001-proposal.md)

## Context

Deutsch needs a reliable foundation for a multi-client German-learning product, with a very limited initial budget and a long-term roadmap. Prior assessments agree on a modular monolith, monorepo, PostgreSQL, provider adapters, offline-first mobile learning, explicit API contracts, and deferred microservices. They differ on framework, auth/CMS choices, and implementation details.

## Proposed decision

The preferred candidate baseline is:

- Node.js 26.15.1 LTS or newer patched 26.x and pnpm 12 workspaces.
- TypeScript monorepo and modular monolith.
- NestJS 12.7.6 using NodeAdapter, pending comparison against Fastify 5.12.10 standalone.
- REST + OpenAPI 3.1 + Zod 4.6.7.
- Compare PostgreSQL 18.7 and 19.0; both are supported. Drizzle ORM stable 0.45.4 and Drizzle Kit 0.31.11.
- Next.js 16.x public web and Expo SDK 58 / React Native 0.88 mobile, with Expo-compatible package versions.
- expo-sqlite for durable local/offline learning data.
- Better Auth stable 1.7.32 as the leading auth candidate, pending Expo SDK 58 proof.
- Payload CMS 3.97.0 as an optional editorial-only studio, pending security/identity/data-boundary proof.
- pg-boss 12.43.0 as the first PostgreSQL-backed job queue candidate.
- PostgreSQL search first; no dedicated cache or search cluster until metrics justify it.
- Provider adapters for AI, speech, media, and object storage; no paid vendor selected.

## Conditions before acceptance

The choices above must pass the POCs listed in docs/architecture/ARCH-001-proposal.md. In particular:
- Nest NodeAdapter compatibility and realistic API performance.
- PostgreSQL/Drizzle migration and transaction behavior.
- Better Auth's Expo SDK 58/native session behavior.
- Expo SQLite and ts-fsrs execution on actual devices.
- Payload's editorial isolation and identity boundaries if it is adopted.

## Consequences if accepted

Positive:
- Common patterns and contracts across web, mobile, and backend.
- One primary transactional database and a smaller operations footprint.
- Offline review and domain correctness are designed into the product.
- Provider integration remains replaceable.
- Distributed systems are deferred until operational evidence justifies them.

Trade-offs:
- NestJS has more framework structure than Fastify standalone.
- Payload may add a separate editorial identity boundary and should be optional.
- Drizzle requires explicit SQL and migration discipline.
- PostgreSQL search may eventually need a dedicated index.
- Production hosting and media storage will eventually cost money.

## Explicit non-decisions

This proposal does not approve:
- Production deployment provider or region.
- LLM, speech-to-text, text-to-speech, or pronunciation provider.
- Payment provider.
- Social/messaging/realtime infrastructure.
- Minimum learner age.
- A microservices architecture.
- Any paid service.

## Approval

Do not change status to Accepted or mark candidate decisions APPROVED until the project owner explicitly accepts the relevant decisions. Partial approval must be recorded precisely.


## Security and execution update — 2026-12-26

- The POC initially requested Node.js 26.13.1. This is below the critical JSON.parse fix shipped in Node.js 26.15.1 on 2026-12-17. POC package engines and CI now require Node.js 26.15.1 or newer.
- GitHub Actions attempts have failed before runner allocation (`runner_id=0`, no runner name, no steps/logs). No Nest/Fastify/Drizzle/PostgreSQL runtime tests have executed.
- These proposed technologies remain unapproved. The POC harness is experimental only. See `docs/architecture/ARCH-001-proposal.md` section 12.

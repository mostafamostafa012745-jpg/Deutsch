# ADR-0002 (Proposed): Initial Deutsch Technology Baseline

- Date: 2026-12-26
- Status: **Proposed — awaiting explicit project-owner approval**
- Related task: ARCH-001
- Full analysis: [ARCH-001 Architecture Proposal](../architecture/ARCH-001-proposal.md)

## Context

Deutsch needs a reliable foundation for a multi-client German-learning product, with a very limited initial budget and a long-term roadmap. Prior assessments agree on a modular monolith, monorepo, PostgreSQL, provider adapters, offline-first mobile learning, explicit API contracts, and deferred microservices. They differ on framework, auth/CMS choices, and implementation details.

## Proposed decision

The preferred candidate baseline is:

- Node.js 26 Active LTS and pnpm workspaces.
- TypeScript monorepo and modular monolith.
- NestJS 12.x using NodeAdapter, pending comparison against Fastify 5 standalone.
- REST + OpenAPI 3.1 + Zod 4.
- PostgreSQL 18.x as the initial major, with Drizzle ORM stable 0.45.x.
- Next.js 16.x public web and Expo SDK 58 / React Native 0.88 mobile.
- expo-sqlite for durable local/offline learning data.
- Better Auth stable 1.7.x as the leading auth candidate, pending Expo SDK 58 proof.
- Payload CMS as an optional editorial-only studio, pending security/identity/data-boundary proof.
- pg-boss as the first PostgreSQL-backed job queue candidate.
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

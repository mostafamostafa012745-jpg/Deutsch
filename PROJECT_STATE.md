# Deutsch — Current Project State

Last updated: 2026-12-26

## Repository
- Repository: mostafamostafa012745-jpg/Deutsch
- Default branch: main
- Visibility: Public
- Current branch target: main
- Last known workflow code: .github/workflows/architecture-poc.yml
- No destructive changes, production credentials, or paid services have been introduced.

## Current phase
**Phase 0 — Foundation and architecture validation.**

The project-control system is complete. Architecture recommendations and isolated POC harnesses are committed. Production application scaffolding is intentionally not started because core runtime/database choices have not yet been validated.

## Durable project memory
- AGENTS.md — canonical AI/contributor instructions.
- START_HERE.md — session recovery and handoff.
- PROJECT_VISION.md — product scope.
- PROJECT_STATE.md — this verified state.
- TASKS.md — task register.
- CHANGELOG.md — verified changes.
- docs/ARCHITECTURE.md — decision register.
- docs/architecture/ARCH-001-proposal.md — detailed proposal, POC results/status, and official version audit.
- docs/domain/linguistics-domain-model.md — technology-neutral German dictionary model proposal.
- docs/ROADMAP.md — phased roadmap.
- docs/adr/0001-project-control-and-initial-status.md — accepted governance ADR.
- docs/adr/0002-proposed-technology-baseline.md — proposed only, not approved.
- docs/agents/OWNERSHIP.md — AI ownership and integration.
- .agents/rules/project-continuity.md — Antigravity always-on rule.
- experiments/architecture-poc/api/ — isolated API and DB experiments.
- .github/workflows/architecture-poc.yml — GitHub Actions runner smoke, API test/benchmark, PostgreSQL 18/19 matrix.

## Architecture status
Still provisional / awaiting owner acceptance. Candidate baseline:
- Node.js 26.15.1 LTS or newer patched 26.x (do not use 26.13.1 or 26.15.0).
- pnpm 12 workspaces.
- NestJS 12.7.6 NodeAdapter vs Fastify 5.12.10.
- REST + OpenAPI 3.1 + Zod 4.6.7.
- PostgreSQL 18.7 vs 19.0 (both supported) with Drizzle 0.45.4 and Drizzle Kit 0.31.11.
- Next.js 16, Expo SDK 58 / React Native 0.88 + expo-sqlite.
- Better Auth 1.7.32, Payload 3.97.0, pg-boss 12.43.0, ts-fsrs 6.0.1 as conditional candidates.
These are POC pins / recommendations, not production approval.

## POC and CI status

### Implemented in repository
- Same API contract tested through NestJS NodeAdapter and Fastify candidates.
- Informational benchmark measuring throughput and p50/p95/p99 latency.
- PostgreSQL SQL migration for review events and transactional outbox.
- Drizzle POC for 24 concurrent requests with one idempotent insert, outbox atomicity, and rollback behavior.
- GitHub Actions workflow with runner smoke, API job, and PostgreSQL 18/19 matrix.

### Verification actually completed
- JavaScript module syntax checks previously passed on the available local Node.js 22.16.0 host runtime. Syntax-only; not a Node 26 or package-runtime test.
- GitHub files are committed; latest verification should read back all modified files and inspect the latest Actions run.
- A technology-neutral linguistic domain model proposal is committed; it is not a database schema or approved migration.
- The GitHub-hosted runner smoke currently fails before allocating a runner: runner_id=0, runner name empty, zero steps, no logs. The dependent API/database jobs are skipped. Multiple runs showed this pattern.
- No npm/pnpm package installation, Nest/Fastify runtime test, HTTP benchmark, or PostgreSQL test has executed.
- Exact reason for runner allocation failure remains unknown because the check annotation/logs are not accessible through the current GitHub connector.

## Security correction
Node.js 26.13.1 was initially pinned in the POC. This was corrected to Node.js 26.15.1 or later after checking the official critical JSON.parse security notice for Node 26.15.1. Do not run Deutsch Node 26 services below 26.15.1.

## Constraints and unresolved decisions
- Current budget is effectively zero; no paid providers or services without approval.
- Arabic and RTL support are initial priorities; internationalization is required.
- Minimum learner age remains unresolved.
- Social, messaging, and real-time remain later phase.
- Production hosting, region, and providers remain unselected.
- Linguistic data must retain source, license, attribution, and editorial status.

## Task status
- CTRL-001: **DONE**.
- ARCH-001: **IN_PROGRESS** — proposal and POC harness exist; actual runtime POC blocked.
- CI-001: **BLOCKED** — GitHub hosted runner is not allocated.
- POC-API-01 and POC-DB-01: **BLOCKED** by CI-001.
- POC-API-CONTRACT-01, POC-AUTH-01, POC-MOBILE-01, POC-CMS-01, POC-JOBS-01: **BACKLOG**.
- PROD-001: **BLOCKED** pending minimum learner age decision.
- FOUND-001 and LEARN-001: **BACKLOG**.

## Exact next action
Resolve GitHub Actions hosted-runner allocation (repository Settings → Actions → General; verify Actions are enabled and hosted Ubuntu runners are allowed under account/org policy). Once runner-smoke passes, run API and PostgreSQL 18/19 jobs. Then record actual performance and functional results and only then finalize the technology ADR. Do not begin production scaffolding or spend money before the gate.

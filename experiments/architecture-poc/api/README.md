# Deutsch Architecture POC

This isolated experiment compares two HTTP candidates and validates PostgreSQL/Drizzle behaviors. It is not application code and is not a production service.

## What it tests

### HTTP candidates
- NestJS 12.7.6 using `@nestjs/platform-node` / NodeAdapter.
- Fastify 5.12.10 standalone.
- The same simple API behavior and Zod 4.6.7 input schema.
- Health route, German dictionary lookup, missing-entry status, valid and invalid review-event requests.
- A low-stakes informational microbenchmark with warmup, 24 concurrent workers, requests/second, and p50/p95/p99 latency.

The microbenchmark runs on shared CI hardware and is not a capacity claim. Repeat it on a controlled machine before using results to select a framework.

### Database candidates
- PostgreSQL 18 and 19 service containers in CI.
- Drizzle ORM 0.45.4 with node-postgres 8.23.1.
- 24 concurrent requests sharing the same idempotency key; only one must be persisted.
- Review-event and outbox writes in a single transaction.
- Transaction rollback after an intentional exception.

This verifies a thin database primitive, not a final production schema. It does not replace backup/restore drills, realistic load tests, migrations policy, or an app-level authorization review.

## Run locally

Requires Node.js 26.15.1 or newer, npm, and PostgreSQL 18 or 19.

```bash
cd experiments/architecture-poc/api
npm install --ignore-scripts --no-audit --no-fund
npm test
npm run benchmark
```

Set `DATABASE_URL` to run the PostgreSQL test. Without it, the DB test is skipped locally. The workflow defines PostgreSQL 18 and 19 service containers; the latest job has not reached runner allocation.

## Exact pinned dependency versions (runtime execution pending)

- Node.js: 26.15.1 (requested in CI; runtime step not yet reached)
- @nestjs/common: 12.7.6
- @nestjs/core: 12.7.6
- @nestjs/platform-node: 12.7.6
- fastify: 5.12.10
- zod: 4.6.7
- drizzle-orm: 0.45.4
- pg: 8.23.1
- reflect-metadata: 0.2.2
- rxjs: 7.8.2

Dependencies are exact-pinned for this proof. This experimental folder intentionally does not establish the final monorepo package manager or replace the future workspace lockfile.


## GitHub Actions status

The workflow first runs a GitHub-hosted runner smoke job, then runs the API candidates and a PostgreSQL 18/19 matrix. The latest smoke attempts fail before runner allocation (runner_id=0, runner_name empty, no steps, and no logs); the dependent API and database jobs are therefore skipped. No framework, package-runtime, benchmark, or PostgreSQL assertions have executed. This is an Actions runner/environment blocker, not a test assertion result. See PROJECT_STATE.md and TASKS.md.


## Runtime security note

Node.js 26.13.1 and earlier 26.x builds are below the critical JSON.parse memory-corruption/RCE fix. The POC now requires Node.js 26.15.1 or later. Do not run this experiment or a production service on Node 26.13.1. See the official [Node.js 26.15.1 security notice](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability).

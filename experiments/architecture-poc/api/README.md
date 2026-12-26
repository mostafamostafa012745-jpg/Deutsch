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

Requires Node.js 26.13.1 or newer, npm, and PostgreSQL 18 or 19.

```bash
cd experiments/architecture-poc/api
npm install --ignore-scripts --no-audit --no-fund
npm test
npm run benchmark
```

Set `DATABASE_URL` to run the PostgreSQL test. Without it, the DB test is skipped locally. CI supplies PostgreSQL service containers.

## Exact tested dependency versions

- Node.js: 26.13.1 (CI)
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

The workflow first runs a GitHub-hosted runner smoke job, then runs the API candidates and a PostgreSQL 18/19 matrix. The most recent smoke attempts currently fail before runner allocation (runner_id=0 and no step logs); therefore no package-runtime or database assertions have run yet. This is an Actions environment blocker, not a test assertion result. See PROJECT_STATE.md and TASKS.md.

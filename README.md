# Deutsch

Deutsch is an international German-learning platform for learners progressing from CEFR A1 to C2. Arabic is an initial learner-language priority; the domain model is designed for further locales.

## Current implementation

The first application slice is a backend foundation:

- NestJS on the Node.js HTTP adapter.
- REST routes under /api/v1.
- Zod validation and OpenAPI documentation.
- PostgreSQL 18.7 development database.
- Drizzle schema and reviewed SQL migrations.
- A normalized German dictionary model: lexemes, senses, glosses, forms, examples, translations, and source provenance.
- Development-only A1 demo entries, kept as drafts.

The current technology choices are a reversible implementation baseline. They do not finalize the future CMS, clients, hosting provider, or AI/speech vendors.

## Requirements

- Node.js 26.15.1 or newer in the 26.x LTS line.
- pnpm 12.31.0.
- Docker Engine with Docker Compose.

## Run locally

Install pnpm:

    npm install --global pnpm@12.31.0

Install dependencies:

    pnpm install

Create your local environment file:

    cp .env.example .env

Start PostgreSQL:

    docker compose up -d postgres

Build workspace packages:

    pnpm build

Apply database migrations:

    pnpm db:migrate

Insert original development examples:

    pnpm db:seed:demo

Start the API:

    pnpm dev:api

## API endpoints

- GET /api/v1/health/live
- GET /api/v1/health/ready
- GET /api/v1/dictionary/gehen?locale=ar
- GET /docs (development OpenAPI/Swagger UI)

The demo dictionary has five original A1 examples. They are marked draft, are visible only outside production, and are not a reviewed or complete A1 curriculum. Their source license is REVIEW_REQUIRED until rights and editorial review are complete.

## Useful commands

    pnpm build
    pnpm typecheck
    pnpm test
    pnpm check
    pnpm db:migrate
    pnpm db:seed:demo

Read AGENTS.md and START_HERE.md before contributing. Material architecture, age-policy, paid-service, and public-social decisions require owner review.

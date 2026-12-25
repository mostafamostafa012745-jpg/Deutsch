# ADR-0001: Project Control System and Initial Architecture Status

- Date: 2026-12-25
- Status: Accepted for project governance; application technology choices remain provisional.
- Decision owner: Project owner.

## Context
Deutsch will be developed across multiple sessions and may involve multiple AI agents. Conversation-only context can be lost, agents can conflict, and preliminary proposals can be mistaken for approved decisions.

## Decision
1. AGENTS.md is the canonical always-on project instruction file.
2. START_HERE.md defines mandatory session recovery and handoff.
3. PROJECT_VISION.md records the long-term product scope.
4. PROJECT_STATE.md records verified state and the exact next action.
5. TASKS.md is the authoritative task register.
6. docs/ARCHITECTURE.md distinguishes approved decisions from provisional candidates.
7. docs/adr/ stores material architecture decisions and consequences.
8. docs/agents/OWNERSHIP.md defines multi-agent coordination.
9. .agents/rules/project-continuity.md reinforces Antigravity workspace continuity.
10. Material architecture changes follow AGENTS.md and require explicit owner approval.

## Consequences
New sessions can recover from repository state; the project has one vision and task register; architecture proposals cannot silently become decisions; parallel work has file ownership and review boundaries. Documentation must be kept synchronized with implementation.

## Explicit non-decisions
This ADR does not approve Fastify, Hono, NestJS, Next.js, Payload CMS, an auth provider, an ORM, a host, a queue, an AI/speech vendor, or a minimum learner age. Those remain unresolved in docs/ARCHITECTURE.md until reviewed and approved.

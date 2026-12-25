# Deutsch — AI Agent Ownership and Integration Rules

## Primary AI engineer
Responsible for architecture consistency, task/state tracking, defining delegation boundaries, reviewing contributions, verifying integration, and maintaining canonical documentation. The primary agent cannot override owner-approval requirements.

## Suggested specialist roles

| Role | Scope | Must not independently change |
|---|---|---|
| Backend agent | Assigned API modules, services, tests | Shared contracts, global auth, architecture |
| Linguistics/data agent | Dictionary model proposals, ETL, source/license validation | Production schema or licensing policy without review |
| Mobile/web agent | Assigned client screens and workflows | Shared contracts, server authorization, database schema |
| AI/speech agent | Provider adapters, evaluation harness, quota tasks | Provider spending, privacy policy, global cost limits |
| QA/security reviewer | Tests, threat review, performance review, defect reports | Product scope or architecture |
| Documentation agent | Assigned docs and decision records | Marking proposals approved |

## Delegation contract
Every delegated task must define task ID, objective, named role, allowed files, read-only files/interfaces, dependencies, acceptance criteria, tests/evidence, and out-of-scope changes.

## File ownership and concurrency
- Only one agent edits a given file at a time.
- Shared files such as AGENTS.md, PROJECT_STATE.md, TASKS.md, database contracts, and architecture docs require primary-agent coordination.
- Use isolated worktrees/branches for parallel work when available.
- Do not integrate changes before reviewing the complete diff and relevant tests.
- Never force-push or destructive-reset to resolve overlap.

## Integration checklist
1. Inspect the complete diff and scope.
2. Check dependency/version compatibility.
3. Review schema/API compatibility.
4. Run tests and type checks.
5. Review security, privacy, and licensing.
6. Update task/state docs.
7. Record material decisions in ADRs.

## Required agent report
Files changed; implementation details; tests run and results; limitations; scope deviations; follow-up tasks.

# Deutsch — Phased Roadmap

The roadmap protects the full product vision while delivering in manageable, verifiable phases. Dates are not promises. A phase advances only when its exit criteria are demonstrated.

## Phase 0 — Foundation and architecture validation
- Establish persistent project memory and agent rules.
- Reconcile architecture assessments and approve core technical decisions.
- Define API, database, security, testing, and contribution conventions.
- Establish dependency and version policies.
- Resolve age, localization, and content-licensing decisions that affect foundations.

Exit: decisions and open questions are documented; owner has approved material choices; reproducible development/CI plan exists; no paid infrastructure is assumed.

## Phase 1 — First end-to-end learning loop
- Learner entry and level selection.
- Curated A1 dictionary lookup with meanings and grammar.
- Small reviewed A1 course.
- Study, exercise, save a word, and progress tracking.
- Properly licensed pronunciation audio where available.

Exit: a learner completes the whole workflow; linguistic sources are traceable; automated tests cover key paths; no false claim of complete A1 coverage.

## Phase 2 — Offline learning and revision
- Local mobile storage and spaced repetition.
- Cached content and audio.
- Idempotent sync, personal vocabulary, and notes.
- Safe content-version behavior across devices.

Exit: offline reviews survive restarts; interrupted/repeated sync does not duplicate or lose progress; multi-device conflicts are tested.

## Phase 3 — AI feedback and speech pilot
- Provider adapters, structured feedback, quota ledger, and emergency limits.
- German-specific evaluation datasets.
- Speech recognition and text-to-speech.
- Pronunciation pilot with expert validation.
- Recording retention and deletion.

Exit: quotas withstand abuse/retry tests; AI passes quality gates; per-user costs are measured; speech claims are evidence-based.

## Phase 4 — Advanced learning and assessments
- Expand CEFR content.
- Placement/progress assessments and exam preparation.
- Advanced dictionary search and personalized plans.
- Certificates only after assessment integrity is designed.

Exit: published content and assessment versions are stable; exam integrity tests pass; search relevance/performance meet measured targets.

## Phase 5 — Community and social learning
- Profiles, groups, shared resources, and moderation.
- Reporting, blocking, and anti-abuse controls.
- Messaging only after privacy and age policies are approved.

Exit: moderation works; abuse/privacy/deletion tests pass; age-related requirements match the actual audience.

## Phase 6 — Real-time learning and global scale
- Peer practice rooms and live voice; video only if justified.
- WebRTC infrastructure, moderation, and regional deployment as evidence requires.
- Capacity, recovery, latency, privacy, and cost validation.

Exit: measurable SLOs, cost model, capacity/recovery evidence, and operational ownership exist.

## Change control
Preserve deferred capabilities unless the owner changes scope explicitly. Do not advance by percentage estimates alone. Use acceptance criteria, test results, learner validation, and operational readiness. Record material changes in an ADR or project decision log.

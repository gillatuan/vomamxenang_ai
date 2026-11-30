# TASK-0011 — AI project onboarding documentation

## Goal
Make the repository understandable to a new AI coding assistant without relying on repeated chat history, while reusing the existing `.ai/` documentation instead of creating a competing project-context file.

## Scope
- Add `.ai/AI_START_HERE.md` with a reusable Vietnamese bootstrap prompt and agent checklist.
- Expand `.ai/PROJECT.md` with business context, pricing/inventory invariants, architecture and authoritative sources.
- Update the root README with repository overview and onboarding links.
- Record current production release caution as a dated snapshot and link to issue #159 as the live source.

## Out of scope
- No application code, schema, migration, seed, CI workflow or environment changes.
- No production database access, migration, deployment, secret changes or PR merge.
- No changes to the separate Chicken QR Ordering repository/project.

## Acceptance criteria
- A new AI can identify the business, stack, repository structure, domain invariants and working rules from repository docs.
- Existing `.ai/AGENTS.md` and orchestration conventions remain authoritative.
- Dated production status is clearly labeled as volatile and points to issue #159.
- Legacy Heroku/early warehouse docs are explicitly flagged as potentially stale.
- No secrets, credentials, customer data or unverified deployment claims are added.

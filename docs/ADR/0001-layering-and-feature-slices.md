---
updated: 2025-11-21
summary: Implemented PDF generation, expanded wizard forms, fixed build errors, updated Supabase types, and completed final build.
---
# ADR 0001 — Layering and Feature Slices

Date: 2025-10-26
Status: Accepted

## Context
Current code uses a simple pages + services + hooks structure. As features grow (contracts wizard, properties, settings), we need modular boundaries without a disruptive refactor.

## Decision
Adopt an incremental feature-sliced layout while keeping routes in `app/`:

- app/                    — Next.js routes only
- components/             — Cross-feature presentational components
- contexts/               — Global state (small surface)
- features/
  - <feature>/
    - components/
    - hooks/
    - services/
    - types.ts
- lib/                    — Infrastructure (supabase, logger)
- config/                 — Runtime configuration (env)
- utils/                  — Generic helpers (i18n, form utils)
- server/ (future)        — Edge Functions, server‑only code (PDF, integrations)

## Rationale
- Scales naturally as features arrive
- Minimizes cross‑feature coupling
- Keeps infra concerns discoverable (lib/, config/)
- Avoids risky file moves now; migrate opportunistically

## Consequences
- New feature work lands under `features/<name>` going forward
- Existing files can remain until touched
- Shared UI stays in `components/ui` to avoid duplication

## Alternatives considered
- Big‑bang refactor into feature folders — rejected (risk vs. benefit for MVP)
- Keep flat services/hooks — rejected (doesn’t scale)

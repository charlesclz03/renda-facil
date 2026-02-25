---
updated: 2025-11-21
summary: Implemented PDF generation, expanded wizard forms, fixed build errors, updated Supabase types, and completed final build.
---
# RendaFacil — Architecture Review (2025-10-26)

This review captures the current architecture, key gaps, and an incremental target architecture with concrete actions. It’s designed to be pragmatic—optimize what’s here, avoid risky rewrites, and create runway for MVP features.

## 1) Current architecture (as-built)
- Runtime: Next.js 16 (App Router, Turbopack), React 18, TS, Tailwind
- Backend: Supabase (Auth, Postgres, RLS, SQL migrations)
- State & composition
  - AppContext for theme, language, and t() translations
  - Hooks: `useAuth`, `useContracts`
  - Services: `auth.ts`, `contracts.ts` (client-side Supabase)
  - Layout: `AuthenticatedLayout` wrapping protected pages
- UI system: Card/Buttons in `components/ui`, Azulejo metaphor, dark/light
- i18n: plain key-value maps (`src/locales/en.ts`, `pt.ts`)
- Quality gates: ESLint/Prettier, type-check script, ErrorBoundary wrapper

Strengths:
- Clean separation of auth layout vs public pages
- Simple service + hook pattern; easy to reason about
- Design system foundations; good accessibility & theming
- Database with RLS and triggers already in place

Limiters:
- Environment validation is ad-hoc (thrown at first use)
- No consistent logging strategy
- No formal feature slicing; services and hooks live flat
- No API boundary for “server-side only” work (PDF, expert system, signatures)
- Testing not yet established; types from Supabase not generated in CI

## 2) Target architecture (incremental, MVP-friendly)

Layered and feature-sliced, without moving half the repo:

- app/ (routing)
- components/ (presentational, cross-feature)
- contexts/ (global state; keep small)
- features/
  - contracts/
    - components/
    - hooks/
    - services/
    - types.ts
  - properties/
  - settings/
- lib/
  - supabase/
  - logger.ts (new)
- config/
  - env.ts (new, single source for env with validation)
- utils/
  - i18n.ts
  - form helpers, guard utils (as needed)
- server/ (future)
  - edge-functions/ (Supabase)
  - pdf/ (server-side only)
  - integrations/ (DocuSign, Stripe)

Key principles
- Single source of truth for configuration (config/env)
- Services expose pure async functions; hooks handle UI state
- Server-only work (PDF, expert system, webhooks) isolated from client bundles
- Light-weight logging everywhere with log-level control
- Feature directories adopted gradually (no forced mass move)

## 3) Concrete improvements proposed now

A. Env config module (config/env.ts)
- Centralizes validation of NEXT_PUBLIC_SUPABASE_URL/ANON_KEY
- Optional: NEXT_PUBLIC_LOG_LEVEL with levels: debug, info, warn, error

B. Logger utility (lib/logger.ts)
- Level-gated wrapper over console with tiny, predictable interface

C. Supabase client uses env + logger
- Fails early with actionable errors; logs a single init line

D. Documentation: ADR + Review
- This review file
- ADR outlining layering and feature-sliced direction for future work

E. Near-term feature placement
- New wizard code lands under `features/contracts` as it grows, while keeping route in `app/`.

## 4) Later, low-risk upgrades (after MVP wizard skeleton)
- Supabase type generation in CI + typed services
- Jest/RTL baseline tests (services + hooks)
- Light API surface on server for PDF & expert system (or Supabase Edge Functions)
- Route-level Suspense + skeletons; form schemas with Zod
- Basic env validation error page in dev if critical vars missing

## 5) Risks avoided
- No broad file moves now (avoid breaking imports)
- No dependency churn (zod/test libs can be added when needed by wizard)
- No SSR behavior changes; ErrorBoundary stays in root layout

## 6) Action tracker
- [x] Create architecture review (this file)
- [x] Introduce config/env.ts (single source of env truth)
- [x] Introduce lib/logger.ts (level-based logging)
- [ ] Update Supabase client to use ENV + logger
- [ ] Add ADR for layering & feature slices
- [ ] Generate Supabase types and type services
- [ ] Establish testing baseline

---
Owner: Architecture/Platform
Date: 2025-10-26

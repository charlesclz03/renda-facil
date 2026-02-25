---
updated: 2025-11-21
summary: Implemented PDF generation, expanded wizard forms, fixed build errors, updated Supabase types, and completed final build.
---
# RendaFacil - App Structure & Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                        RendaFacil App                            │
│                    (Next.js 16 + Supabase)                       │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        PUBLIC ROUTES                             │
└─────────────────────────────────────────────────────────────────┘

   ┌──────────────┐          ┌──────────────┐
   │   Home (/)   │          │ /login       │
   │              │──────────▶              │
   │ Auto-redirect│          │ - Email/Pass │
   │ based on     │          │ - Remember   │
   │ auth status  │          │ - Forgot pwd │
   └──────────────┘          └──────┬───────┘
                                    │
                             ┌──────▼───────┐
                             │  /register   │
                             │              │
                             │ - Full name  │
                             │ - Email      │
                             │ - Password   │
                             │ - Confirm    │
                             │ - Terms ☑    │
                             └──────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                      PROTECTED ROUTES                            │
│                 (Requires Authentication)                        │
└─────────────────────────────────────────────────────────────────┘

   ┌──────────────────────────────────────────────────────────────┐
   │                       /dashboard                              │
   │  ┌───────────────┬───────────────────────────────────────┐  │
   │  │   SIDEBAR     │       MAIN CONTENT                     │  │
   │  │   (Teal)      │                                        │  │
   │  ├───────────────┤  ┌────────────────────────────────┐  │  │
   │  │ [RF Logo]     │  │ Header: "Dashboard"             │  │  │
   │  │               │  │ [+ Novo Contrato] (Green CTA)  │  │  │
   │  │ ▶ Dashboard   │  └────────────────────────────────┘  │  │
   │  │   Contratos   │                                        │  │
   │  │   Imóveis     │  ┌────────┬─────────┬──────────┐    │  │
   │  │   Definições  │  │ Active │Pending  │ Monthly  │    │  │
   │  │               │  │ Contr. │ Signs.  │ Revenue  │    │  │
   │  ├───────────────┤  │   0    │    0    │  0.00€   │    │  │
   │  │ User Profile  │  └────────┴─────────┴──────────┘    │  │
   │  │ [Sign Out]    │                                        │  │
   │  └───────────────┤  ┌────────────────────────────────┐  │  │
   │                  │  │ My Contracts                    │  │  │
   │                  │  │                                 │  │  │
   │                  │  │  (Empty State)                  │  │  │
   │                  │  │  "No contracts yet"             │  │  │
   │                  │  │  [Create First Contract]        │  │  │
   │                  │  │                                 │  │  │
   │                  │  │  OR                             │  │  │
   │                  │  │                                 │  │  │
   │                  │  │  [Contracts Table]              │  │  │
   │                  │  │  - Property | Type | Rent       │  │  │
   │                  │  │  - Status | Date | Actions      │  │  │
   │                  │  └────────────────────────────────┘  │  │
   │                  └───────────────────────────────────────┤  │
   └──────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE STRUCTURE                            │
│                        (Supabase)                                │
└─────────────────────────────────────────────────────────────────┘

   ┌──────────────┐      ┌──────────────┐      ┌──────────────┐
   │  auth.users  │      │   profiles   │      │  contracts   │
   │  (Built-in)  │──────│              │──────│              │
   │              │  1:1 │ - full_name  │  1:N │ - status     │
   │ - email      │      │ - nif        │      │ - type       │
   │ - password   │      │ - phone      │      │ - rent       │
   └──────────────┘      └──────────────┘      │ - parties    │
                                                 │ - terms      │
                                                 └──────────────┘

   ┌──────────────┐                     ┌──────────────┐
   │ legal_clauses│                     │subscriptions │
   │              │                     │              │
   │ - clause_key │                     │ - stripe_id  │
   │ - text       │                     │ - plan_tier  │
   │ - type       │                     │ - status     │
   │ - category   │                     └──────────────┘
   └──────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                      COMPONENT STRUCTURE                         │
└─────────────────────────────────────────────────────────────────┘

   src/
   ├── app/
   │   ├── layout.tsx           ← Root layout (Inter font)
   │   ├── page.tsx             ← Home (auth redirect)
   │   ├── globals.css          ← Design system styles
   │   ├── login/
   │   │   └── page.tsx         ← Login page ✅
   │   ├── register/
   │   │   └── page.tsx         ← Register page ✅
   │   └── dashboard/
   │       └── page.tsx         ← Dashboard ✅
   │
   ├── components/
   │   └── ui/
   │       ├── Card.tsx         ← Azulejo tile component
   │       ├── Button.tsx       ← 3 button variants
   │       └── index.ts         ← Exports
   │
   ├── lib/
   │   └── supabase/
   │       └── client.ts        ← Supabase client ✅
   │
   └── types/
       └── database.types.ts    ← Generated types

┌─────────────────────────────────────────────────────────────────┐
│                        USER JOURNEY                              │
└─────────────────────────────────────────────────────────────────┘

   New User:
   1. Visit site → Redirected to /login
   2. Click "Criar conta" → /register
   3. Fill form → Submit
   4. Success message → Auto-redirect to /login
   5. Enter credentials → Login
   6. See dashboard (empty state)
   7. Click "Novo Contrato" → (To be built)

   Returning User:
   1. Visit site → Redirected to /dashboard
   2. See contracts list
   3. View stats
   4. Navigate via sidebar
   5. Sign out when done

┌─────────────────────────────────────────────────────────────────┐
│                      DESIGN SYSTEM                               │
└─────────────────────────────────────────────────────────────────┘

   Colors:
   ┌────────────────────────────────────────────────────────────┐
   │ Primary (Teal)    ███████ #007788  Structure, trust       │
   │ Accent (Green)    ███████ #00B066  CTAs, growth          │
   │ Premium (Gold)    ███████ #B8860B  Premium features       │
   │ Text Primary      ███████ #212529  Main text             │
   │ Text Secondary    ███████ #6C757D  Helper text           │
   │ Border            ───────  #DEE2E6  Dividers, cards      │
   └────────────────────────────────────────────────────────────┘

   Typography:
   ┌────────────────────────────────────────────────────────────┐
   │ Font: Inter (Google Fonts)                                 │
   │ Weights: 400 (regular), 600 (semibold), 700 (bold)       │
   │ Scale: Display → H1 → H2 → H3 → H4 → Body → Small        │
   └────────────────────────────────────────────────────────────┘

   Spacing:
   ┌────────────────────────────────────────────────────────────┐
   │ 8-point system: 8px, 16px, 24px, 32px, 40px, 48px, ...   │
   │ Used everywhere: padding, margin, gaps                     │
   └────────────────────────────────────────────────────────────┘

   Components:
   ┌────────────────────────────────────────────────────────────┐
   │ Card: White bg, border, shadow (the "Azulejo" tile)      │
   │ Button Primary: Green, solid, full confidence             │
   │ Button Secondary: Teal outline, for back/cancel           │
   │ Icons: Solid/bold style only (no thin-line)              │
   └────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        NEXT STEPS                                │
└─────────────────────────────────────────────────────────────────┘

   ✅ Done:
   - Login page
   - Register page
   - Dashboard with sidebar
   - Stats cards
   - Contracts table
   - Empty states
   - Design system
   - Database schema
   - Authentication

   🔄 Next:
   1. Contract creation wizard (multi-step)
   2. NIF/IBAN validation API
   3. Legal expert system (Edge Function)
   4. PDF generation
   5. DocuSign integration
   6. AT document generation
   7. Stripe payments

┌─────────────────────────────────────────────────────────────────┐
│                     TECHNOLOGY STACK                             │
└─────────────────────────────────────────────────────────────────┘

   Frontend:
   - Next.js 16 (React 18)
   - TypeScript
   - Tailwind CSS
   - Deployed on Vercel

   Backend:
   - Supabase (PostgreSQL)
   - Supabase Auth
   - Supabase Edge Functions (Deno)
   - Row Level Security (RLS)

   Integrations (To Be Added):
   - DocuSign (QES signing)
   - Stripe (Payments)
   - NIF/IBAN validation APIs
   - AT/Portal das Finanças (Future)
```

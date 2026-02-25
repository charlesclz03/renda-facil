# RendaFacil - AI-Powered Rental Contract Platform

> **Purpose**: Complete project overview, mission, tech stack, and feature roadmap for RendaFacil
> **Audience**: Everyone (investors, developers, stakeholders, new team members)
> **Last Updated**: 2025-10-28
> **Status**: Published

---

## Table of Contents

- [Mission & Vision](#mission--vision)
- [Quick Facts](#quick-facts)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Core Features](#core-features)
- [Technology Stack](#technology-stack)
- [Development Status](#development-status)
- [Contributing](#contributing)
- [Documentation](#documentation)
- [Support](#support--contact)

---

## Mission & Vision

### 🎯 Mission

**Radically simplify the entire lifecycle of Portuguese rental contracts with 100% NRAU compliance, AI assistance, and enterprise-grade security.**

### 🚀 Vision

A world where landlords, tenants, and legal professionals can generate, sign, and manage compliant rental contracts in minutes—not days—with complete confidence in legality and professionalism.

### 💡 Why RendaFacil?

The Portuguese rental market has four critical pain points we're solving:

1. **Complexity** — NRAU regulations are dense and confusing; most landlords use outdated templates
2. **Inefficiency** — Contract generation takes days; multiple rounds of legal review
3. **Non-Compliance** — Illegal clauses lead to contract voidance and legal liability
4. **Distrust** — Tenants fear exploitation; landlords fear legal loopholes

RendaFacil eliminates all four through **AI-assisted generation, compliance validation, qualified digital signatures, and instant document delivery**.

---

## Quick Facts

| Fact | Details |
|------|---------|
| **Status** | 🚧 Active Development (Beta Phase) |
| **Current Version** | 0.3.0-beta |
| **Tech Stack** | Next.js 16, React 18, TypeScript, Tailwind CSS, Supabase |
| **Database** | PostgreSQL (Supabase managed) |
| **Deployment** | Vercel (frontend), Supabase Cloud (backend) |
| **Target Users** | Landlords, Tenants, Legal Professionals |
| **Primary Market** | Portugal (NRAU focused) |
| **License** | Proprietary (Commercial) |
| **Team** | Solo development with AI assistance |

## 📚 Critical Documents

Before coding, read these files in order:

1. **`docs/RendaFacil Bible.md`** - Strategic Vision & Business Blueprint (The "Bible")
2. **`docs/README.md`** - Technical Blueprint & Architecture
3. **`docs/DESIGN.md`** - Design System & UI Kit (Our Single Source of Truth)
4. **`supabase/migrations/00001_initial_schema.sql`** - Database schema

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn
- A Supabase account (free tier is fine for development)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the database to be provisioned (2-3 minutes)
3. Go to **Project Settings > API** and copy:
   - Project URL
   - `anon` public key
   - `service_role` secret key (keep this secure!)

### Step 3: Configure Environment Variables

1. Copy the example file:
```bash
cp .env.example .env.local
```

2. Edit `.env.local` and add your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
```

### Step 4: Run Database Migrations

You have two options:

**Option A: Using Supabase Dashboard (Easiest for MVP)**
1. Go to your Supabase project dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy the entire contents of `supabase/migrations/00001_initial_schema.sql`
5. Paste it into the SQL editor
6. Click **Run** (or press Cmd/Ctrl + Enter)

**Option B: Using Supabase CLI (Recommended for Production)**
```bash
# Install Supabase CLI
npm install supabase --save-dev

# Link to your project
npx supabase link --project-ref your-project-ref

# Push migrations
npx supabase db push
```

### Step 5: Generate Database Types (Optional but Recommended)

This creates TypeScript types from your database schema:

```bash
npx supabase gen types typescript --project-id your-project-id --schema public > src/types/database.types.ts
```

### Step 6: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login) to see the login page!

## 📁 Project Structure

```
├── docs/                    # Project documentation
│   ├── README.md           # Technical Blueprint
│   ├── RendaFacil Bible.md # Strategic Vision
│   ├── DESIGN.md           # Design System (SOURCE OF TRUTH)
│   └── DESIGN PROMPT.md    # Initial design brief
├── supabase/
│   └── migrations/         # Database migrations
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── login/         # Login page
│   │   ├── layout.tsx     # Root layout
│   │   └── globals.css    # Global styles
│   ├── lib/
│   │   └── supabase/      # Supabase client config
│   └── types/             # TypeScript type definitions
├── .env.example           # Environment variables template
├── package.json
├── tailwind.config.ts     # Design system tokens
└── tsconfig.json
```

## 🎨 Design System Quick Reference

Our design follows the **"Azulejo" (Portuguese tile) metaphor** - modular, structured, and precise.

### Core Colors
- **Primary (Teal)**: `#007788` - Institutional trust, structure
- **Accent (Green)**: `#00B066` - CTAs, growth, "Fácil"
- **Premium (Gold)**: `#B8860B` - Premium features

### Typography
- **Font**: Inter (loaded from Google Fonts)
- **Spacing**: 8-point system (8px, 16px, 24px, 32px, etc.)

### Components
- Use `<Card>` components (white bg, light border) as the main container - this is our "tile"
- Primary buttons use `bg-accent-cta` (Green)
- Icons must be **solid/bold**, never thin-line

## 🔐 Authentication Flow

The login page (`/login`) is now set up with:
- Email/password authentication via Supabase Auth
- Responsive 2-column layout (Teal branding + White form)
- Full design system compliance

After login, users are redirected to `/dashboard` (to be built next).

## 📋 Next Steps

### Immediate Next Tasks:
1. ✅ **Supabase client configured**
2. ✅ **Login page created**
3. ✅ **Dashboard page** (Main app view with contracts list)
4. ✅ **Register page** (User signup flow)
5. ✅ **Contract creation quiz** (The "AI" expert system workflow)

### Phase 1 MVP Features:
- [x] User registration & authentication
- [x] Contract creation "Guided Questionnaire"
- [x] NIF/IBAN validation (Edge Functions)
- [x] Legal Expert System (Edge Function)
- [x] PDF generation
- [x] DocuSign integration (QES signing)
- [ ] Manual AT registration (Modelo 2 PDF generation)
- [x] Basic dashboard

## 🐛 Troubleshooting

### "Cannot find module" errors
Run `npm install` to install all dependencies.

### Database connection errors
1. Check your `.env.local` file has the correct Supabase credentials
2. Ensure your Supabase project is active
3. Verify the migrations have been applied

### Styling not working
1. Ensure `tailwind.config.ts` is present
2. Verify `globals.css` imports are correct
3. Restart the dev server

## 📖 Development Guidelines

### Branching Strategy
- `main` - Production branch (protected)
- `develop` - Primary development branch
- `feat/*` - Feature branches (e.g., `feat/dashboard`)
- `fix/*` - Bug fixes

### Code Style
```bash
# Run linter
npm run lint

# Format code
npm run format

# Type check
npm run type-check
```

### Commit Conventions
- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation updates
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests

## 🎯 Core Features

| Feature | Status | Description | Target Release |
|---------|--------|-------------|-----------------|
| **User Authentication** | ✅ Complete | Email/password login & registration | v0.1.0 |
| **Dashboard** | ✅ Complete | Contract list, quick actions, user profile | v0.2.0 |
| **Wizard: Parties** | ✅ Complete | Landlord/tenant input with NIF validation | v0.2.0 |
| **Wizard: Property** | ✅ Complete | Address, type, rental details | v0.3.0 |
| **Wizard: Terms** | ✅ Complete | Duration, rent amount, deposits, clauses | v0.3.0 |
| **Wizard: Review** | ✅ Complete | Final preview, edit mode, generate PDF | v0.3.0 |
| **PDF Generation** | ✅ Complete | Compliant NRAU contract PDF | v0.4.0 |
| **Digital Signatures** | ✅ Complete | QES integration (DocuSign/similar) | v0.5.0 |
| **Admin Dashboard** | 📋 Planned | User analytics, audit logs, support | v0.6.0 |
| **Multi-language** | ✅ Complete | EN/PT switcher (i18n ready) | v0.2.0+ |
| **Dark Mode** | ✅ Complete | System preference detection + toggle | v0.1.0 |
| **Mobile Responsive** | ✅ Complete | Tailwind breakpoints across all pages | v0.1.0 |
| **NRAU Validation** | 📋 Planned | Automatic compliance check | v0.4.0 |
| **Draft Persistence** | ✅ Complete | Auto-save contracts as drafts | v0.2.0 |
| **Contract History** | 📋 Planned | List signed, pending, archived contracts | v0.3.0 |

**Legend**: ✅ Complete | 🔄 In Progress | 📋 Planned | ⏸️ On Hold

## 🏗️ Technology Stack

### Frontend

| Layer | Technology | Purpose | Version |
|-------|-----------|---------|---------|
| **Framework** | Next.js | App Router, SSR, API routes | 16.0.0 |
| **Runtime** | React | Component library | 18.3.1 |
| **Language** | TypeScript | Type safety | 5.3.3 |
| **Styling** | Tailwind CSS | Utility-first CSS | 3.4.0 |
| **UI Components** | shadcn/ui + custom | Accessible, consistent | - |
| **Forms** | react-hook-form | Efficient form handling | 7.53.0 |
| **Validation** | Zod | Schema validation | 3.23.8 |
| **i18n** | Custom AppContext | Multi-language support | - |
| **HTTP Client** | Supabase JS SDK | API & real-time | 2.38.5 |

### Backend

| Layer | Technology | Purpose | Details |
|-------|-----------|---------|---------|
| **Database** | PostgreSQL | Relational data store | Supabase managed |
| **Auth Provider** | Supabase Auth | User authentication | JWT-based |
| **RLS** | PostgreSQL Policies | Row-level security | Automatic enforcement |
| **API** | Supabase REST API | Backend API calls | Auto-generated from schema |
| **Real-time** | Supabase Realtime | Live data subscriptions | WebSocket-based |
| **Storage** | Supabase Storage | File uploads/storage | S3-compatible |
| **Functions** | Edge Functions (planned) | Serverless compute | For complex logic |

### Development Tools

| Category | Tool | Purpose | Version |
|----------|------|---------|---------|
| **Package Manager** | npm | Dependency management | 10.0+ |
| **Linter** | ESLint | Code quality | 8.54.0 |
| **Formatter** | Prettier | Code formatting | 3.1.1 |
| **Type Checker** | TypeScript | Static type checking | 5.3.3 |
| **Build Tool** | Turbopack | Fast bundling | Integrated in Next.js 16 |
| **Database CLI** | Supabase CLI | Migrations, local dev | 1.88+ |

### Deployment

| Layer | Platform | Details | Cost |
|-------|----------|---------|------|
| **Frontend** | Vercel | Optimized for Next.js, auto-deploy from GitHub | $20/mo (Pro) or free (Hobby) |
| **Backend** | Supabase Cloud | PostgreSQL + Auth + Real-time | $25/mo (Pro) or free (Free tier) |
| **DNS** | Cloudflare | Domain routing, DDoS protection | Free |
| **CDN** | Vercel + Supabase Edge | Automatic for all assets | Included |
| **Email** | Sendgrid (planned) | Transactional emails | Pay-per-send |

## 📊 Development Status

### Phase 1: Foundation ✅ Complete
**Objective**: User authentication & design system foundation  
**Duration**: Weeks 1-2  
**Completion**: 100%

- ✅ Project scaffolding with Next.js 16 + TypeScript
- ✅ Supabase integration (Auth, Database, Realtime)
- ✅ Design system (Azulejo theme, Tailwind tokens)
- ✅ Login & Register pages
- ✅ Authentication flow

### Phase 2: MVP Contract Wizard ✅ Complete
**Objective**: Complete 4-step contract creation wizard with draft persistence  
**Duration**: Weeks 3-4  
**Completion**: 100%

- ✅ Wizard scaffolding (4-step structure)
- ✅ Step 1: Parties form (landlord/tenant, NIF validation)
- ✅ Draft auto-save to database
- ✅ Step 2: Property details form
- ✅ Step 3: Rental terms form
- ✅ Step 4: Review & PDF generation

### Phase 3: Legal Compliance (Beta) 🚧 In Progress
**Objective**: NRAU validation, AI-assisted clause review  
**Duration**: Weeks 5-6  
**Status**: Active

- 📋 NRAU regulation validator (Edge Function)
- 📋 AI-assisted clause review
- 📋 Automatic compliance warnings
- 📋 Legal template library

### Phase 4: Digital Signatures ✅ Complete
**Objective**: QES integration, DocuSign/similar workflow  
**Duration**: Weeks 7-8  
**Status**: Complete

- ✅ OpenSign integration
- ✅ Signature workflow UI
- ✅ Signed document archive

### Phase 5: Polish & Launch 📋 Planned
**Objective**: Beta testing, performance optimization, launch  
**Duration**: Weeks 9-10  
**Status**: Backlog

- 📋 Performance optimization
- 📋 Security audit
- 📋 Beta user feedback loop
- 📋 Public launch (v1.0.0)

**Current Sprint**: Phase 3 (Legal Compliance & Trust)
**Next Milestone**: Bible Integration (Trust & Branding)

## 🤝 Contributing

We welcome contributions! Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) for detailed guidelines on:

- **Development workflow** — Branching, commits, PRs
- **Code standards** — TypeScript strict mode, component structure, naming conventions
- **Testing** — Unit tests, integration tests (framework TBD)
- **Documentation** — Keep docs updated alongside code
- **Performance** — No console.log, optimize re-renders, minimize bundle size
- **Security** — No secrets in code, validate all inputs, report vulnerabilities responsibly

### Quick Contribution Steps

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Make your changes and commit: `git commit -m "feat: description"`
4. Run quality checks: `npm run lint && npm run type-check && npm run build`
5. Create a Pull Request with description
6. Wait for review and approval
7. Merge and celebrate! 🎉

## 📚 Documentation

All project documentation is centralized in the `docs/` folder and organized by use case:


**Start Here**: Read `docs/INDEX.md` for guided navigation.

## 🆘 Support & Contact

### For Developers

- **Questions**: Check [`docs/GLOSSARY_AND_FAQ.md`](./docs/GLOSSARY_AND_FAQ.md)
- **Architecture**: See [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- **Getting Started**: See [`QUICK_START.md`](./QUICK_START.md)
- **Contributing**: See [`CONTRIBUTING.md`](./CONTRIBUTING.md)

### For Stakeholders

- **Product Status**: See "Development Status" section above
- **Roadmap**: See "Core Features" table above
- **Questions**: Refer to [`docs/GLOSSARY_AND_FAQ.md`](./docs/GLOSSARY_AND_FAQ.md) (User & Technical sections)

### For Support Issues

1. Check existing GitHub Issues
2. Search the FAQ
3. Create a new issue with:
   - Clear description of the problem
   - Steps to reproduce
   - Expected vs. actual behavior
   - Browser/OS information

---

## 🚀 Project Status
**Status:** 🟢 **Launch Ready** (v1.0.0)
**Last Update:** December 9, 2025

Renda Fácil is a production-ready Next.js application for automated Portuguese rental contract generation, featuring digital signatures, AI assistance, and Stripe payments.

## 🔗 Quick Links
- **Staging URL:** [rendafacil-beta.vercel.app](https://rendafacil-beta.vercel.app)
- **Live URL:** [rendafacil.pt](https://rendafacil.pt) (Pending DNS)
- **Support:** [+351 920 829 269](https://wa.me/351920829269)
**Ready to get started?** → See [`QUICK_START.md`](./QUICK_START.md)  
**Want to contribute?** → See [`CONTRIBUTING.md`](./CONTRIBUTING.md)  
**Need documentation?** → See [`docs/INDEX.md`](./docs/INDEX.md)

---
updated: 2025-11-21
summary: Implemented PDF generation, expanded wizard forms, fixed build errors, updated Supabase types, and completed final build.
---
# Documentation Organization Guide

> **Purpose**: Explain the file structure and organization strategy for RendaFacil documentation
> **Audience**: Developers, Documentation maintainers
> **Last Updated**: 2025-10-28
> **Status**: Published

---

## Overview

RendaFacil documentation is organized into **two main layers**:

1. **Root Level** — Essential, frequently-accessed docs for quick discovery
2. **`docs/` Folder** — Detailed, archived, and operational docs

This two-layer approach ensures:
- ✅ New users find critical info quickly (README, QUICK_START, CONTRIBUTING)
- ✅ Developers can drill down for details (architectural reviews, implementation logs)
- ✅ Historical records are preserved and organized (session logs, dated entries)

---

## Root Level Documentation

**Location**: Project root (`/`)  
**Purpose**: Quick access, high discoverability  
**When to keep files here**: Essential for onboarding or daily development

### Core Essential Docs

| File | Purpose | Keep at Root? | Why |
|------|---------|---------------|-----|
| `README.md` | Project overview, features, tech stack | ✅ YES | First file users read |
| `CONTRIBUTING.md` | Development workflow, code standards | ✅ YES | Required for contributors |
| `ARCHITECTURE.md` | System design and layers | ✅ YES | Frequent reference |
| `QUICK_START.md` | 5-minute setup guide | ✅ YES | Entry point for developers |
| `GETTING_STARTED.md` | Detailed environment setup | ✅ YES | Referenced during onboarding |
| `SUPABASE_SETUP.md` | Database config | ✅ YES | Needed for dev environment |
| `PROGRESS.md` | Project-wide progress tracking | ✅ YES | Stakeholder visibility |
| `TODO.md` | Master task backlog | ✅ YES | Active task reference |

---

## Docs Folder Documentation

**Location**: `docs/` subfolder  
**Purpose**: Detailed reference, archives, implementation history  
**When to move files here**: Operational, dated, or detailed documentation

### Organizational Categories

#### 🎯 Standards & References (Reusable)

Established standards and resources used across the project:

| File | Purpose | Audience |
|------|---------|----------|
| `DOCS_STYLE_GUIDE.md` | Documentation writing standards (S+ tier) | Docs maintainers, all writers |
| `GLOSSARY_AND_FAQ.md` | 55+ terms, 30+ Q&A pairs | Everyone (devs, users, support) |

**Why in docs/**: Reference materials; infrequently updated; support multiple audiences

#### 📋 Status & Session Tracking (Dated)

Session summaries, feature checklists, and dated entries:

| File | Purpose | Audience |
|------|---------|----------|
| `READY_TO_USE.md` | Feature status checklist | QA, Project managers |
| `SESSION_SUMMARY.md` | Latest session summary | Developers |
| `DEVELOPMENT_LOG_ENTRY_2025-10-28.md` | Dated log entry (template: `_YYYY-MM-DD.md`) | Developers |

**Why in docs/**: Dated/archived; historical record; replaced by newer entries over time

#### 🔨 Core Implementation Docs (Working Reference)

Recent implementation details and architectural decisions:

| File | Purpose | Audience |
|------|---------|----------|
| `IMPLEMENTATION_SUMMARY_2025-10-28.md` | Latest work (what, why, how) | Active developers |
| `DEVELOPMENT_LOG.md` | Full session history | Developers doing deep dives |
| `ARCHITECTURE_REVIEW_2025-10-26.md` | Current vs. target state | Architects, Senior devs |
| `ADR/0001-layering-and-feature-slices.md` | Architectural decision record | Team leads |

**Why in docs/**: Historical value; detailed reference; not needed daily

#### 🎨 Design & UI (System of Record)

Design system and UI specifications:

| File | Purpose | Audience |
|------|---------|----------|
| `DESIGN.md` | Complete design system (colors, components) | Designers, Frontend devs |
| `DESIGN PROMPT.md` | Original design brief | Designers, Product |
| `UI_POLISH_UPDATE.md` | Recent UI improvements | Frontend developers |

**Why in docs/**: Detailed reference; rarely changes; kept for historical context

#### 🛠️ Setup & Testing (Procedural)

Setup instructions and testing guides:

| File | Purpose | Audience |
|------|---------|----------|
| `CREATE_TEST_USER.md` | Create test users in Supabase | QA, Testers |
| `FIRST STEP.md` | First development steps | New developers |
| `README.md` (local) | Local docs readme | Quick reference |

**Why in docs/**: Specialized; procedural; not needed by all developers

#### 📊 Archived & Historical

Past progress and planning documents:

| File | Purpose | Archive Date |
|------|---------|--------------|
| `PROGRESS_LOG_2025-10-26.md` | Session snapshot from Oct 26 | 2025-10-26 |

**Why archived**: Superseded by newer entries; kept for historical record

#### 📄 Strategic Documents

PDFs and strategic planning (if present):

| File | Purpose | Audience |
|------|---------|----------|
| `*.pdf` files | Vision, technical blueprints, designs | Stakeholders, Architects |

---

## Decision Tree: Where Does This Doc Go?

Use this flowchart to decide where to place documentation:

```
Is this a README, CONTRIBUTING, or setup guide?
    ├─ YES → Keep at ROOT level
    │
Is this required for daily development?
    ├─ YES (ARCHITECTURE.md) → Keep at ROOT level
    │
Is this a dated/archived session entry?
    ├─ YES → Move to docs/
    │
Is this a feature checklist or status report?
    ├─ YES → Move to docs/
    │
Is this a detailed architectural decision or implementation log?
    ├─ YES → Move to docs/
    │
Is this a design system or UI specification?
    ├─ YES → Move to docs/
    │
Otherwise → Discuss with team
```

---

## File Naming Conventions

### Root Level Files
- **No prefix** (just name)
- Examples: `README.md`, `CONTRIBUTING.md`, `ARCHITECTURE.md`

### Docs Folder Files

**Dated entries (archived sessions):**
```
DEVELOPMENT_LOG_ENTRY_YYYY-MM-DD.md
PROGRESS_LOG_YYYY-MM-DD.md
SESSION_SUMMARY_YYYY-MM-DD.md
IMPLEMENTATION_SUMMARY_YYYY-MM-DD.md
```

**Review & Assessment documents:**
```
ARCHITECTURE_REVIEW_YYYY-MM-DD.md
UI_POLISH_UPDATE_YYYY-MM-DD.md
```

**Permanent reference docs:**
```
GLOSSARY_AND_FAQ.md
DOCS_STYLE_GUIDE.md
DESIGN.md
DESIGN_PROMPT.md
CREATE_TEST_USER.md
FIRST_STEP.md
```

**Decision records:**
```
ADR/0001-<decision-name>.md
ADR/0002-<decision-name>.md
```

---

## Current Structure (Oct 28, 2025)

### Root Level (8 files)
- `ARCHITECTURE.md` — System design
- `CONTRIBUTING.md` — Development guidelines
- `GETTING_STARTED.md` — Setup instructions
- `PROGRESS.md` — Project progress
- `QUICK_START.md` — 5-minute start
- `README.md` — Project overview (S+ tier)
- `SUPABASE_SETUP.md` — Database setup
- `TODO.md` — Task backlog

### Docs Folder (16 files)

**Standards** (2):
- `DOCS_STYLE_GUIDE.md`
- `GLOSSARY_AND_FAQ.md`

**Status Tracking** (3):
- `READY_TO_USE.md`
- `SESSION_SUMMARY.md`
- `DEVELOPMENT_LOG_ENTRY_2025-10-28.md`

**Implementation** (4):
- `IMPLEMENTATION_SUMMARY_2025-10-28.md`
- `DEVELOPMENT_LOG.md`
- `ARCHITECTURE_REVIEW_2025-10-26.md`
- `ADR/0001-layering-and-feature-slices.md`

**Design** (3):
- `DESIGN.md`
- `DESIGN PROMPT.md`
- `UI_POLISH_UPDATE.md`

**Setup & Testing** (3):
- `CREATE_TEST_USER.md`
- `FIRST STEP.md`
- `README.md` (local)

**Archive** (1):
- `PROGRESS_LOG_2025-10-26.md`

---

## How to Add New Documentation

### Adding a New Feature Doc (goes to root)

1. Create file at root: `FEATURE_NAME.md`
2. Add link to `INDEX.md` and `README.md`
3. Use template from `DOCS_STYLE_GUIDE.md`
4. Run links check: Verify all cross-references work

### Adding a Session Log (goes to docs/)

1. Create dated file: `docs/DEVELOPMENT_LOG_ENTRY_YYYY-MM-DD.md`
2. Link from `docs/DEVELOPMENT_LOG.md`
3. Update `docs/INDEX.md` if it's a major work entry
4. Archive replaces previous dated entry

### Adding a Design Doc (goes to docs/)

1. Create file: `docs/DESIGN_SOMETHING.md`
2. Link from `docs/DESIGN.md` and `docs/INDEX.md`
3. Add to root `README.md` if it affects users

### Adding an ADR (goes to docs/ADR/)

1. Create file: `docs/ADR/000X-decision-name.md`
2. Increment number from previous ADR
3. Link from `docs/ARCHITECTURE_REVIEW_*.md` and `docs/INDEX.md`

---

## Maintenance Schedule

### Weekly
- [ ] Update `PROGRESS.md` (project-level progress)
- [ ] Check `TODO.md` is current

### Per Session
- [ ] Create `DEVELOPMENT_LOG_ENTRY_YYYY-MM-DD.md` at session end
- [ ] Update `IMPLEMENTATION_SUMMARY_*.md` if major features done

### Per Sprint
- [ ] Review all cross-links in `docs/INDEX.md`
- [ ] Update feature checklist (`docs/READY_TO_USE.md`)
- [ ] Review and reorganize files if needed

### Quarterly
- [ ] Audit all documentation files
- [ ] Remove outdated/incorrect information
- [ ] Archive old dated entries (e.g., logs older than 3 months)
- [ ] Update `docs/GLOSSARY_AND_FAQ.md` with new terms

---

## Quick Reference: File Locations

```
📦 RendaFacil/
│
├── 📄 README.md                      # START HERE
├── 📄 CONTRIBUTING.md                # Developer guide
├── 📄 ARCHITECTURE.md                # System design
├── 📄 QUICK_START.md                 # 5-min setup
├── 📄 GETTING_STARTED.md             # Detailed setup
├── 📄 SUPABASE_SETUP.md              # Database setup
├── 📄 PROGRESS.md                    # Project status
├── 📄 TODO.md                        # Task list
│
└── 📁 docs/
    ├── 📄 INDEX.md                   # Docs navigation hub
    ├── 📄 GLOSSARY_AND_FAQ.md        # Reference
    ├── 📄 DOCS_STYLE_GUIDE.md        # Writing standards
    ├── 📄 READY_TO_USE.md            # Feature checklist
    ├── 📄 SESSION_SUMMARY.md         # Latest session
    ├── 📄 DEVELOPMENT_LOG_ENTRY_2025-10-28.md
    ├── 📄 IMPLEMENTATION_SUMMARY_2025-10-28.md
    ├── 📄 DEVELOPMENT_LOG.md
    ├── 📄 ARCHITECTURE_REVIEW_2025-10-26.md
    ├── 📁 ADR/
    │   └── 📄 0001-layering-and-feature-slices.md
    ├── 📄 DESIGN.md
    ├── 📄 DESIGN_PROMPT.md
    ├── 📄 UI_POLISH_UPDATE.md
    ├── 📄 CREATE_TEST_USER.md
    ├── 📄 FIRST_STEP.md
    └── 📄 PROGRESS_LOG_2025-10-26.md (archive)
```

---

**Last Updated**: 2025-10-28  
**Related**: [`docs/INDEX.md`](./INDEX.md), [`docs/DOCS_STYLE_GUIDE.md`](./DOCS_STYLE_GUIDE.md), [`README.md`](../README.md)

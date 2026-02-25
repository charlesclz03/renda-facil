---
updated: 2025-11-21
summary: Implemented PDF generation, expanded wizard forms, fixed build errors, updated Supabase types, and completed final build.
---
# RendaFacil Documentation Style Guide

This guide defines the S+ tier standard for all RendaFacil documentation. Follow these principles to maintain consistency, clarity, and professionalism across all docs.

---

## 📋 Table of Contents

1. [Document Structure](#document-structure)
2. [Formatting Standards](#formatting-standards)
3. [Writing Tone & Style](#writing-tone--style)
4. [Code Examples](#code-examples)
5. [Visual Elements](#visual-elements)
6. [Cross-References & Links](#cross-references--links)
7. [Document Maintenance](#document-maintenance)
8. [Quality Checklist](#quality-checklist)

---

## Document Structure

### Every major doc should follow this template:

```markdown
# [Document Title]

> **Purpose**: One-liner describing why this doc exists and who should read it.
> **Audience**: Primary audience (e.g., "Frontend developers, Designers")
> **Last Updated**: Date (YYYY-MM-DD)
> **Status**: [Draft | Review | Published | Archived]

## Table of Contents
- [Section 1](#section-1)
- [Section 2](#section-2)
- ... (auto-generate if > 5 sections)

## Quick Summary
2-3 paragraph executive summary of key points.

## [Main Sections]
...

## 📚 Related Documents
- [`file.md`](./path) - Description of relationship

## FAQ
- **Q: Common question?**
  A: Answer with context

---
**Document Owner**: [Role]  
**Review Schedule**: Every [time period] or when [trigger]
```

### Section Hierarchy

- `# Title` — Document title (exactly one per file)
- `## Section` — Major sections (2-4 per doc)
- `### Subsection` — Details under section (2-5 per section)
- `#### Detail` — Specific guidance (as needed, sparingly)

---

## Formatting Standards

### Headings & Structure
- Use `#` for document title only
- Use `##` for major sections
- Use `###` for subsections
- Use `####` for sub-subsections (avoid going deeper)
- **Maximum nesting: 4 levels**

### Text Formatting

| Purpose | Markdown | Example |
|---------|----------|---------|
| **Bold** (emphasis) | `**text**` | **important** |
| *Italic* (reference) | `*text*` | *src/app/page.tsx* |
| `Code` (inline) | `` `code` `` | `` `npm run dev` `` |
| **File paths** | `` `path/to/file` `` | `` `src/components/Button.tsx` `` |
| **Code blocks** | ` ```lang ` | See [Code Examples](#code-examples) |
| [Links](/#) | `[text](url)` | `[docs](./docs)` |

### Lists

**Use bullet points (`-`) for unordered lists:**
```markdown
- Item one
- Item two
  - Nested item
  - Another nested
- Item three
```

**Use numbered lists (`1.`) for sequences:**
```markdown
1. First step
2. Second step
3. Final step
```

### Tables

Use markdown tables for structured data:
```markdown
| Column 1 | Column 2 | Status |
|----------|----------|--------|
| Item A   | Value X  | ✅     |
| Item B   | Value Y  | 🔄     |
| Item C   | Value Z  | ❌     |
```

---

## Writing Tone & Style

### General Principles

| Principle | ✅ Do | ❌ Don't |
|-----------|-------|---------|
| **Clarity** | Use simple, direct language | Use jargon without explanation |
| **Completeness** | Cover "what", "why", and "how" | Assume reader knows context |
| **Specificity** | Include examples and details | Use vague abstractions |
| **Friendliness** | Address reader as "you" | Use passive voice exclusively |
| **Precision** | Define terms on first use | Introduce undefined acronyms |
| **Actionability** | Include next steps and commands | End with "and then..." |

### Writing Examples

**❌ Bad (unclear, passive):**
> The application should be initialized using the command that is executed in the terminal.

**✅ Good (clear, active, specific):**
> To start the application, run `npm run dev` in your terminal. The server will start on `http://localhost:3000`.

---

### Tone Guidelines

- **Be helpful, not condescending** — Assume reader is intelligent but may not know this specific system
- **Be encouraging** — "Let's build…" rather than "You must…"
- **Be professional** — Avoid slang, but remain approachable
- **Be precise** — "Should" vs "must" vs "may" — each has a meaning
- **Be consistent** — Pick one voice and stick with it

### Key Phrases

| Goal | Phrase |
|------|--------|
| **Requirement** | "You must…" or "Required: …" |
| **Recommendation** | "We recommend…" or "Best practice: …" |
| **Option** | "You can optionally…" or "Optional: …" |
| **Next Step** | "Next, run…" or "To proceed, …" |
| **Warning** | "⚠️ Important:" or "🚨 Warning:" |
| **Tip** | "💡 Tip:" or "Pro tip: …" |

---

## Code Examples

### Structure of Code Examples

Every code example should include:
1. **Context** — What this code does and why
2. **Example** — The actual code
3. **Explanation** — Key lines explained (if complex)
4. **Next Step** — What to do with this code

### Example Template

```markdown
To start the development server, run:

\`\`\`bash
npm run dev
\`\`\`

This command:
- Starts the Next.js development server
- Enables hot module reloading (HMR)
- Makes the app available at \`http://localhost:3000\`

Next, open your browser and navigate to the URL shown in the terminal.
```

### Language Tags (for syntax highlighting)

- `bash` — Shell commands
- `typescript` or `ts` — TypeScript code
- `javascript` or `js` — JavaScript code
- `json` — JSON files
- `sql` — SQL queries
- `tsx` — React TypeScript components
- `css` — CSS stylesheets
- `env` — Environment variables
- `yaml` or `yml` — YAML config

### Multi-Step Examples

For sequences of commands:

```bash
# Step 1: Install dependencies
npm install

# Step 2: Set up environment
cp .env.example .env.local

# Step 3: Start development
npm run dev
```

### File Contents

When showing file contents:

````markdown
**File**: `src/config/env.ts`

```typescript
export const ENV = {
  SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
} as const;
```
````

---

## Visual Elements

### Emojis (Use Sparingly & Consistently)

| Category | Emoji | Use Case |
|----------|-------|----------|
| **Status** | ✅ | Complete, working, verified |
| | 🔄 | In progress, pending |
| | ❌ | Not done, broken, unavailable |
| **Actions** | ➡️ | Points to next step |
| | 🔗 | Link or connection |
| | 📄 | Document, file |
| **Callouts** | ⚠️ | Warning, caution |
| | 💡 | Tip, insight, idea |
| | 🚨 | Critical issue, stop here |
| | ℹ️ | Information, note |
| **Progress** | 🚀 | Launch, deployment |
| | 🏗️ | Under construction, building |
| | 🎯 | Goal, target, milestone |

**Rule**: Use 1-2 emojis per section header, not inline in paragraphs.

### Diagrams & ASCII Art

For flowcharts, use simple ASCII or reference external files:

```
┌─────────────┐
│   Start     │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Process    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   End       │
└─────────────┘
```

### Call-out Boxes

Use `> ` for important notes:

```markdown
> **Important**: This action cannot be undone. Make sure you have a backup.

> **Tip**: Use keyboard shortcuts to speed up your workflow.

> **⚠️ Warning**: This will delete all data in the database.
```

---

## Cross-References & Links

### Internal Links (within docs/)

```markdown
[ADR Index](./ADR/) — Link to folder
[Architecture Review](./ARCHITECTURE_REVIEW_2025-10-26.md) — Link to file
[Setup section](#setup) — Link to section within same file
```

### Root-Level References

```markdown
[Root README](../README.md)
[Source code](../src/app/page.tsx)
[SQL migrations](../supabase/migrations/)
```

### External Links

```markdown
[Next.js Documentation](https://nextjs.org/docs)
[Supabase Docs](https://supabase.com/docs)
```

### Link Guidelines

- Always provide **descriptive link text**, not "click here" or URLs
- Use **relative paths** for internal links (easier to move docs)
- Ensure links are **current** (audit quarterly)
- For frequently linked items, add them to `docs/INDEX.md`

---

## Document Maintenance

### Update Schedule

| Document Type | Update Frequency | Trigger |
|---------------|------------------|---------|
| Implementation Summary | Every sprint | Feature complete, bugs fixed |
| Development Log | Weekly | Major progress or resolved issue |
| DESIGN.md | When design changes | Design decision made |
| Architecture | Every major refactor | New architectural decision (ADR) |
| README | When scope changes | Feature added, tech changed |
| API Docs | Real-time | Endpoint changes |
| Quick Start | When setup process changes | New dependency, config change |

### Version Control for Docs

- Include **"Last Updated"** date in every document header
- Use **dated filenames** for versioned docs (e.g., `IMPLEMENTATION_SUMMARY_2025-10-28.md`)
- Keep **previous versions** in docs/ for historical reference
- Use **git history** for detailed change tracking

### Archival

- Move outdated docs to `docs/ARCHIVE/` folder
- Keep a `docs/ARCHIVE/INDEX.md` linking archived files with retirement dates
- Archive docs that are > 6 months old and superseded

---

## Quality Checklist

Use this checklist before publishing any documentation:

### Content Quality
- [ ] **Purpose is clear** — Reader knows why they're reading this
- [ ] **Audience is defined** — Who is this for?
- [ ] **Examples are complete** — All code blocks are runnable
- [ ] **Steps are sequential** — Reader can follow without backtracking
- [ ] **Edge cases are noted** — "If X, then do Y instead"
- [ ] **Terms are defined** — First use of every specialized term explained
- [ ] **No assumptions** — Doesn't assume knowledge of other docs

### Structure & Formatting
- [ ] **Headings are logical** — Hierarchy makes sense
- [ ] **Sections are scannable** — Reader can skim and find info
- [ ] **Lists are consistent** — Parallel structure (all verbs, all nouns, etc.)
- [ ] **Code is formatted** — Syntax highlighting, proper indentation
- [ ] **Tables are aligned** — Columns are clear
- [ ] **One idea per paragraph** — Avoid combining multiple concepts

### Links & References
- [ ] **All links are valid** — No broken links (test locally)
- [ ] **Related docs are linked** — Cross-references in place
- [ ] **External links are reliable** — Point to stable, official sources
- [ ] **INDEX.md is updated** — Doc is registered in central index

### Tone & Style
- [ ] **Tone is consistent** — Same voice throughout
- [ ] **Language is inclusive** — Accessible to diverse audience
- [ ] **No jargon without explanation** — Specialized terms are defined
- [ ] **Active voice** — Most sentences use active voice
- [ ] **Friendly & professional** — Not condescending or overly casual

### Final Check
- [ ] **Title matches content** — Header accurately describes content
- [ ] **TOC is accurate** — Table of contents matches sections
- [ ] **Metadata is current** — Last Updated, Status, Owner are right
- [ ] **README.md points here** — If relevant, linked from main docs
- [ ] **No typos or grammar errors** — Run spell-check before publishing

---

## Document Templates

### For Feature Documentation

```markdown
# [Feature Name]

> **Purpose**: What does this feature do? Who uses it?
> **Status**: [Draft | In Development | Ready to Use]
> **Related**: Link to related features or designs

## Overview

[1-2 paragraphs explaining the feature]

## How It Works

[Step-by-step explanation of the user flow]

## Configuration

[How to set it up, if needed]

## Examples

[Code examples or usage scenarios]

## Troubleshooting

[Common issues and solutions]

## Next Steps

[What comes next in development]
```

### For Technical Documentation

```markdown
# [Technical Component/System]

> **Purpose**: Why does this exist? How is it used internally?
> **Audience**: [Target technical audience]

## Architecture

[How this component fits into the larger system]

## Interface

[API, props, public methods]

## Implementation Details

[How it works internally]

## Examples

[Usage examples]

## Performance Considerations

[If relevant, describe optimizations]

## Testing

[How to test this component]
```

---

## Questions?

If something in this guide is unclear, or if you have a question about documentation standards:

1. Check the **[FAQ section](#faq)** in this document
2. Review **existing docs** for examples
3. Ask in **code comments** or **pull request discussions**

---

**Document Owner**: Tech Lead  
**Last Updated**: 2025-10-28  
**Review Schedule**: Quarterly or when new documentation patterns emerge  
**Status**: Published

---
updated: 2025-11-21
summary: Implemented PDF generation, expanded wizard forms, fixed build errors, updated Supabase types, and completed final build.
---
# Contributing to RendaFacil

> **Purpose**: Guide for developers contributing to RendaFacil; covers code standards, workflow, testing, and review process
> **Audience**: Developers, Code Reviewers, Maintainers
> **Last Updated**: 2025-10-28
> **Status**: Published

---

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Code Standards](#code-standards)
5. [Testing](#testing)
6. [Documentation](#documentation)
7. [Pull Request Process](#pull-request-process)
8. [Commit Conventions](#commit-conventions)
9. [Performance & Optimization](#performance--optimization)
10. [Troubleshooting](#troubleshooting)

---

## Code of Conduct

### We Expect

✅ **Professionalism** — Respectful communication; disagree constructively  
✅ **Inclusivity** — Welcome contributions from all backgrounds  
✅ **Accountability** — Own your mistakes; learn and improve  
✅ **Collaboration** — Help teammates succeed; share knowledge  

### We Do Not Tolerate

❌ Harassment, discrimination, or hostile behavior  
❌ Disrespect or condescension toward teammates  
❌ Deliberately introducing insecure code or vulnerabilities  

**Violations**: Report to team lead immediately.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 18+ installed
- [Git](https://git-scm.com) configured with SSH or HTTPS
- A [GitHub](https://github.com) or [GitLab](https://gitlab.com) account
- Access to the RendaFacil repository

### Initial Setup

```bash
# 1. Clone repository
git clone https://github.com/rendafacil/rendafacil.git
cd rendafacil

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env.local
# → Edit .env.local with Supabase credentials

# 4. Run database migrations
# → See SUPABASE_SETUP.md for instructions

# 5. Start development server
npm run dev

# 6. Verify setup works
# → Open http://localhost:3000 in browser
```

### Verify Your Setup

```bash
# Run all checks
npm run lint        # Linting
npm run format      # Code formatting
npm run type-check  # TypeScript compilation
npm run build       # Production build

# All commands should pass without errors
```

---

## Development Workflow

### 1️⃣ Create a Feature Branch

```bash
# Update main branch
git checkout main
git pull origin main

# Create feature branch
git checkout -b feat/my-feature

# Branch naming conventions:
# feat/feature-name    - New feature
# fix/bug-name         - Bug fix
# docs/doc-name        - Documentation
# refactor/name        - Code refactoring
# perf/optimization    - Performance improvement
# test/test-name       - Tests or test-related
```

### 2️⃣ Make Your Changes

```bash
# Edit files as needed
# Keep commits atomic (one logical change per commit)

# Check what changed
git status
git diff

# Stage changes
git add src/path/to/file.ts

# Commit with message (see Commit Conventions below)
git commit -m "feat: add new feature description"
```

### 3️⃣ Run Quality Checks

```bash
# Lint code
npm run lint

# Format code (auto-fixes style issues)
npm run format

# Type check
npm run type-check

# All must pass before pushing!
```

### 4️⃣ Push & Create Pull Request

```bash
# Push branch to remote
git push origin feat/my-feature

# Visit GitHub/GitLab and create Pull Request (PR)
# - Write descriptive title and description
# - Link related issues
# - Request reviewers
```

### 5️⃣ Code Review & Iteration

- ✅ Reviewers provide feedback
- 📝 Make requested changes
- 🔄 Push new commits (don't squash yet)
- ✅ Wait for approval

### 6️⃣ Merge

```bash
# After approval:
# 1. Squash commits (1 commit per feature)
# 2. Merge to main
# 3. Delete feature branch
```

---

## Code Standards

### TypeScript & Type Safety

**✅ Required:**

```typescript
// Always type function parameters and returns
function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// Type component props
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

// Use strict types, not `any`
const data: User[] = [];  // ✅ Good
const data: any[] = [];   // ❌ Avoid
```

**File naming:**
```
// Components: PascalCase
src/components/Button.tsx
src/components/UserProfile.tsx

// Files: camelCase
src/services/authService.ts
src/utils/validation.ts
src/hooks/useAuth.ts

// Directories: kebab-case
src/components/ui/
src/services/
```

### Component Structure

```typescript
// src/components/MyComponent.tsx

/**
 * MyComponent - Brief description
 * 
 * Usage:
 * <MyComponent title="Hello" onClick={handleClick} />
 */

interface MyComponentProps {
  title: string;
  onClick: () => void;
  disabled?: boolean;
}

export function MyComponent({ title, onClick, disabled }: MyComponentProps) {
  // Hooks first
  const [state, setState] = useState(false);
  const router = useRouter();
  
  // Event handlers
  const handleClick = () => {
    // ...
  };
  
  // Render
  return (
    <div>
      <h1>{title}</h1>
      <button onClick={handleClick} disabled={disabled}>
        Click me
      </button>
    </div>
  );
}
```

### React Best Practices

| ✅ Do | ❌ Don't |
|------|---------|
| Use functional components | Use class components (outdated) |
| Use hooks for state | Use `this.state` |
| Memoize expensive computations | Recalculate on every render |
| Extract components to avoid nesting | Nest components deeply |
| Use React.memo for perf | Skip performance optimization |
| Lift state up when needed | Prop drill unnecessarily |

### Import Organization

```typescript
// 1. External imports (standard library, npm packages)
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';

// 2. Internal imports (project files)
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { contractsService } from '@/services/contracts';
import type { Contract } from '@/types/database.types';

// 3. Styles
import styles from './MyComponent.module.css';
```

### Error Handling

```typescript
// ✅ Good: Specific error handling
try {
  const { data, error } = await contractsService.createContract(payload);
  if (error) throw new Error(error);
  setContracts([...contracts, data]);
} catch (error) {
  logger.error('Failed to create contract', error);
  setError('Could not create contract. Try again.');
}

// ❌ Bad: Silent failures
try {
  await contractsService.createContract(payload);
} catch (error) {
  // Oops, error silently ignored
}
```

---

## Testing

### Unit Tests (Planned)

```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test --watch

# Check coverage
npm run test --coverage
```

Test file structure:
```
src/services/contracts.test.ts
src/hooks/useContracts.test.ts
src/utils/validation.test.ts
```

### Testing Guidelines

**What to test:**
- ✅ Business logic (services, hooks)
- ✅ Edge cases and error conditions
- ✅ Complex component interactions
- ✅ Utility functions

**What NOT to test:**
- ❌ UI library components (Button, Card)
- ❌ Third-party libraries (Supabase, React)
- ❌ Simple pass-through components

### Example Test

```typescript
import { renderHook, act } from '@testing-library/react';
import { useContracts } from './useContracts';

describe('useContracts', () => {
  it('should load contracts on mount', async () => {
    const { result } = renderHook(() => useContracts());
    
    expect(result.current.loading).toBe(true);
    
    await act(async () => {
      await new Promise(r => setTimeout(r, 100));
    });
    
    expect(result.current.contracts).toHaveLength(0);
    expect(result.current.loading).toBe(false);
  });
});
```

---

## Documentation

### Update Documentation When:

- ✅ Adding a new feature
- ✅ Changing API/interface
- ✅ Fixing a bug (if it affects users)
- ✅ Refactoring code structure
- ✅ Updating dependencies

### Documentation Standards

**Every file should have:**
1. JSDoc comment explaining what it does
2. Example usage
3. Link to related documentation

```typescript
/**
 * Creates a new rental contract
 * 
 * @param data - Contract details (landlord, tenant, property, terms)
 * @returns Promise containing created contract or error
 * 
 * @example
 * const { data, error } = await contractsService.createContract({
 *   landlord_details: { fullName: 'John Doe', nif: '123456789' },
 *   tenant_details: { fullName: 'Jane Doe', nif: '987654321' },
 *   property_address: 'Rua da Maia, Lisboa',
 *   contract_type: 'residential'
 * });
 */
export async function createContract(data: ContractInsert) {
  // ...
}
```

### Update Documentation Files:

- **`README.md`** — If feature changes project scope
- **`docs/IMPLEMENTATION_SUMMARY_*.md`** — What you changed, when
- **`CONTRIBUTING.md`** — If contributing process changes
- **`docs/DESIGN.md`** — If UI changes
- **`docs/ADR/*.md`** — If architectural decision made

---

## Pull Request Process

### PR Title Format

```
[TYPE] Short description (max 50 chars)

Types: feat, fix, docs, refactor, perf, test, style, chore
```

Examples:
```
feat: add contract wizard step 2 (property details)
fix: resolve dark mode text visibility issue
docs: update contributing guidelines
refactor: simplify useContracts hook
perf: optimize contract list rendering
```

### PR Description Template

```markdown
## Description
Brief summary of changes.

## Type of Change
- [ ] New feature
- [ ] Bug fix
- [ ] Documentation update
- [ ] Refactoring
- [ ] Performance improvement

## Related Issues
Closes #123

## Changes Made
- Bullet 1
- Bullet 2
- Bullet 3

## Testing Done
How did you test this? What scenarios did you verify?

## Screenshots/Demo
Include if UI changes.

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-reviewed my changes
- [ ] Commented complex logic
- [ ] Updated documentation
- [ ] No new warnings generated
- [ ] Tests pass
```

### Review Process

1. **Automatic Checks**: CI/CD pipeline runs
   - ✅ `npm run lint`
   - ✅ `npm run type-check`
   - ✅ `npm run build`
   - ✅ Tests (when available)

2. **Manual Review**: Maintainers check:
   - ✅ Code quality and style
   - ✅ Logic and correctness
   - ✅ Performance implications
   - ✅ Documentation accuracy

3. **Approval**: Minimum 1 approval before merge

4. **Merge Strategy**: Squash commits before merging

---

## Commit Conventions

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Type:**
- `feat` — New feature
- `fix` — Bug fix
- `docs` — Documentation
- `style` — Code style (formatting, semicolons, etc.)
- `refactor` — Refactoring code
- `perf` — Performance improvement
- `test` — Adding tests
- `chore` — Build process, dependencies, etc.

**Scope** (optional):
- `auth` — Authentication feature
- `contracts` — Contracts feature
- `ui` — UI components
- `db` — Database changes
- `docs` — Documentation files

**Subject:**
- Imperative mood ("add" not "added")
- Lowercase, no period at end
- Max 50 characters

### Commit Message Examples

```bash
# Good
git commit -m "feat(contracts): add wizard step 2 for property details"
git commit -m "fix(ui): resolve dark mode text visibility"
git commit -m "docs: update contributing guidelines"
git commit -m "refactor(hooks): simplify useContracts implementation"

# Bad
git commit -m "Update stuff"
git commit -m "Fixed bug"
git commit -m "Add features and fix things"
git commit -m "wip"
```

### Multi-line Commits

```bash
git commit -m "feat(contracts): add wizard step 2

- Add PropertyForm component with address input
- Integrate with useContracts hook
- Add Portuguese translations
- Update DESIGN.md with new component specs

Closes #45"
```

---

## Performance & Optimization

### Performance Checklist

Before pushing, verify:

- [ ] **No console.log** statements left (use logger instead)
- [ ] **No unused imports** (ESLint catches these)
- [ ] **Components memoized** if they re-render unnecessarily
- [ ] **API calls minimized** (batch requests, cache results)
- [ ] **Image sizes optimized** (use Next.js `Image` component)
- [ ] **Bundle size** checked (no large libraries added)
- [ ] **Database queries** efficient (proper indexes, limit results)

### Common Performance Mistakes

| ❌ Bad | ✅ Good | Impact |
|-------|---------|--------|
| Inline functions in JSX | Define outside component | Prevents memoization |
| `Array.map()` without key | Add `key` prop | Breaks React rendering |
| Fetch in useEffect without deps | Specify dependencies | Infinite loops |
| All state in one `useState` | Separate state logically | Unnecessary re-renders |
| Inline styles | Use Tailwind classes | CSS not cached |

---

## Troubleshooting

### Common Issues & Solutions

**Q: `npm install` fails**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Q: TypeScript errors after changes**
```bash
# Regenerate database types
npm run gen:types

# Or check full errors
npm run type-check
```

**Q: Dev server not starting**
```bash
# Clear cache
rm -rf .next
npm run dev
```

**Q: Supabase connection errors**
```bash
# Check .env.local has correct credentials
# Verify Supabase project is active
# Test connection in browser console
```

**Q: Git merge conflicts**
```bash
# View conflicted files
git status

# Edit files, resolve conflicts manually
# Stage resolved files
git add resolved-file.ts

# Commit merge
git commit -m "merge: resolve conflicts"
```

### Getting Help

1. **Check** — [`docs/GLOSSARY_AND_FAQ.md`](./GLOSSARY_AND_FAQ.md)
2. **Search** — GitHub Issues
3. **Ask** — Team Slack/Discord
4. **Document** — Your solution for next person

---

## Additional Resources

- **[`docs/DESIGN.md`](./DESIGN.md)** — Design system details
- **[`docs/ARCHITECTURE.md`](../../ARCHITECTURE.md)** — Project architecture
- **[`docs/GLOSSARY_AND_FAQ.md`](./GLOSSARY_AND_FAQ.md)** — Terminology & FAQs
- **[`docs/DOCS_STYLE_GUIDE.md`](./DOCS_STYLE_GUIDE.md)** — Documentation writing standards
- **[`QUICK_START.md`](../../QUICK_START.md)** — Developer quick start

---

## License

By contributing to RendaFacil, you agree that your contributions are licensed under the same license as the project (proprietary).

---

**Last Updated**: 2025-10-28  
**Maintainer**: Tech Lead  
**Status**: Published ✅  
**Questions?**: Ask in pull request or team chat

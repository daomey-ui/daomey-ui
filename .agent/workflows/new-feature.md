---
description: Implement a new feature or improvement
---

# New Feature Workflow

## Steps

1. **Read CLAUDE.md first**
   - Confirm the feature aligns with ADRs (especially ADR-001 through ADR-004).
   - Check the Known Gotchas section.

2. **Plan before coding**
   - Identify affected components and files.
   - If the feature changes ADR-level decisions, document the new ADR in CLAUDE.md before coding.

3. **Implement with TDD when possible**
   - Write failing test first.
   - Implement minimum code to pass.
   - Refactor.

4. **TypeScript requirements**
   - `strict: true`. No `any`. All props typed.
   - Validate API inputs with Zod.

5. **Bilingual check**
   - Every new user-facing string needs EN + FR.

6. **Offline-first check**
   - If the feature handles data: does it handle offline? Does it queue? Does it retry?

7. **Run quality checks**
   ```bash
   pnpm type-check
   pnpm lint
   pnpm test
   ```

8. **Update CLAUDE.md memory log**
   - Add a row to the "Persistent Memory — Key Decisions Log" table with date, decision, and rationale.

9. **Commit with conventional commit message**
   ```
   feat(component-name): add <description>
   fix(auth): handle OTP timeout edge case
   docs: update component catalogue
   ```

---
description: Systematically debug errors, test failures, or unexpected behavior
---

# Debug Workflow

## Steps

1. **Read CLAUDE.md Known Gotchas first**
   - Many issues are pre-documented (OTP delays, XOF formatting, config fallbacks).

2. **Reproduce the bug**
   - Identify the exact inputs or conditions that trigger the issue.
   - Note the environment: consumer project? docs site? CLI?

3. **Check backend context**
   - Is the user on `supabase` or `firebase` backend? Many bugs are adapter-specific.

4. **Isolate the failure**
   - Is it the component template? The adapter? The CLI install? The config resolution?

5. **Check for offline/network simulation issues**
   - Mobile money flows have real-world latency. Simulate slow/offline states.

6. **Fix and verify**
   ```bash
   pnpm type-check   # No TypeScript errors
   pnpm lint         # No lint errors  
   pnpm test         # All tests pass
   ```

7. **Document if it's a new gotcha**
   - If the bug was non-obvious, add it to the "Known Gotchas" section of CLAUDE.md.

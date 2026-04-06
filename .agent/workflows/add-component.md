---
description: Add a new Daomey UI component to the shadcn registry
---

# Add a New Component

Follow these steps every time a new component is created. Components live in `registry/default/<component-name>/` and are declared in the root `registry.json`.

## Steps

1. **Understand the domain requirement**
   - Read `CLAUDE.md` to understand target market assumptions (offline, mobile money, bilingual).
   - Confirm which category: Payments | Auth | Infrastructure UI | Compliance & Localization.

2. **Create the component directory**
   ```
   registry/
   └── default/
       └── <component-name>/
           ├── <ComponentName>.tsx      # Main component
           ├── adapters/
           │   ├── supabase.ts          # Supabase adapter
           │   └── firebase.ts          # Firebase adapter
           └── lib/
               └── <helpers>.ts         # Any component-specific utilities
   ```

3. **Component authoring rules**
   - All imports must use `@/registry/default/...` paths  — the shadcn CLI rewrites these for consumers.
   - Export a typed `<ComponentName>Props` interface.
   - Use `'use client'` only if the component requires interactivity.
   - All user-facing strings must have EN + FR translations.
   - Never call Supabase/Firebase SDK directly — go through the adapter layer.

4. **Add offline/error states**
   - Every data-fetching component needs: loading state, error state, offline state.
   - Use `offline-sync-indicator` as a `registryDependency` for forms that submit data.

5. **Register in `registry.json`**
   Add an item entry following this shape:
   ```json
   {
     "name": "component-name",
     "type": "registry:block",
     "title": "Human Readable Name",
     "description": "What it does — visible to LLMs and the CLI.",
     "registryDependencies": ["button", "input"],
     "dependencies": ["zod", "some-package@^1.0.0"],
     "files": [
       {
         "path": "registry/default/component-name/ComponentName.tsx",
         "type": "registry:component"
       },
       {
         "path": "registry/default/component-name/adapters/supabase.ts",
         "type": "registry:lib"
       },
       {
         "path": "registry/default/component-name/adapters/firebase.ts",
         "type": "registry:lib"
       }
     ]
   }
   ```

6. **Build and verify the registry output**
   ```bash
   pnpm registry:build
   # Confirm public/r/<component-name>.json was generated
   ```

7. **Test the install locally**
   ```bash
   # In a separate consumer project:
   npx shadcn@latest add http://localhost:3000/r/<component-name>.json
   # Verify files land in components/daomey/ with correct imports
   ```

8. **Update CLAUDE.md component catalogue**
   - Add a row to the relevant table in the "Component Catalogue" section.

9. **Update README.md**
   - Add the component to the appropriate table.
   - Add its install URL to the Quick Start "Add a component" section.

10. **Update roadmap checklist in README.md** (if it was listed as planned).

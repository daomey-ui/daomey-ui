# 🌳 Daomey UI — Agent Context

> **Read this file first before doing anything.** It contains all the context needed to work effectively on this project.

---

## 📦 What Is This Project?

**Daomey UI** is an open-source component library for African SaaS products, distributed via the **shadcn CLI registry**.

- **Tagline**: "Open-source components for African SaaS — wired for Supabase and Firebase."
- **Distribution**: Powered by the [shadcn CLI registry](https://ui.shadcn.com/docs/registry) — no custom CLI. Consumers install individual components using `npx shadcn@latest add <URL>`.
- **Install model**: Components are copied directly into the consumer's codebase (`components/daomey/`). Full ownership, no black-box imports.
- **Named after**: The Kingdom of Dahomey (West Africa) — the author's roots in Benin.
- **Author**: Emeric Gnonhoue — London, ON, Canada  
- **License**: MIT

---

## 🗂️ Project Structure

```
daomey-ui/
├── CLAUDE.md                   # ← You are here (agent memory)
├── README.md
├── registry.json               # shadcn registry manifest — ALL registry items
├── registry/
│   └── default/
│       ├── _lib/               # Shared utilities (registryDependency items)
│       │   ├── i18n.ts
│       │   ├── formatCurrency.ts
│       │   ├── phoneCountryCodes.ts
│       │   ├── useOfflineStatus.ts
│       │   └── useRetry.ts
│       ├── otp-input/              # Display-only OTP field (no adapter)
│       ├── phone-auth-form/        # Base component + adapter.types.ts
│       ├── phone-auth-form-supabase/ # Optional: Supabase adapter factory
│       ├── phone-auth-form-firebase/ # Optional: Firebase adapter factory
│       ├── kyc-upload/
│       ├── kyc-upload-supabase/
│       ├── kyc-upload-firebase/
│       └── ... (future components follow the same pattern)
├── apps/
│   └── web/                    # daomey-ui.com (Next.js 14, App Router)
│       ├── app/
│       │   ├── layout.tsx
│       │   ├── page.tsx            # Homepage (component grid)
│       │   ├── components/[slug]/  # Individual component page
│       │   └── docs/[...slug]/     # MDX docs
│       ├── components/
│       │   ├── layout/             # Sidebar, TopBar, ThemeToggle
│       │   ├── registry/           # ComponentCard, Grid, Preview, InstallCommand
│       │   └── ui/                 # shadcn base components
│       └── public/r/           # Built registry JSON (auto: `pnpm registry:build`)
├── .agent/
│   ├── workflows/
│   └── skills/
│       ├── brainstorming/
│       └── frontend-design/
└── pnpm-workspace.yaml
```

> **Monorepo**: `pnpm install` at root. Website is in `apps/web`.
> **No custom CLI.** `pnpm registry:build` runs `shadcn build` → outputs to `apps/web/public/r/`.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3+ |
| Registry CLI | `shadcn@latest` (official, no custom CLI) |
| Backend (Supabase) | `@supabase/supabase-js` |
| Backend (Firebase) | Firebase SDK v9+ (modular) |
| Package manager | pnpm |
| Node.js | 18+ |
| Testing | Vitest |
| Linting | ESLint + Prettier |

---

## 🧰 Active Skills

These skills are installed locally at `.agent/skills/` and must be applied in the scenarios below.

| Skill | When to invoke |
|---|---|
| **brainstorming** | Before designing or implementing any new component, feature, or architectural change. Mandatory gate — do not skip to code. |
| **frontend-design** | When building or styling any UI surface: component visuals, the docs site, or Storybook stories. Produces intentional, memorable designs — not generic templates. |

### `brainstorming` — Key rules
- Ask **one question at a time** before proposing any design.
- Produce an **Understanding Lock** (5–7 bullet summary) and get explicit confirmation before any design work.
- Maintain a **Decision Log** for every session; append outcomes to `CLAUDE.md` → Key Decisions Log.
- Hard exit: do not implement until all exit criteria are met.

### `frontend-design` — Key rules
- Every UI output must have a **named aesthetic direction** and a **DFII score ≥ 8**.
- No Inter/Roboto, no purple-on-white SaaS gradients, no default Tailwind layouts.
- One memorable **differentiation anchor** must be visible in the final output.
- Note: Daomey UI's brand color is `#40975F` (forest green). Build from that, don't abandon it.

---

## 🌍 Domain Knowledge (Critical — Read Before Coding)

### Target Markets
African SaaS products. Design/UX assumptions that differ from Western defaults:

| Assumption | Reality |
|---|---|
| Fast internet | Often slow/unstable — components must be offline-aware |
| Credit card payments | Mobile money (MTN MoMo, Orange Money, Wave, Airtel) |
| E.164 phone numbers (+1/+44) | African country codes: +225, +221, +237, +234, etc. |
| English only | EN + FR bilingual, with plans for Hausa, Swahili, Wolof, Amharic |
| Simple auth | Phone + OTP flows, KYC document upload |

### Currency
Default: `XOF` (CFA Franc). Also supported: `GHS`, `NGN`, `KES`, `ZAR`.

### Mobile Money Providers
`mtn` | `orange` | `wave` | `airtel`

---

## 🧩 Component Catalogue

### 💳 Payments
| Component | Key Behaviours |
|---|---|
| `mobile-money-checkout` | Full checkout flow, retry logic, failure recovery |
| `ussd-fallback` | USSD UI for non-smartphone users |
| `multi-currency-display` | XOF/GHS/NGN/KES/ZAR formatting |
| `payment-status-tracker` | Animated status states, manual retry |
| `subscription-gate` | Plan/role-based gating (Supabase RLS / Firebase rules) |

### 🔐 Auth
| Component | Key Behaviours |
|---|---|
| `phone-auth-form` | African country code picker, OTP with SMS delay handling |
| `kyc-upload` | Document upload, progress + validation states |
| `role-dashboard` | Role/permission management UI |

### 📡 Infrastructure UI
| Component | Key Behaviours |
|---|---|
| `offline-sync-indicator` | Wraps forms, queues submissions, retries on reconnect |
| `bandwidth-aware-loader` | Defers non-critical content on slow connections |
| `retry-form` | Exponential backoff + user-facing retry controls |

### 🌍 Compliance & Localization
| Component | Key Behaviours |
|---|---|
| `bilingual-form` | EN/FR fields, built-in i18n, Canadian federal compliance |
| `gdpr-consent` | GDPR + African data protection law consent flow |
| `data-residency-selector` | Supabase regional instance selection |

---

## 🏗️ Architecture Decisions (ADRs)

### ADR-001: shadcn CLI registry for distribution (no custom CLI)
- **Decision**: Use the official [shadcn CLI registry](https://ui.shadcn.com/docs/registry) instead of a custom `npx daomey-ui` CLI.
- **Rationale**: The shadcn registry is a well-understood, maintained standard. It handles dependency resolution, file placement, and `components.json` integration — zero maintenance burden on our side. Consumers already know it.
- **How it works**:
  1. Components live in `registry/default/<component-name>/`.
  2. Each component is declared in `registry.json` at the project root.
  3. `pnpm registry:build` (runs `shadcn build`) outputs compiled JSON to `public/r/`.
  4. Consumers install via: `npx shadcn@latest add https://daomey-ui.com/r/<component-name>.json`
  5. shadcn CLI copies files into the consumer's `components/daomey/` and installs declared `dependencies`/`devDependencies` automatically.
- **Consequences**: No CLI code to write or maintain. All component metadata (deps, peerDeps, file targets) lives in `registry.json`. The docs site (Next.js) simply serves `public/r/` at `/r/`.

### ADR-002: Protocol-first adapter pattern (BYO backend)
- **Decision**: Each component defines a TypeScript **adapter interface** (`adapter.types.ts`). The component has zero knowledge of Supabase or Firebase. Adapters are separate, optional registry items (`component-name-supabase`, `component-name-firebase`).
- **Rationale**: Consumers may use neither Supabase nor Firebase. They must be able to drop components into any existing system (REST API, Prisma, custom auth, etc.) by implementing the interface themselves.
- **How it works**:
  1. `component-name/adapter.types.ts` — TypeScript interface (ships with the base component)
  2. `component-name-supabase/` — factory function returning an object matching the interface
  3. `component-name-firebase/` — same, for Firebase
  4. Consumer passes their adapter (or BYO implementation) as a prop: `<Component adapter={myAdapter} />`
- **Consequences**: Adapter interface is the public API contract. Consider it semver. Adapters are independently versioned registry items.

### ADR-003: Bilingual by default (EN/FR)
- **Decision**: All user-facing strings must have EN and FR translations from day 1.
- **Rationale**: French-speaking West Africa + Canadian federal compliance requirements.
- **Consequences**: Use the shared i18n utility declared as a `registryDependency`; never hardcode English-only strings in components.

### ADR-004: Offline-first mindset
- **Decision**: Any component handling data should handle offline scenarios gracefully.
- **Rationale**: Connectivity in target markets is unreliable — silent failures destroy trust.
- **Consequences**: Use queue-and-sync patterns, show clear offline states, never silently drop user actions.

### ADR-005: Soft-launch with auth components
- **Decision**: The first public release of `daomey-ui.com` ships with auth components only: `otp-input`, `phone-auth-form` (+ Supabase/Firebase adapters), `kyc-upload` (+ adapters).
- **Rationale**: Auth is the highest-friction problem for African SaaS — every product needs phone+OTP. These components demonstrate the adapter pattern most clearly. Payment components follow after.
- **Consequences**: Website must be able to showcase components with live previews from day one. The component grid on the homepage will start sparse — "Coming soon" cards are fine for unbuilt components.

---

## 📐 Coding Conventions

### TypeScript
- Strict mode. No `any`. Use `unknown` + type guards where needed.
- Prefer `interface` over `type` for object shapes.
- All component props must have a typed interface (`<ComponentName>Props`).
- Export types from `types/` directory.

### React / Next.js
- Default to **Server Components**. Add `'use client'` only when interactivity requires it.
- Split: Server parent → Client child for interactive islands.
- Use `loading.tsx` and `error.tsx` for every route.
- Validate all API route inputs with **Zod**.

### Naming
| Artifact | Convention |
|---|---|
| Components | `PascalCase.tsx` |
| Hooks | `useCamelCase.ts` |
| Utilities | `camelCase.ts` |
| Types | `camelCase.types.ts` |
| Constants | `SCREAMING_SNAKE_CASE` |

### Error Handling
- Always wrap async calls in `try/catch`.
- Never expose raw error messages to the UI.
- Use typed result objects `{ data, error }` — never throw from API utilities.

### Immutability
- Never mutate state directly. Use spread (`{ ...obj, key: val }`).
- Never use `Array.push()` on state arrays.

### Comments
- Explain **why**, not what.
- JSDoc on all exported functions in `lib/`.

---

## 🚀 Development Commands

```bash
# Install deps
pnpm install

# Start docs dev server (serves registry at localhost:3000/r/)
pnpm dev

# Build the shadcn registry (outputs JSON to public/r/)
pnpm registry:build       # runs: shadcn build

# Lint
pnpm lint

# Type check
pnpm type-check

# Test
pnpm test

# Build docs site
pnpm build
```

### How the registry works locally

```bash
# 1. Run the dev server
pnpm dev

# 2. In a consumer project, install a component from the local registry:
npx shadcn@latest add http://localhost:3000/r/mobile-money-checkout.json
```

### How consumers install in production

```bash
npx shadcn@latest add https://daomey-ui.com/r/mobile-money-checkout.json
# or using the namespace shorthand (once registered):
npx shadcn@latest add daomey-ui/mobile-money-checkout
```

---

## 🗺️ Roadmap (Current State)

| Item | Status |
|---|---|
| CLI scaffold | ✅ Done |
| `mobile-money-checkout` | ✅ Done |
| `phone-auth-form` | ✅ Done |
| `offline-sync-indicator` | ✅ Done |
| `bilingual-form` | ✅ Done |
| `subscription-gate` | ✅ Done |
| React Native / Expo support | 🔜 Planned |
| Flutter package (`daomey_ui`) | 🔜 Planned |
| USSD simulator for local dev | 🔜 Planned |
| Storybook integration | 🔜 Planned |
| VS Code extension — component browser | 🔜 Planned |

---

## 🧠 Persistent Memory — Key Decisions Log

> Agents: append new architectural decisions or important context here as you work.

| Date | Decision | Rationale |
|---|---|---|
| 2026-04-05 | Project initialized with CLAUDE.md agent context | Persistent memory for AI sessions |
| 2026-04-05 | Switched from custom CLI to shadcn CLI registry | Zero CLI maintenance; consumers already know shadcn |
| 2026-04-05 | Added brainstorming + frontend-design skills | Enforce design-before-code gate and distinctive visual identity |
| 2026-04-05 | Protocol-first adapter pattern (BYO backend) | Consumers may not use Supabase or Firebase at all |
| 2026-04-05 | Soft-launch with auth components first | Phone+OTP is highest friction for African SaaS; showcases adapter pattern best |
| 2026-04-05 | Website: `daomey-ui.com` on Vercel, 21st.dev aesthetic | Developer-native UX; zinc+Geist+sidebar layout |
| 2026-04-05 | Live component previews on website | Matches 21st.dev; most engaging for discovery |

---

## ⚠️ Known Gotchas

- **No `daomey.config.ts` at the registry level.** Configuration now lives in the consumer's `components.json` (shadcn standard). Adapter selection (Supabase vs Firebase) is handled by which adapter file the consumer keeps.
- **`registry.json` is the source of truth.** If a component is not listed there, `shadcn build` will not generate its `.json` file and consumers cannot install it.
- **`registry:build` must be run before deploying** — components are not served from source, only from `public/r/`. Never commit `public/r/` to git if you're building on CI.
- **Import paths inside registry components** must use `@/registry/default/...` — the shadcn CLI rewrites these to the consumer's `components/daomey/...` at install time.
- Mobile money OTP flows have high latency (30–90s). Components must show clear loading states and not auto-dismiss too early.
- African country codes are not always in standard phone number libraries — maintain a curated list in `registry/default/lib/phoneCountryCodes.ts`.
- XOF currency has no decimal places — formatting must never show `.00`.

---

## 🔗 References

- [README.md](./README.md)
- [shadcn Registry — Getting Started](https://ui.shadcn.com/docs/registry/getting-started)
- [shadcn Registry — registry.json schema](https://ui.shadcn.com/docs/registry/registry-json)
- [shadcn Registry — registry-item.json schema](https://ui.shadcn.com/docs/registry/registry-item-json)
- [shadcn Registry template repo](https://github.com/shadcn-ui/registry-template)
- [MTN MoMo API](https://momoapi.mtn.com)
- [Supabase Docs](https://supabase.com/docs)
- [Firebase Docs](https://firebase.google.com/docs)

# 🌳 Daomey UI

**Open-source component library for African SaaS — distributed via the shadcn CLI registry.**

```bash
npx shadcn@latest add https://daomey-ui.com/r/mobile-money-checkout.json
```

---

## Why Daomey UI?

Every component library assumes the same user: fast internet, a credit card, and a phone number that starts with +1 or +44.

We don't.

Daomey UI is built for the realities of African SaaS products — mobile money payments, OTP delays, offline states, low-bandwidth connections, and bilingual interfaces. Each component is installable directly into your codebase (shadcn-style), and wired to either **Supabase** or **Firebase** at init.

Named after the Kingdom of Dahomey — one of the most formidable civilizations in West African history, and the origin of the author's roots in Benin. Built with the same resilience.

---

## Features

- 📲 **Mobile money flows** — MTN MoMo, Orange Money, Wave, Airtel Money
- 🔐 **African-market auth** — Phone number + OTP, KYC upload, role dashboards
- 📡 **Offline-first UI** — Sync indicators, retry forms, connection-aware components
- 🌍 **Bilingual by default** — EN/FR built in, Canadian compliance-ready
- ⚡ **Backend-agnostic** — Swap between Supabase and Firebase via one config line
- 🎨 **Your code, not a dependency** — Components install into your project. Own them. Modify them.

---

## Quick Start

Daomey UI runs as a **shadcn CLI registry** — no custom CLI to install. Each component is added directly to your project using the standard shadcn `add` command.

### Prerequisites

Make sure your project has [shadcn/ui](https://ui.shadcn.com/docs/installation) set up:

```bash
npx shadcn@latest init
```

### Add a component

```bash
# Using the full registry URL
npx shadcn@latest add https://daomey-ui.com/r/mobile-money-checkout.json
npx shadcn@latest add https://daomey-ui.com/r/phone-auth-form.json
npx shadcn@latest add https://daomey-ui.com/r/offline-sync-indicator.json
npx shadcn@latest add https://daomey-ui.com/r/bilingual-form.json
npx shadcn@latest add https://daomey-ui.com/r/subscription-gate.json
```

Each component is copied directly into your project. No black-box imports. Full ownership.

### Use it

```tsx
import { MobileMoneyCheckout } from "@/components/daomey/mobile-money-checkout";

export default function CheckoutPage() {
  return (
    <MobileMoneyCheckout
      amount={5000}
      currency="XOF"
      providers={["mtn", "orange", "wave"]}
      onSuccess={(ref) => console.log("Payment confirmed:", ref)}
    />
  );
}
```

---

## Components

### 💳 Payments

| Component | Description |
|-----------|-------------|
| `mobile-money-checkout` | Full checkout flow for MTN MoMo, Orange Money, Wave, Airtel. Includes retry logic and failure recovery. |
| `ussd-fallback` | USSD-based payment UI for users without smartphones. |
| `multi-currency-display` | Price display with African currency formatting (XOF, GHS, NGN, KES, ZAR). |
| `payment-status-tracker` | Real-time payment status with animated states and manual retry. |
| `subscription-gate` | Plan/role-based content gating. Works with Supabase RLS and Firebase security rules. |

### 🔐 Auth

| Component | Description |
|-----------|-------------|
| `phone-auth-form` | Phone number input with African country code support, OTP field optimized for SMS delays. |
| `kyc-upload` | Document upload flow for identity verification, with progress and validation states. |
| `role-dashboard` | User role and permission management UI, pre-wired to your backend's auth system. |

### 📡 Infrastructure UI

| Component | Description |
|-----------|-------------|
| `offline-sync-indicator` | Wraps any form. Detects disconnection, queues submissions, retries on reconnect. |
| `bandwidth-aware-loader` | Loads critical content first, defers the rest. Adapts to detected connection quality. |
| `retry-form` | Form wrapper with built-in exponential backoff and user-facing retry controls. |

### 🌍 Compliance & Localization

| Component | Description |
|-----------|-------------|
| `bilingual-form` | EN/FR form fields with built-in i18n. Designed for Canadian federal compliance. |
| `gdpr-consent` | Cookie and data consent flow, configurable for GDPR and African data protection laws. |
| `data-residency-selector` | Lets users choose where their data is stored. Pre-wired to Supabase regional instances. |

---

## Backend Adapters

Daomey UI supports Supabase and Firebase out of the box. Set your backend once in `daomey.config.ts` — every component adapts automatically.

```ts
// Supabase
export default { backend: "supabase" }

// Firebase
export default { backend: "firebase" }
```

Need to migrate from one to the other? Change one line. Re-run the add command. Done.

---

## Requirements

- Node.js 18+
- Next.js 14+ (App Router supported) or any React 18+ project
- Tailwind CSS 3+
- TypeScript
- shadcn/ui initialized (`npx shadcn@latest init`)

---

## Roadmap

- [x] CLI scaffold
- [x] `mobile-money-checkout`
- [x] `phone-auth-form`
- [x] `offline-sync-indicator`
- [x] `bilingual-form`
- [x] `subscription-gate`
- [ ] React Native / Expo support
- [ ] Flutter package (`daomey_ui` on pub.dev)
- [ ] USSD simulator for local development
- [ ] Storybook integration
- [ ] VS Code extension — component browser

---

## Contributing

Daomey UI is for the community. Contributions welcome — especially:

- New mobile money providers
- Additional African currency formats
- Language support beyond EN/FR (Hausa, Swahili, Wolof, Amharic)
- Firebase adapter improvements

See [CONTRIBUTING.md](./CONTRIBUTING.md) to get started.

---

## Local Development

```bash
git clone https://github.com/daomey-ui/daomey-ui
cd daomey-ui
pnpm install

# Start the docs site (serves the registry at localhost:3000/r/)
pnpm dev

# Build the registry (generates public/r/*.json from registry.json)
pnpm registry:build
```

The docs site runs at `localhost:3000`. Component source lives in `registry/default/`.

To test a component locally in a consumer project:

```bash
npx shadcn@latest add http://localhost:3000/r/mobile-money-checkout.json
```

---

## License

MIT © [Emeric Gnonhoue](https://g-emeric.vercel.app) — London, ON, Canada

---

<p align="center">
  <sub>Built with roots in Cotonou. Shipped from London, Ontario.</sub>
</p>

# Technical architecture (proposal)
Modular monolith: **Next.js (App Router) + TypeScript + Tailwind**, accessible primitives (Radix), **PostgreSQL + Prisma**, Auth.js-style sessions with TOTP MFA, S3-compatible storage, transactional email, Redis/queue only when needed (invoices, webhooks, reports), Docker, GitHub Actions CI. Public pages statically generated/ISR; admin & portal dynamic.

Modules (separate boundaries): `cms`, `pricing`, `payments` (adapter interface: Stripe, PayPal, bank transfer — sandbox only), `crm`, `projects`, `reporting`, `analytics-consent`, `legal`, `tools` (SSRF-guarded fetcher), `auth/rbac`.

Security baselines: RBAC + per-customer row scoping, CSRF, CSP/security headers, rate limiting, signed idempotent webhooks, append-only financial audit log, encrypted secrets, no card data stored.

Dependency/version pinning: to be fixed at scaffold time (Node 22 available here).

## Indicative monthly infra cost (ESTIMATE — prices not verified; confirm before spending)
Starter: managed Postgres ~$0–25, hosting ~$0–20, storage/CDN ~$0–5, email ~$0–20, error monitoring ~$0 → roughly **$0–90/mo** pre-launch; production with backups likely **~$50–150/mo**. No paid service will be activated without approval.

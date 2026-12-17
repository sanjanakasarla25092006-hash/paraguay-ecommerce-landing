# FERROTECNIA PY — Bilingual E-Commerce Landing Page (MVP)

Public-facing bilingual landing page (`es-PY` default, `en` secondary) for a Paraguayan tools, hardware, construction, electrical, plumbing, and daily utility storefront, built from `ecommerce_landing_page_prd_paraguay.pdf`.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React

## Architecture & Centralized Data

- `src/data/site-config.ts` — Business placeholders, location (`Asunción, Paraguay`), WhatsApp feature gate (`enabled: false` until verified number is supplied), promotional banner toggle, and launch-pending payment flags.
- `src/data/categories.ts` — 7 core product categories linking to `/catalogo?categoria=<slug>`.
- `src/data/products.ts` — 6 clearly labelled demonstration products (`DEMO-001`–`DEMO-006`) with whole-Guaraní (`PYG`) pricing and IVA-included indicators.
- `src/data/translations/es.ts` & `src/data/translations/en.ts` — Centralized Paraguayan Spanish (*vos*) and English dictionaries.

## Scope Notes (PRD Section 3.2)

Per PRD Section 3.2, customer login/registration, shopping cart, checkout, payment card processing, admin dashboards, and live delivery tracking are excluded from this landing-page MVP. `/catalogo` serves as the read-only catalogue destination placeholder, and `/legal/*` holds draft policy placeholders pending client review.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

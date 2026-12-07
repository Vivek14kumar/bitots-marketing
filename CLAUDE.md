# Bitots Healthcare — Marketing, Product Demo & Lead-Gen Website

## 1. Brand & Business Context
- **Company Name:** Bitots
- **Target Audience:** Indian hospital owners, medical directors, nursing home administrators, clinic doctors, diagnostic lab owners, and hospital pharmacy managers.
- **Core Offerings:**
  1. **HIMS** (Hospital Information Management System — OPD, IPD, Central Billing, Installment/Refund Ledgers, Doctor/Nurse Vitals, Bed Management, Discharge Summaries)
  2. **LIMS** (Pathology & Diagnostic Lab Management — sample tracking, barcoding, automated PDF/WhatsApp reports)
  3. **Pharmacy Management** (GST billing, batch & near-expiry alerts, IPD ward indenting, stock ledger)
  4. **ABDM / ABHA Integration** (M1, M2, M3 compliance, Scan & Share OPD tokens, HFR/HPR alignment, PHR health record linking)
  5. **Ayushman Bharat (PM-JAY & NHCX)** (cashless package billing, verification workflows, digital claim readiness)
- **Primary Business Goal:** Present Bitots so convincingly—through an interactive live product demo, clear ROI benefits, and transparent comparisons—that hospital decision-makers immediately book a live 1-on-1 demo or message on WhatsApp.

## 2. Tech Stack & Coding Rules
- **Framework:** Next.js (App Router) with `src/` directory.
- **Language:** Standard JavaScript (`.js` / `.jsx`) ONLY. **Never** create `.ts` or `.tsx` files or add TypeScript syntax.
- **Styling:** Tailwind CSS (mobile-first, fully responsive from 360px to 1440px+).
- **Icons & Motion:** `lucide-react` for icons, `framer-motion` for smooth, lightweight UI animations.
- **Component Architecture:**
  - Keep all `page.js` and `layout.js` files as **React Server Components** by default for maximum SEO and speed.
  - Isolate interactive elements (demo simulator, tabs, forms, accordions, Framer Motion wrappers) inside small `'use client'` components under `src/components/`.
  - Keep components modular, clean, and reusable—avoid giant monolithic files.

## 3. Design, UX & Animation Standards
- **Brand palette (from `/public/bitots-logo.jpeg`):** ink `#01002A` (Tailwind `ink-*` ramp in `globals.css`) for headings, primary buttons and the page's single dark band; logo yellow `#FFD900` (`brand-*`) as a sparing accent only — rules, markers, CTA on dark — never as text on white. Emerald / amber / rose are reserved for status (verified, waiting, urgent), never decoration.
- **Visual Aesthetic:** Restrained, editorial enterprise UI: white and `surface` (`#F7F8FA`) alternating sections, hairline `border-slate-200` dividers, `tracking-tight` semibold headings, `tabular-nums` for every number. Radii `rounded-md` (buttons, inputs) and `rounded-lg`/`rounded-xl` (frames). No gradient blobs, glows, pulsing pills, floating cards or "icon square + title" card grids.
- **Copy:** Direct, operational sentences (OPD queues, billing leakage, lab turnaround, ABDM M1–M3, PM-JAY). No buzzwords ("seamless", "revolutionize", "elevate", "cutting-edge"). Never invent client counts, testimonials, office addresses or support hours.
- **Responsiveness:** Zero horizontal overflow on any device. Convert wide tables (like feature comparisons) into clean tabbed/stacked cards on mobile. Maintain touch-friendly buttons (`min-h-[44px]`).
- **Animations:** Animate only GPU-friendly properties (`opacity`, `transform`) using `viewport={{ once: true, amount: 0.2 }}`. Never delay initial above-the-fold hero rendering.

## 4. Technical SEO Rules (100% Priority)
- Every page must export unique Next.js `metadata` (`title`, `description`, `keywords`, `alternates.canonical`, `openGraph`, `twitter`).
- Include valid JSON-LD structured data (`Organization`, `SoftwareApplication`, and `FAQPage` where applicable).
- Maintain strict semantic HTML: one `<h1>` per page, proper `<h2>`/`<h3>` hierarchy, meaningful `alt` attributes, and descriptive link text.
- Maintain `src/app/sitemap.js` and `src/app/robots.js` so all product, solution, and blog pages are auto-indexed.
- Optimize images with `next/image` and load Google Fonts via `next/font/google` (`Plus Jakarta Sans` + `Inter`).

## 5. Key Conversion & Presentation Elements
- **Interactive Self-Guided Demo:** Homepage must feature a clickable, realistic Bitots software preview allowing clients to test OPD/ABHA, Central Billing (80mm Thermal vs. A5 invoice preview), IPD Vitals, Lab (LIMS), and Pharmacy/PM-JAY workflows.
- **Clear Benefits & Differentiation:** Always emphasize real hospital pain points (zero billing leakage, faster queues, unified database vs. fragmented vendors, thermal + A5 print support, Indian compliance & fast support).
- **CTAs Everywhere:** Include "Book live demo", click-to-call and WhatsApp actions in the navbar, hero, demo frame, dedicated `#book-demo` form, `/contact`, and a sticky mobile bottom bar.
- **Contact & Region Config:** Phones (+91 8796872664, +91 7367933474), WhatsApp, `info@bitots.com`, logo, site URL and service regions (Mumbai, Noida, Bihar) live only in `src/lib/siteConfig.js`.
- **Pages:** `/` (home), `/about`, `/contact`, `/products/{hims,lims,pharmacy}`, `/solutions/{abdm-integration,ayushman-bharat}`, `/locations/[city]` (mumbai, noida, bihar) — each a Server Component with unique metadata via `pageMetadata()` in `src/lib/seo.js`.
  - Product/solution copy lives in `src/data/seo-pages/*.js`, rendered by `SeoPageLayout` from `src/components/seo-pages/`; location copy lives in `src/data/locations.js` (add a city there and it is prerendered and added to the sitemap). Location heroes show `CityServiceMap` (server wrapper → `'use client'` `city-map/CityMapExplorer`): a regional service-area map with an Area map / India view toggle. Service areas and pin positions live in `src/data/cityServiceAreas.js`; base geography in `src/data/cityMaps.js` is generated by `scripts/build-city-maps.mjs` (OpenStreetMap for Mumbai/Noida — keep the "© OpenStreetMap contributors" credit visible — and Natural Earth for Bihar). The pan-India `ServiceCoverageMap` (on `/contact`, and as the India view) takes its pins from `siteConfig.regions` (`lonLat`, `areas`); its outline in `src/data/indiaMap.js` is generated by `scripts/build-india-map.mjs` from Natural Earth's India-view boundary. Regenerate map data, never hand-edit it. `/locations/[city]` exports `instant = false`. Keep each page's text genuinely unique — no city-name swaps.
  - JSON-LD helpers: `softwareJsonLd`, `serviceJsonLd`, `faqJsonLd`, `breadcrumbJsonLd`. FAQ JSON-LD must be built from the same array the accordion renders. Location pages use `Service` (not `LocalBusiness`) because no street address is published.
  - Navbar menus, footer columns and cross-links read `productLinks`, `solutionLinks`, `locationLinks` and `navMenu` in `siteConfig.js`.
- **Screenshots:** real product screens are in `public/screenshots/` and imported statically via `src/data/screenshots.js`. Use lowercase `.jpg`/`.png` names without spaces (Turbopack rejects `.JPG`). Never mock up a screen for a module we have no screenshot of.
- **Lead capture:** `BookDemoForm` posts to `POST /api/demo-request` (`src/app/api/demo-request/route.js`). Validation is shared by client and server in `src/lib/leads.js`; delivery (SMTP email via nodemailer + optional `LEAD_WEBHOOK_URL`) is in `src/lib/server/leadNotify.js`. Env vars are documented in `.env.example`. Every lead carries `sourcePage` and a `BT-XXXXXX` reference. Use `BookDemoLink` for global "Book demo" buttons so pages with their own `#book-demo` form keep the lead.

## 6. Commands & Quality Checks
- Dev server (avoid port 3000 conflicts): `npm run dev -- -p 3001`
- Before finishing any major task, always run `npm run build` and `npm run lint` and verify both succeed with zero errors or warnings.
- Button classes: combine `btn.base` + one variant + one size token from `src/lib/ui.js`; never override padding/size/display with extra classes (Tailwind resolves conflicts by stylesheet order, not class order).
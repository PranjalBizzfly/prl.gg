# Project Overview: PRL.gg Website

**Goal:** replace the single-page prl.gg landing with a premium, scalable marketing website of **300 routes** for PRL.gg (Personal Redirect Link), a link management platform. The site must be accurate to the real product.

**Stack:** Next.js 16 (App Router, Server Components, static generation), React 19, TypeScript, Tailwind CSS 4, lucide-react, qrcode (client-side QR demo only).

**Principles**
1. Accuracy first. Every product claim maps to a verified capability in `src/content/capabilities.ts`, and anything unverified is logged in `content-gap-report.md`.
2. One typed content registry renders all 300 routes through templates, so adding a page means adding data rather than code.
3. Static by default. All 300 pages are prerendered. JavaScript ships only for the header and the interactive demos.
4. Honest interactivity. Demos are labelled previews and never claim to create links. CTAs go to the real app routes.

**Where things are**
| Path | Purpose |
|---|---|
| `src/content/inventory.ts` | The approved 300-route inventory |
| `src/content/capabilities.ts` | Verified product facts |
| `src/content/pages/*.ts` | Page content, one file per category group |
| `src/app/page.tsx` | Bespoke homepage |
| `src/app/[...slug]/page.tsx` | Renders every other route |
| `src/components/` | Layout, page blocks, demos, SEO |
| `scripts/` | Content validation, docs generation and QA checks |
| `docs/` | All project documentation |

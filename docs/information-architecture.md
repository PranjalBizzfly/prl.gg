# Information Architecture

## Top-level structure

```
/                         Homepage
├── /features             Hub → all feature pages (/features/*)
├── /platform             Hub → product tour (/platform/*)
├── /use-cases            Hub → 30 use cases (/use-cases/*)
├── /industries           Hub → 25 industries (/industries/*)
├── /resources            Hub → guides (/guides/*) and resources (/resources/*)
├── /developers           Hub → future API direction (/developers/*)
├── topic clusters        /url-shortening/* /slugs/* /destinations/* /analytics/* /utm/*
│                         /qr-codes/* /security/* /organization/* /bulk/* /profiles/* /compare/*
├── /tools/utm-builder    Interactive tool
├── company               /about /why-prl-gg /how-it-works /whats-new /site-map
├── conversion            /pricing /contact /talk-to-sales /get-started /bulk-and-api-enquiries
└── /legal/*              5 policy routes (noindex until client text arrives)
```

## Category model

Each category in `inventory.ts` has a `parent` page that acts as its breadcrumb parent and cluster pillar. For example, all `/analytics/*` pages roll up to `/features/link-analytics`.

| Category | Pages | Pillar (breadcrumb parent) |
|---|---:|---|
| Company & Main | 10 | Home |
| Platform | 15 | /platform |
| URL Shortening | 25 | /features/url-shortening |
| Slugs & Destinations | 15 | /features/custom-slugs |
| Link Analytics | 25 | /features/link-analytics |
| UTM & Campaign Tracking | 15 | /features/utm-tracking |
| QR Codes | 15 | /features/qr-code-generator |
| Link Security | 20 | /features/link-security |
| Campaigns & Organization | 20 | /features/campaign-management |
| Bulk | 15 | /features/bulk-link-creation |
| Use Cases | 30 | /use-cases |
| Industries | 25 | /industries |
| Guides | 20 | /resources |
| Resources | 15 | /resources |
| Developers | 10 | /developers |
| Pricing & Contact | 5 | Home |
| Legal | 5 | Home |
| More Features | 15 | /features |
| **Total** | **300** | |

## Navigation
- **Header:** mega-menus for Product (Create / Track / Control / Platform, plus a UTM Builder highlight), Solutions (by role / channel / industry, plus a Why PRL.gg highlight), Resources (Learn / How-to guides / Tools & more) and Company (Company / Get in touch), plus Pricing, the theme toggle, Login and Get Started. On mobile, a full-screen menu with expandable sections and Get Started, Login, Talk to Sales and Get the Extension buttons. Data lives in `src/lib/navigation.ts`.
- **Footer:** a brand and CTA row (Get Started, Talk to Sales, Login, Extension), twelve link columns with 126 links (Product, Platform, Analytics & UTM, Security, QR & Bulk, Campaigns, Use Cases, Industries, Guides, Resources, Compare & Dev, Company) in two rows of six on desktop and a legal row with all five policies.
- **In-page:** breadcrumbs, an "On this page" contents list (desktop), 3–4 related pages, and hub listings.
- **Fallback:** an HTML `/site-map` and a 404 page linking to it.

## Internal linking rules
Every page links to its pillar through breadcrumbs and to at least three related pages, which the validator checks resolve to real routes. Hubs list all of their children. The homepage links to every pillar.

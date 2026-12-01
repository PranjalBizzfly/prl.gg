# Component Architecture

Server Components by default. Client components are marked † and are limited to the header and the demos.

| Brief component | Implementation |
|---|---|
| Header, desktop nav, mobile nav † | `components/layout/Header.tsx`: mega-menu dropdowns (click, Esc and outside-click close), full-screen mobile menu with scroll lock |
| Footer | `components/layout/Footer.tsx` |
| Logo | `components/layout/Logo.tsx`: original SVG mark |
| Hero section | Homepage hero in `app/page.tsx`; page hero in `app/[...slug]/page.tsx` |
| Section heading | `SectionHeading` in `components/page/blocks.tsx` |
| Feature / product / resource cards | `PageCard`; homepage capability cards |
| Security feature card | Homepage security grid |
| Link preview / link creation form † | `demos/ShortenerDemo.tsx` |
| Analytics dashboard † | `demos/AnalyticsDemo.tsx`: 7/30/90-day ranges, area chart, sources, device donut, countries (sample data) |
| QR code preview † | `demos/QrDemo.tsx`: real QR generation and PNG/SVG download of a preview address |
| UTM builder † | `demos/UtmBuilder.tsx`: validation, suggestions, copy, reset, example |
| Link protection demo † | `demos/ProtectionDemo.tsx`: password, expiry and click limit, status tabs |
| Bulk preview † | `demos/BulkDemo.tsx`: CSV parse with row results |
| Campaign card | Homepage bulk rows and the campaign sections of content pages |
| Comparison table | `page/ComparisonTable.tsx` |
| FAQ accordion | `FaqList`: native `<details>`, no JS, emits FAQPage JSON-LD |
| CTA section | `CtaBand` |
| Breadcrumbs | `Breadcrumbs`: emits BreadcrumbList JSON-LD |
| Related features | `RelatedPages` |
| Hub listing / site map | `HubListing`, `SiteMapListing` |
| Contact form † | `page/ContactForm.tsx` with `app/api/contact/route.ts` |
| Status notice | `StatusNotice`, shown on pages with `status: "needs-client-input"` |
| JSON-LD | `seo/JsonLd.tsx` (escapes `<`) |

Shared demo helpers live in `demos/shared.tsx`: `DemoFrame`, `CopyButton`/`useCopy` (with a fallback prompt), `isValidUrl` and `cleanSlug`.

# Requirements

Condensed from the client's master brief. ✅ = implemented and checked, ⚠️ = implemented with a documented limitation (see `content-gap-report.md` / `testing-report.md`).

## Functional
- 300 unique routes with distinct intent, organised in 18 categories (allocation per brief §7). ✅
- Homepage with all sections listed in brief §9. ✅
- Feature pages with intro, problem, how it works, capabilities, demo where relevant, use cases, related pages, FAQs and a CTA. ✅
- Interactive demos: URL shortener, UTM builder, QR code (PNG/SVG download), analytics dashboard with date ranges, protection (password, expiry, status), and bulk CSV preview. Each is labelled as a preview. ✅
- Contact form with validation. It only delivers messages when `CONTACT_WEBHOOK_URL` is configured. ⚠️ No inbox has been published by PRL.gg.
- All CTAs point to verified live destinations (`/signup`, `/login`, `/book-a-call/`, `/extension/download`). ✅

## Content accuracy (brief §4)
- No invented features, integrations, testimonials, customers, statistics, pricing, plans, certifications, security guarantees, case studies, API specs, history or contact details. This is enforced by the capability registry, the validator's banned-claim checks and agent briefs. ✅
- Gaps are documented, and the affected pages show a visible notice and carry `status: "needs-client-input"`. ✅

## SEO (brief §14)
- Unique titles and descriptions (validated), canonical URLs, OG/Twitter metadata, semantic headings (one H1), breadcrumbs with BreadcrumbList JSON-LD, FAQPage, HowTo and WebPage JSON-LD, sitemap.xml, robots.txt, a 404 page, and noindex only on placeholder legal pages. ✅

## Non-functional
- Responsive from 320 to 1920px; accessible (skip link, focus styles, labelled controls, reduced motion); static rendering; no secrets in client code. ✅/⚠️ See the testing report.

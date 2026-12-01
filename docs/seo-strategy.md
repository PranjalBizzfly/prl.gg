# SEO Strategy

## Clusters
Each topic cluster has one pillar page (the feature page) with 10–24 supporting pages targeting distinct, long-tail intents. Pillars and their keywords:

| Pillar | Primary keywords |
|---|---|
| /features/url-shortening | url shortener, branded short links, personal redirect link |
| /features/custom-slugs | custom url slugs, custom short link |
| /features/link-analytics | link analytics, link tracking, click tracking |
| /features/utm-tracking, /tools/utm-builder | utm builder, campaign tracking, utm parameters |
| /features/qr-code-generator | qr code generator, dynamic qr code |
| /features/link-security | password protected links, expiring links |
| /features/campaign-management | marketing link management |
| /features/bulk-link-creation | bulk url shortening, bulk link creation |

Use-case and industry pages capture commercial "{audience} link management" intent. Guides capture "how to …" intent, and resources capture definitions.

## On-page rules (enforced by `scripts/validate-content.ts`)
- The `<title>` is unique and at most 62 characters before the " | PRL.gg" suffix. The homepage uses an absolute title.
- The meta description is unique and 110–165 characters.
- Each page has exactly one H1 (from the inventory), and all H1s are unique.
- Each page has at least three related internal links, all of which must resolve.
- No paragraph is duplicated across pages.

## Technical
- Canonical URL on every page via `alternates.canonical`, with `metadataBase` from `NEXT_PUBLIC_SITE_URL`.
- OG and Twitter cards using the original brand OG image.
- JSON-LD: Organization and WebSite (site-wide), SoftwareApplication (homepage), WebPage or HowTo (per page), BreadcrumbList, and FAQPage where FAQs exist.
- `sitemap.xml` lists every indexable route. The legal placeholders are excluded and set to `noindex, follow` until real policy text is supplied.
- `robots.txt` allows everything except `/api/`.
- Clean lowercase hyphenated slugs. `dynamicParams=false` returns a real 404 for unknown routes.
- Static HTML, self-hosted fonts with `display: swap`, and minimal client JS for Core Web Vitals.

## Redirects
The reference site has no indexed sub-pages, so no legacy 301s are needed. Anchor links from the old homepage (`/#features`, `/#faq`, etc.) still resolve, because the new homepage keeps those section ids.

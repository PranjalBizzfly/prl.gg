# Reference Website Audit: https://prl.gg/

Audit date: **30 November 2026**. Method: HTTP fetches of the live site, its robots.txt, its JS/CSS bundles and its public JSON endpoints. The raw files are kept locally in `.reference/`, which is git-ignored.

## 1. What the reference site is

| Item | Finding |
|---|---|
| Architecture | A single-page React (Vite) landing page at `/`. All marketing content is rendered client-side from `/assets/landing-*.js`. |
| Public marketing pages | **One**: the homepage. Navigation items are in-page anchors (`#features`, `#how-it-works`, `#use-cases`, `#analytics`, `#security`, `#faq`, `#utm`, `#qr-codes`), not separate pages. |
| App routes (live) | `/login` and `/signup` ("PRL.gg · Workspace" app), `/book-a-call/` (working sales-booking flow), `/extension/download` (browser extension). |
| Routes that 404 | `/about`, `/contact`, `/pricing`, `/privacy`, `/terms`, `/features`. |
| `/legal/*` | Returns the SPA shell. Legal content is loaded at runtime from an authenticated content service (401 without a key), so no legal text is publicly readable. |
| sitemap.xml | **Not present.** `/sitemap.xml` falls through to the SPA shell (HTML). |
| robots.txt | Cloudflare-managed. `User-agent: * Allow: /`, with `Content-Signal: search=yes, ai-train=no, use=reference`. Several AI training crawlers are disallowed. |
| Version endpoint | `/api/v1/version` reports app **1.28.0** and extension **1.6.0**. |
| Platform info | `/api/v1/platform-info` returns **empty** `support_email`, `about_url`, `contact_url`, `privacy_url`, `terms_url` and all social URLs. |

## 2. Metadata on the reference

- `<title>`: `PRL.gg | Personal Redirect Link`
- Meta description: "PRL.gg is a smart URL shortener and link management platform for creating customizable, trackable, secure, and shareable links."
- OG title, description and image (`/og-image.png`, 1200×630); Twitter `summary_large_image`.
- Canonical `https://prl.gg/`; theme colour `#04150F`.
- JSON-LD `SoftwareApplication` (name PRL.gg, alternateName Personal Redirect Link, BusinessApplication, Web).
- Fonts: Manrope (display) and Inter (body) from Google Fonts.

## 3. Header and navigation

Features · How It Works · Use Cases · Analytics · Security · FAQ · UTM Builder · QR Codes (all anchors) · **Get the Extension** (`/extension/download`) · **Login** (`/login`) · **Contact Sales** (`/book-a-call/`) · light/dark theme toggle · **Get Started** / **Create a Short Link** (`/signup`).

## 4. Homepage sections (in order)

1. Hero: "Short Links. Smarter Redirects. Total Control." with a dashboard preview (PRL.gg/summer, 2,481 clicks; illustrative).
2. Verb strip: Shorten, Customize, Track, Protect, Share, Analyze.
3. Platform Capabilities: 20 feature cards.
4. "A Closer Look": Create, Measure, Control (expiry), Protect (password), Campaigns (UTM).
5. Analytics dashboard, labelled "Illustrative dashboard data shown for demonstration".
6. Interactive UTM builder (copy, reset, preferred slug, simulated share buttons).
7. QR code section (simulated download).
8. Security & Governance: 8 cards.
9. Use Cases: Marketers, Businesses, Agencies, Creators, Developers, Real Estate, E-Commerce, Events.
10. How It Works: 4 steps.
11. Why PRL.gg: "More Than a URL Shortener".
12. Comparison table: traditional shortener vs PRL.gg.
13. Bulk link creation / Scale & Automation.
14. FAQ: 13 questions.
15. Final CTA and footer (Product / Resources / Company columns, with links driven by a content service).

## 5. Forms and interactions on the reference

- The UTM builder works client-side; its share buttons only show a toast ("would open here").
- The QR download is explicitly "simulated in this preview".
- The FAQ accordion, the copy-to-clipboard buttons and the theme toggle all work.
- `/book-a-call/` is a real multi-step booking form (pick a time or meet now; name, email, phone, company, team size, topic; Google Meet link; .ics download).

## 6. Assets available

`/brand/prl-icon.svg` (gold-to-green gradient infinity-link mark), `/brand/prl-wordmark.svg`, `/brand/prl-wordmark-white.svg`, `/brand/favicon-32.png`, `/brand/apple-touch-icon.png` and `/og-image.png`. There are no product screenshots or photography. All of these were copied into `public/` for the new site.

## 7. Second source: in-bundle release notes

The landing bundle ships the product's release notes (about 100 entries). They verify many capabilities the homepage doesn't mention: stepped link creation, the UTM library, referrer/affiliate/coupon crediting, click limits, country rules, link history, team roles, activity and logs, Issues, Profiles (link-in-bio), bulk upload history, notifications, live click counts and more. They also **contradict** one homepage claim: the Folders tab was removed because "links could not be put in folders". See `product-feature-inventory.md` and `content-gap-report.md`.

## 8. Conclusions for the rebuild

- The new site introduces real routes for content that only existed as anchors, plus about 290 new pages.
- Product CTAs keep pointing to the verified live app routes (`/signup`, `/login`, `/book-a-call/`, `/extension/download`), configurable via `NEXT_PUBLIC_APP_URL`.
- If the new site replaces prl.gg on the same domain, the deployment must keep `/login`, `/signup`, `/book-a-call/`, `/extension/download`, `/app/*` and `/api/v1/*` routed to the existing application. See `deployment-guide.md`.

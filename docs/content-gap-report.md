# Content Gap Report

Information the client brief requires, or the pages would benefit from, that **is not published on prl.gg**. Nothing here has been filled with invented content. Pages that depend on a gap show a visible notice ("Some details on this page haven't been published by PRL.gg yet…") and carry `status: "needs-client-input"` in their content entry.

**129 of 413 pages are flagged (77 of them noindexed until real content exists). The other 284 are fully grounded in verified sources.** Every page meets the content bar: content pages, including legal ones, have at least 800 words, 5 sections and 5 FAQs (median 855 words, 7 sections, 7 FAQs); hubs have at least 600 words, 4 sections and 4 FAQs. This is enforced on every build.

## A. Decisions and inputs needed from PRL.gg (priority order)

| # | Gap | Evidence | Affected pages | What we need |
|---|---|---|---|---|
| 1 | **Short-link slug vs website route collisions** | prl.gg serves both short links (`prl.gg/<slug>`) and this site's routes | Go-live of all routes | Confirm the hosting plan: a separate marketing host, or reserved slugs. See `deployment-guide.md` |
| 2 | **Legal texts** | `/privacy`, `/terms` 404. Legal content sits behind an authenticated content service. `platform-info` has empty privacy and terms URLs | 5 `/legal/*` pages (noindex) | Privacy, Terms, Cookie, Acceptable Use, and an abuse-reporting process |
| 3 | **Pricing** | Release notes mention plans, plan changes, cancellation and invoices. No prices or plan names are public | /pricing | Plan names, prices, limits, trial terms, or confirmation to keep "talk to sales" |
| 4 | **Contact details** | `platform-info.support_email` is empty. No phone or address | /contact, contact form | A public email or inbox, and `CONTACT_WEBHOOK_URL` for form delivery |
| 5 | **Company information** | No about page, history, team, location or legal entity published (the footer supports GST/CIN/TRN fields, but they are empty) | /about | Approved company description, entity details if desired |
| 6 | **Folders/tags conflict** | The homepage says "Folders, tags and campaigns". The release notes say the Folders tab was removed because "links could not be put in folders" | Organization pages (folders never promoted; tags mentioned only as unconfirmed) | Confirm current status of folders and tags |
| 7 | **API** | The homepage says "designed with future API integrations in mind". The release notes mention webhook deliveries in Logs, which is unexplained | 4 developer pages, /use-cases/developers | Scope, timeline and access process. Whether webhooks are a customer feature |
| 8 | **Role permissions** | Roles are named, but what each can do is not published | /security/roles-explained, /guides/invite-your-team | A permission matrix |
| 9 | **Browser extension** | `/extension/download` exists; browsers and features are undocumented | /features/browser-extension, /guides/install-the-browser-extension | Supported browsers and what the extension does |
| 10 | **Agency / client separation** | Workspaces exist. Whether to use one per client, and client Viewer access, is undocumented | /use-cases/agencies, /organization/agency-client-separation, /use-cases/client-campaign-reporting | Recommended agency setup and client access options |
| 11 | **Bulk file specifics** | The column guide exists in-app only. No row or file limits | /bulk/sample-file-and-column-guide, /organization/exporting-links | Column list, limits, export format |
| 12 | **Redirect performance** | "Milliseconds" is claimed with no figure. No uptime or status code published | /url-shortening/fast-redirects | Any figures PRL.gg wants to publish |
| 13 | **Slug rules** | Allowed characters, case sensitivity, renaming and availability are undocumented | /slugs/personal-name-slugs | Slug rules |
| 14 | **Compliance posture** | No certifications, data residency or security standards published | Healthcare, financial services, legal services and public-sector industry pages | Any compliance statements PRL.gg can stand behind |

## B. Facts deliberately not claimed anywhere on the site
Custom domains · encryption or security standards for passwords · 2FA/SSO · brute-force limits · data retention · analytics export · conversion or revenue tracking · visitor identification · bot filtering beyond the documented prefetch de-duplication · scheduled destination swaps or link start dates · logo-in-QR, error-correction settings or minimum print size · integrations of any kind (email, CRM, shop, help desk, ATS, messaging) · customer names, testimonials, statistics or case studies.

## C. Inferences that remain in copy (reviewed and judged reasonable)
- "A disabled link can be switched back on" is based on "Switch any link off instantly" plus the documented "extend or reactivate".
- Duplicate slugs in a bulk file will "probably" appear in upload results. It is worded as a likely outcome, not a guarantee.
- Profile pages suggest shortening a profile's address to get a QR code. This relies on general short-link behaviour.

Statements that analytics remain available for expired or disabled links were **removed** during review, because no source supports them.

## D. Visual assets
The reference has no product screenshots or photography. The site uses the original brand mark, OG image and code-built UI previews, all labelled as illustrative. Real product screenshots would strengthen the feature pages. Supply them if available.

## E. Master Website spec pages (added 1 December 2026)

80 pages were added from the client's *Master Website & Subdomain Architecture* spec, taking the site to **380 routes**: section 1 (main website pages) and section 7 (promotional deals). Section 6 (reporting subdomains) is **not added**, as instructed. The section-1 "Reporting" rows 53–57 (`/speak-up/*`) were added later. No speak-up, ethics or whistleblowing channel has been published, so all five pages explain what each channel is for, say the official procedure is pending, and are noindexed. Run `npm run spec-coverage` to confirm every spec URL (all sections except 6) has a route with content.

**URL changes to match the spec** (old URLs permanently redirect): `/legal/privacy-policy` → `/legal/privacy`, `/legal/terms-of-service` → `/legal/terms`, `/legal/cookie-policy` → `/legal/cookies`, `/talk-to-sales` → `/contact/sales`, `/platform/support` → `/support`.

**What PRL.gg must supply** for the new pages (each shows the "awaiting details" notice and, where it has no real content yet, is noindexed):

| Area | Pages | Needed |
|---|---|---|
| About | our-story, mission-vision, values, leadership, team, locations, awards | History, approved mission/values, leadership bios, team, offices, verified awards |
| Customers | customers, case-studies, testimonials, success-stories | Authorised customer references only |
| Library | reports, whitepapers, webinars, events | Published material or schedules |
| Programs | partners/*, vendors/*, affiliates/* | Whether these programs exist, their terms, commissions, eligibility |
| Corporate | careers, news, investors, sustainability, esg, csr, governance | Roles, announcements, investor/ESG/governance information |
| Trust | trust/*, legal/notices, legal/disclaimer, legal/dpa | Security contact, compliance status, certifications, disclosure process, legal texts |
| Contact | contact/locations, contact/media, contact/partners, support/contact, feedback/complaints | Addresses, hours, dedicated inboxes, complaint process |
| Deals | all 21 `/deals/*` pages | Real offers and terms. None are published, so every deal page says so and is noindexed |

**Built on verified facts** (status verified): products, solutions, blog, insights, guides, support/help-centre, support/faq, feedback, legal/licenses (the actual open-source licences of this website). The media page lists the real brand asset files. The accessibility statement describes this website's implemented features and states that no formal audit has been done.

**Subdomains (spec sections 2–5): built.** All 27 subdomains have a page at `/ecosystem/<name>`, plus an `/ecosystem` hub, and they appear in the header (Ecosystem menu) and in the third footer row.

`src/proxy.ts` serves each one at its own subdomain. Once DNS for, say, `status.prl.gg` points at this website, that address shows `/ecosystem/status`. This is tested with `status.localhost`.

The pages fall into three groups:
- **Verified content**, where the function exists today: account, portal, and the changelog with real versions (app 1.28.0, extension 1.6.0).
- **Partial**: support, billing, onboarding and feedback describe what exists inside the app today.
- **Not yet existing**, so the page says so and is noindexed: community, academy, resellers, marketplace, procurement, the partner, vendor and affiliate portals, api, status, integrations, sandbox, labs, and the careers, trust, investors and sustainability portals.

When a subdomain host serves other site paths, canonical tags still point to the main domain.

**www → apex:** spec row 2 (`www.domain.com` as an alias of the canonical domain) is a DNS and hosting redirect. Configure it at the host; the site's canonical tags already point to `NEXT_PUBLIC_SITE_URL`.

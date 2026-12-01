# Testing Report

Run on 30 November 2026 against a production build (`next build` and `next start`), Node 24, Next.js 16.4.6.

## Automated checks

| Check | Command | Result |
|---|---|---|
| Content validation (inventory match, unique titles/descriptions/H1s, lengths, ≥450 words, ≥3 FAQs, valid related links, banned claims, duplicate paragraphs) | `npm run validate` | ✅ 299 pages, 0 errors, 0 warnings |
| TypeScript | `npm run typecheck` | ✅ 0 errors |
| ESLint (Next core-web-vitals and React hooks rules) | `npm run lint` | ✅ 0 problems. Fixed 6 issues: setState in an effect, impure render, mutation in render, unescaped entity, unused imports |
| Production build | `npm run build` | ✅ 307 static outputs; all 300 routes prerendered |
| Route crawl (status 200, exactly one H1, unique title and description, canonical, no unexpected noindex, img alt, internal links resolve, assets load, sitemap, robots, unknown → 404) | `npm run qa -- <url>` | ✅ 300 routes, 305 unique internal links, 11 assets, 0 errors |
| Functional smoke tests (contact API validation, 400/422/503 handling, honeypot, demos present and labelled, CTAs → verified app routes, legacy anchors, legal noindex, sitemap exclusions, no prices on /pricing, branded 404 with status 404, trailing-slash redirect) | `npm run smoke -- <url>` | ✅ 25/25 passed |

## Issues found and fixed during QA
1. **Soft 404**: unknown routes returned 200 on the first hit. Fixed with `src/proxy.ts`, verified on fresh paths.
2. `dynamicParams` is incompatible with Cache Components. Removed it, because the proxy now handles unknown routes.
3. `new Date()` during prerender in the footer. Moved into a `"use cache"` component.
4. React correctness lint errors in Header, AnalyticsDemo and ProtectionDemo. Fixed without disabling rules.
5. Unsupported claims in content (analytics retained after a link expires or is disabled; a "trusted by" phrase). Removed or reworded.
6. A smoke test false positive: React's serialized `$2` references looked like prices. The test now checks visible text only.

## Not performed (requires a browser environment)
| Check | Status | Recommendation |
|---|---|---|
| Visual/responsive at 320, 375, 768, 1024, 1440, 1920px | ⚠️ Not run | A manual or Playwright pass on staging. Pay special attention to the homepage demos at 320px and the header mega-menu at 1024px |
| Cross-browser (Chrome, Safari, Firefox, Edge, iOS, Android) | ⚠️ Not run | Clipboard fallback and `datetime-local` vary by browser |
| Lighthouse / Core Web Vitals | ⚠️ Not run | The expected profile is static HTML, self-hosted fonts and small client chunks. Measure on staging |
| Screen-reader walkthrough | ⚠️ Not run | Static a11y measures are in place: skip link, landmarks, labels, `aria-expanded`/`aria-pressed`/`aria-live`, focus rings, reduced motion |
| Clipboard copy, PNG/SVG download, form submission in a real browser | ⚠️ Not run in a browser | The logic was reviewed. The API was tested over HTTP |

The headless browser could not be installed because the session is restricted to the project folder and browser binaries are cached outside it.

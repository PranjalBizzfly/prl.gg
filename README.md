# PRL.gg website

The marketing website for **PRL.gg (Personal Redirect Link)**: 300 statically generated routes built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

```bash
npm install
npm run dev          # http://localhost:3000
npm run validate     # content accuracy and uniqueness checks
npm run build && npm start
npm run qa -- http://localhost:3000      # crawl all 300 routes
npm run smoke -- http://localhost:3000   # functional checks
npm run docs         # regenerate docs/page-inventory.md and docs/sitemap.md
```

- Routes and H1s: `src/content/inventory.ts`
- Verified product facts: `src/content/capabilities.ts`
- Page content: `src/content/pages/*.ts`
- Documentation: `docs/` (start with `project-overview.md`, `content-gap-report.md`, `deployment-guide.md`)

Copy `.env.example` to `.env.local` to configure the site URL, the app URL and the optional contact webhook.

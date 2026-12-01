# Deployment Guide

## Requirements
Node.js 20.9 or later (24 was used in development) and npm.

## Build and run
```bash
npm ci
npm run validate     # content checks (must pass)
npm run build        # prerenders all 300 routes
npm start            # serves on :3000
```

## Environment
Copy `.env.example` to `.env.local` (or set the variables in your host):
```
NEXT_PUBLIC_SITE_URL=https://prl.gg
NEXT_PUBLIC_APP_URL=https://prl.gg
CONTACT_WEBHOOK_URL=            # optional, server-only; the contact form stays "not connected" without it
```

## Hosting options
- **Vercel or any Next.js host:** zero configuration.
- **Node server or container:** `npm run build && npm start` behind a reverse proxy.

## ⚠️ Same-domain cut-over (important)
The live prl.gg domain also serves the product application. If this website replaces the landing page at `https://prl.gg`, the reverse proxy or CDN **must keep routing these paths to the existing application**:

```
/login  /signup  /book-a-call/*  /extension/*  /app/*  /api/v1/*  /assets/*  (and any short-link slug paths)
```

Short links themselves (`prl.gg/<slug>`) are resolved by the existing redirect service. **Every content route in this site is a potential slug collision** (for example `/pricing` and `/about`). Before go-live, PRL.gg must confirm either:
1. that slugs are served from a separate path or host, or
2. a list of reserved slugs covering this site's 300 routes and their first path segments (`features`, `use-cases`, `industries`, `url-shortening`, `slugs`, `destinations`, `analytics`, `utm`, `qr-codes`, `security`, `organization`, `bulk`, `guides`, `resources`, `developers`, `legal`, `platform`, `profiles`, `compare`, `tools`, plus the single-segment pages).

Alternatively, deploy the marketing site on a separate host (for example `www.prl.gg`) and set `NEXT_PUBLIC_SITE_URL` accordingly. This is tracked in `content-gap-report.md`.

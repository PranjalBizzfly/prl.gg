# Technical Architecture

## Rendering
- `app/page.tsx` is the homepage, a static Server Component that embeds the client demos.
- `app/[...slug]/page.tsx` handles every other route. `generateStaticParams` returns all registry slugs and `dynamicParams = false`, so unknown paths return a 404 at the edge without running any server code. Every page is prerendered to static HTML at build time.
- `generateMetadata` builds the title (through the root template `%s | PRL.gg`), description, canonical URL, OG and Twitter tags, and `noindex` for `indexable: false`.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt` from the registry.
- `app/api/contact/route.ts` is the only dynamic route. It runs on the server, and its secret webhook URL never reaches the client.

## Content pipeline
```
inventory.ts (routes, H1, template, purpose)
capabilities.ts (verified facts)
        ↓ written against
pages/*.ts (PageEntry[] per category group) → pages/index.ts → registry.ts
        ↓ checked by
scripts/validate-content.ts  (inventory match, uniqueness, lengths, related links, banned claims, duplicate paragraphs)
scripts/generate-docs.ts     (page-inventory.md and sitemap.md from the data)
```

## Templates
`feature`, `topic`, `use-case`, `industry`, `guide`, `resource`, `developer`, `company` and `compare` use the article layout (contents sidebar, numbered steps for guides, HowTo JSON-LD). `hub` lists its children, `contact` adds contact cards and the form, and `legal` uses a narrow article.

## Environment variables
| Var | Scope | Default | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | https://prl.gg | Canonicals, sitemap, JSON-LD |
| `NEXT_PUBLIC_APP_URL` | public | https://prl.gg | Base for /signup, /login, /book-a-call/, /extension/download |
| `CONTACT_WEBHOOK_URL` | server only | unset | Delivery target for the contact form |

## Dependencies
Runtime: `next`, `react`, `react-dom`, `lucide-react` (icons are tree-shaken) and `qrcode` (only loaded inside the QR demo chunk). There is no CMS, database or analytics SDK.

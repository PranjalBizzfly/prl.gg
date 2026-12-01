# Project Roadmap

## Done in this phase
1. Reference audit, content inventory, feature inventory and brand analysis.
2. A 300-route inventory with a typed content registry and validator.
3. Design system, components, homepage, templates, six interactive demos, and SEO (metadata, JSON-LD, sitemap, robots).
4. Content for all 300 routes, validated.
5. QA: typecheck, lint, production build and a crawl of every route. See `testing-report.md`.

## Blocked on PRL.gg (client input required): see `content-gap-report.md`
| Item | Unblocks |
|---|---|
| Legal policy texts (privacy, terms, cookies, acceptable use, abuse process) | The 5 legal pages: remove noindex and the placeholder notice |
| Pricing, plan names and limits | /pricing |
| Public contact email or inbox and `CONTACT_WEBHOOK_URL` | /contact form delivery |
| Company details (team, history, location, entity) | /about |
| Per-role permissions; supported browsers for the extension | Security role pages, extension pages |
| Folders/tags status (homepage vs release notes) | Organization copy |
| API plans (scope, timing, access) | Developer pages |
| Slug and route collision plan for same-domain hosting | Go-live (see `deployment-guide.md`) |
| Real product screenshots (optional) | Replacing the illustrative UI mock-ups |

## Next phase (recommended)
- Lighthouse and real-device testing on staging, including Safari iOS and Android Chrome.
- Connect a privacy-respecting web analytics tool, once the client chooses one and the cookie policy covers it.
- Move content to a CMS if non-developers will edit it. The `PageEntry` schema maps directly to a CMS model.
- Add a search box over the registry (titles and descriptions) if analytics show heavy hub usage.

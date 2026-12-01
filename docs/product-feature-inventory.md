# Product Feature Inventory

The machine-readable source of truth is [`src/content/capabilities.ts`](../src/content/capabilities.ts). Every content page lists the capability ids it relies on, and `scripts/validate-content.ts` rejects unknown ids.

Sources: **H** = homepage copy · **R** = in-product release notes (app 1.28.0) · **L** = live route.

| Capability | Status | Source | Verified facts (summary) |
|---|---|---|---|
| URL shortening | Live | H | Long URL → PRL.gg/slug; redirects "in milliseconds" (no figure published) |
| Custom slugs | Live | H | Meaningful slugs instead of random characters |
| Many slugs, one destination | Live | H | Per-channel slugs reporting separately |
| Branded links | Live | H | Readable branded slugs. **Custom domains not documented** |
| Link dashboard / Links list | Live | H, R | Search, filter, edit; At a glance row; Mine/Workspace; created/edited by; unique visitors column; group edit; export >50 links as a bulk file |
| Link status | Live | H | Active, Expired, Protected, Disabled |
| Stepped link creation | Live | R | Link → UTM Tracking → Security → Scheduling → Review; one link or one per place; Test destination |
| QR codes | Live | H, R | Every link; PNG, SVG, branded frame; colours; scan-tested designs; scans tracked; destination editable |
| UTM builder and library | Live | H, R | Five UTM tags; saved places with medium, spots and terms; Excel/CSV import; source-mismatch check |
| Referrer/affiliate/coupon crediting | Live | R | utm_referral, utm_affiliate, utm_coupon_code; library tabs; report columns; campaign default coupon |
| Analytics | Live | H, R | Clicks, uniques, timeline, sources, referrers, devices, browsers, countries; trend granularity; comparison; custom ranges; heatmap; country filter; live counts; prefetch de-duplication |
| Link expiration | Live | H | Expiry date and time; automatic disable; extend or reactivate |
| Click limits / one-time links | Live | R | Disable after N clicks |
| Country allow/block | Live | R | Per-link rule |
| Password protection | Live | H | Change or remove at any time; still tracked. **No encryption claim** |
| Disable links | Live | H | Instant switch-off |
| Destination management | Live | H | Repoint without changing the shared link or QR |
| HTTPS redirects | Live | H | HTTPS end to end; link-level rules |
| Sharing | Live | H | Copy and share to WhatsApp, Facebook, Instagram, LinkedIn, email, SMS |
| Campaigns | Live | H, R | Group, totals, add existing links, move with utm_campaign choice, archive, delete, default coupon |
| Folders / tags | **Conflict** | H vs R | Homepage claims folders; release notes say folders were removed. Not promoted |
| Bulk upload | Live | H, R | CSV/Excel; sample and column guide; errors and warnings file; upload history and per-row results |
| Team roles and access | Live | H, R | Owner, Admin, Manager, Member, Viewer; create/edit/disable/view; team activity; device sign-out |
| Link history | Live | R | Who changed what, when, and the previous value |
| Activity logs | Live | R | Sign-ins, actions, emails, data changes; export |
| Issues and link health | Live | R | Source-mismatch issues; link health scanning |
| Notifications | Live | R | Daily click summary; Notifications page |
| Profiles (link-in-bio) | Live | R | Creator/Business/Personal/Event; design options; social icons; analytics |
| Browser extension | Live | H, L, R | `/extension/download`. Supported browsers not documented |
| Workspaces and settings | Live | R | Workspace timezone; Mine/Workspace |
| Support | Live | R, L | In-app Support, live chat (when enabled), feature suggestions; sales booking at /book-a-call/ |
| Subscription plans | Live | R | Plans exist and can be changed or cancelled. **No public prices or plan names** |
| API and developer integrations | **Future** | H | "Designed with future API integrations in mind". **Not available**; no endpoints, SDKs or webhooks published |

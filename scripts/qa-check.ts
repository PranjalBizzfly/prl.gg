/**
 * Crawls a running build (default http://localhost:3000) and checks every route:
 * status 200, exactly one <h1>, unique <title> and meta description, canonical,
 * no broken internal links, no broken images/assets, unknown routes → 404.
 * Run: npm run build && npm start  (in another shell)  then  npm run qa [baseUrl]
 */
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { inventory } from "../src/content/inventory.ts";
import type { PageEntry } from "../src/content/types.ts";

// Pages intentionally set to noindex (indexable: false) in content.
const pagesDir = join(import.meta.dirname, "../src/content/pages");
const noindex = new Set<string>();
for (const f of readdirSync(pagesDir).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  for (const p of (await import(pathToFileURL(join(pagesDir, f)).href)).default as PageEntry[]) if (p.indexable === false) noindex.add("/" + p.slug);
}

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const routes = inventory.flatMap((c) => c.rows.map(([s]) => "/" + s));
const errors: string[] = [];
const titles = new Map<string, string>();
const descs = new Map<string, string>();
const linked = new Set<string>();
const assets = new Set<string>();

const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');

async function check(route: string) {
  const res = await fetch(base + route);
  if (res.status !== 200) return errors.push(`${route}: HTTP ${res.status}`);
  const html = await res.text();
  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) errors.push(`${route}: ${h1} <h1> elements`);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  if (!title) errors.push(`${route}: missing <title>`);
  if (!desc) errors.push(`${route}: missing meta description`);
  if (titles.has(title)) errors.push(`${route}: duplicate title with ${titles.get(title)}`);
  if (descs.has(desc)) errors.push(`${route}: duplicate description with ${descs.get(desc)}`);
  titles.set(title, route);
  descs.set(desc, route);
  if (!/<link rel="canonical"/.test(html)) errors.push(`${route}: missing canonical`);
  const isNoindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  if (isNoindex && !noindex.has(route)) errors.push(`${route}: unexpected noindex`);
  if (!isNoindex && noindex.has(route)) errors.push(`${route}: should be noindex but is indexable`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) linked.add(m[1] === "" ? "/" : m[1]);
  for (const m of html.matchAll(/(?:src|srcSet)="(\/[^" ,]+)/g)) assets.add(m[1]);
  if (/<img(?![^>]*\balt=)[^>]*>/.test(html)) errors.push(`${route}: <img> without alt`);
}

const queue = [...routes];
await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) await check(queue.shift()!); }));

const known = new Set(routes);
for (const l of linked) {
  if (known.has(l) || l.startsWith("/_next/") || l.startsWith("/brand/") || l === "/og-image.png") continue;
  errors.push(`broken internal link: ${l}`);
}
for (const a of assets) {
  const r = await fetch(base + a.replace(/&amp;/g, "&"));
  if (r.status !== 200) errors.push(`broken asset ${a}: HTTP ${r.status}`);
}
for (const p of ["/sitemap.xml", "/robots.txt", "/og-image.png", "/brand/prl-icon.svg"]) {
  const r = await fetch(base + p);
  if (r.status !== 200) errors.push(`${p}: HTTP ${r.status}`);
}
const sm = await (await fetch(base + "/sitemap.xml")).text();
const smCount = sm.match(/<loc>/g)?.length ?? 0;
const smPaths = new Set([...sm.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/"));
for (const r of noindex) if (smPaths.has(r)) errors.push(`sitemap lists noindex page ${r}`);
if (smCount !== routes.length - noindex.size) errors.push(`sitemap has ${smCount} entries, expected ${routes.length - noindex.size}`);
const nf = await fetch(base + "/this-route-does-not-exist");
if (nf.status !== 404) errors.push(`unknown route returned ${nf.status}, expected 404`);

for (const e of errors) console.log("ERROR", e);
console.log(`\n${routes.length} routes crawled · ${linked.size} unique internal links · ${assets.size} assets · sitemap entries: ${smCount} · ${errors.length} errors`);
process.exit(errors.length ? 1 : 0);

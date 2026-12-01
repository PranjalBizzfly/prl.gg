/**
 * Checks that every URL in the client's "Master Website & Subdomain Architecture"
 * spec (all sections except section 6) maps to a real route with real content.
 * Run: node --experimental-strip-types scripts/spec-coverage.ts
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { inventory } from "../src/content/inventory.ts";
import type { PageEntry } from "../src/content/types.ts";

// Section 1 (rows 3–75; rows 1–2 are the domain and its www alias → homepage + host config).
const section1 = [
  "about", "about/our-story", "about/mission-vision", "about/values", "about/leadership", "about/team", "about/locations", "about/awards",
  "products", "services", "solutions", "industries", "customers", "case-studies", "testimonials", "success-stories",
  "resources", "blog", "insights", "guides", "reports", "whitepapers", "webinars", "events",
  "partners", "partners/become-a-partner", "partners/find-a-partner", "vendors", "vendors/become-a-vendor", "vendors/requirements", "vendors/policies",
  "affiliates", "affiliates/join", "affiliates/terms", "careers", "news", "media", "investors", "sustainability", "esg", "csr", "governance",
  "trust", "trust/security", "trust/privacy", "trust/compliance", "trust/certifications", "trust/responsible-disclosure",
  "feedback", "feedback/complaints", "speak-up", "speak-up/anonymous-report", "speak-up/ethics", "speak-up/workplace", "speak-up/whistleblower",
  "support", "support/help-centre", "support/faq", "support/contact",
  "contact", "contact/sales", "contact/media", "contact/partners", "contact/locations",
  "legal", "legal/terms", "legal/privacy", "legal/cookies", "legal/accessibility", "legal/notices", "legal/disclaimer", "legal/licenses", "legal/dpa",
];
// Sections 2–5: subdomains → /ecosystem/<name> (served at <name>.prl.gg by src/proxy.ts).
const subdomains = [
  "account", "portal", "support", "community", "academy", "billing", "onboarding", "feedback",
  "partners", "vendors", "affiliates", "resellers", "marketplace", "procurement",
  "developers", "docs", "api", "status", "integrations", "sandbox", "labs", "changelog",
  "careers", "trust", "media", "investors", "sustainability",
];
// Section 7: promotional campaigns.
const deals = [
  "black-friday", "cyber-monday", "11-11-singles-day", "christmas", "new-year", "boxing-day", "year-end-clearance", "easter", "valentines-day",
  "summer-sale", "back-to-business", "spring-sale", "anniversary", "founders-day", "flash-sale", "lifetime-deal", "startup-small-business",
  "world-productivity-day", "halloween", "secret-deal",
];

const expected = [...section1, ...subdomains.map((s) => `ecosystem/${s}`), ...deals.map((d) => `deals/${d}`)];
const routes = new Set(inventory.flatMap((c) => c.rows.map(([s]) => s)));

const dir = join(import.meta.dirname, "../src/content/pages");
const content = new Map<string, PageEntry>();
for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  for (const p of (await import(pathToFileURL(join(dir, f)).href)).default as PageEntry[]) content.set(p.slug, p);
}
const words = (p: PageEntry) =>
  [p.intro, ...p.sections.flatMap((s) => [...s.body, ...(s.bullets ?? []), ...(s.steps ?? []).map((x) => x.body), s.note ?? ""]), ...p.faqs.map((f) => f.a)]
    .join(" ").split(/\s+/).filter(Boolean).length;

const MIN_WORDS = Number(process.argv[2] ?? 350);
const missingRoute = expected.filter((s) => !routes.has(s));
const missingContent = expected.filter((s) => routes.has(s) && !content.has(s));
const thin = expected.filter((s) => content.has(s)).map((s) => [s, words(content.get(s)!)] as const).filter(([, w]) => w < MIN_WORDS);

console.log(`Spec URLs (excluding section 6): ${expected.length} + homepage`);
console.log(`  section 1: ${section1.length} · subdomains: ${subdomains.length} · deals: ${deals.length}`);
console.log(`Missing route:   ${missingRoute.length ? missingRoute.join(", ") : "none"}`);
console.log(`Missing content: ${missingContent.length ? missingContent.join(", ") : "none"}`);
console.log(`Below ${MIN_WORDS} words: ${thin.length ? "\n  " + thin.map(([s, w]) => `${s} (${w})`).join("\n  ") : "none"}`);
// Footer coverage: every spec page must be linked from the footer of the built homepage
// (the footer is rendered by the root layout, so it is identical on every page).
let missingFooter: string[] = [];
const built = join(import.meta.dirname, "../.next/server/app/index.html");
if (existsSync(built)) {
  const html = readFileSync(built, "utf8");
  const footer = html.slice(html.indexOf("<footer"), html.indexOf("</footer>"));
  const links = new Set([...footer.matchAll(/href="(\/[^"#]*)"/g)].map((m) => m[1]));
  missingFooter = expected.filter((s) => !links.has("/" + s));
  console.log(`In footer:       ${expected.length - missingFooter.length}/${expected.length}${missingFooter.length ? " · missing: " + missingFooter.join(", ") : ""}`);
} else {
  console.log("In footer:       (run `npm run build` first to check)");
}

process.exit(missingRoute.length || missingContent.length || thin.length || missingFooter.length ? 1 : 0);

/**
 * Validates every content file in src/content/pages against the inventory and
 * the accuracy rules. Run: node --experimental-strip-types scripts/validate-content.ts [file-filter]
 *
 * Fails (exit 1) on errors; prints warnings separately.
 */
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { inventory } from "../src/content/inventory.ts";
import { capabilities } from "../src/content/capabilities.ts";
import type { PageEntry } from "../src/content/types.ts";

const filter = process.argv[2];
const dir = join(import.meta.dirname, "../src/content/pages");
const files = readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts");

const inv = new Map<string, { h1: string; template: string; category: string; demo?: string }>();
for (const c of inventory) for (const [slug, h1, template, , demo] of c.rows) inv.set(slug, { h1, template, category: c.key, demo });
const capIds = new Set(capabilities.map((c) => c.id));
const futureCaps = new Set(capabilities.filter((c) => c.status !== "live").map((c) => c.id));

const errors: string[] = [];
const warnings: string[] = [];
const all: PageEntry[] = [];

for (const f of files) {
  if (filter && !f.includes(filter)) continue;
  const mod = await import(pathToFileURL(join(dir, f)).href);
  const pages: PageEntry[] = mod.default ?? mod.pages;
  if (!Array.isArray(pages)) { errors.push(`${f}: must export default PageEntry[]`); continue; }
  for (const p of pages) all.push({ ...p, _file: f } as PageEntry & { _file: string });
}

const seen = new Map<string, string>();
const seenTitle = new Map<string, string>();
const seenDesc = new Map<string, string>();
const paragraphs = new Map<string, string>();

const banned: [RegExp, string][] = [
  [/\b(api key|endpoint|sdk|webhook)s?\b/i, "mentions API/SDK/webhook — only allowed when clearly framed as future/not available"],
  [/\$\s?\d|₹\s?\d|€\s?\d|£\s?\d|\bper month\b|\/mo\b/i, "looks like pricing"],
  [/\bfolders?\b/i, "mentions folders (conflicting capability)"],
  [/\b(gdpr|soc ?2|iso ?27001|hipaa|encrypt(ed|ion)?|end-to-end)\b/i, "compliance/encryption claim"],
  [/\b\d{1,3}(,\d{3})+\+?\s+(customers|users|businesses|links created)|\btrusted by\b/i, "invented social proof/statistic"],
  [/\bcustom domains?\b/i, "custom domains are not documented"],
  [/\b(testimonial|case study)\b/i, "testimonial/case study"],
];

for (const p of all as (PageEntry & { _file: string })[]) {
  const where = `${p._file} → ${p.slug}`;
  const i = inv.get(p.slug);
  if (!i) { errors.push(`${where}: slug not in inventory`); continue; }
  if (seen.has(p.slug)) errors.push(`${where}: duplicate slug (also in ${seen.get(p.slug)})`);
  seen.set(p.slug, p._file);
  if (p.title !== i.h1) errors.push(`${where}: title must equal inventory H1 "${i.h1}"`);
  if (p.template !== i.template) errors.push(`${where}: template must be "${i.template}"`);
  if (p.category !== i.category) errors.push(`${where}: category must be "${i.category}"`);
  if ((p.demo ?? undefined) !== (i.demo ?? undefined)) errors.push(`${where}: demo must be ${i.demo ?? "unset"}`);
  if (!p.seoTitle || p.seoTitle.length > 62) errors.push(`${where}: seoTitle missing or > 62 chars (${p.seoTitle?.length})`);
  if (/\|\s*PRL\.gg\s*$/.test(p.seoTitle ?? "")) errors.push(`${where}: seoTitle must not include the " | PRL.gg" suffix`);
  if (!p.description || p.description.length < 110 || p.description.length > 165) errors.push(`${where}: description must be 110–165 chars (${p.description?.length})`);
  const t = p.seoTitle?.toLowerCase(); if (seenTitle.has(t)) errors.push(`${where}: duplicate seoTitle with ${seenTitle.get(t)}`); seenTitle.set(t, p.slug);
  const d = p.description?.toLowerCase(); if (seenDesc.has(d)) errors.push(`${where}: duplicate description with ${seenDesc.get(d)}`); seenDesc.set(d, p.slug);
  if (!p.eyebrow || !p.intro || !p.audience || !p.intent) errors.push(`${where}: eyebrow/intro/audience/intent required`);
  // Every page, including legal and hub pages, must carry proper content.
  const hub = p.template === "hub";
  if (!Array.isArray(p.sections) || p.sections.length < (hub ? 4 : 5)) errors.push(`${where}: needs ≥${hub ? 4 : 5} sections`);
  if (!Array.isArray(p.faqs) || p.faqs.length < (hub ? 4 : 5)) errors.push(`${where}: needs ≥${hub ? 4 : 5} faqs`);
  if (!Array.isArray(p.related) || p.related.length < 3) errors.push(`${where}: needs ≥3 related`);
  for (const r of p.related ?? []) if (!inv.has(r) || r === p.slug) errors.push(`${where}: related "${r}" is not a valid other inventory slug`);
  for (const c of p.capabilities ?? []) if (!capIds.has(c)) errors.push(`${where}: unknown capability "${c}"`);
  if (!["verified", "needs-client-input"].includes(p.status)) errors.push(`${where}: invalid status`);

  const text = [p.intro, ...p.sections.flatMap((s) => [s.heading, ...s.body, ...(s.bullets ?? []), ...(s.steps ?? []).flatMap((x) => [x.title, x.body]), s.note ?? ""]), ...p.faqs.flatMap((f) => [f.q, f.a])].join("\n");
  const words = text.split(/\s+/).filter(Boolean).length;
  const min = p.template === "hub" ? 600 : 800;
  if (words < min) errors.push(`${where}: only ${words} words (min ${min})`);
  const usesFuture = (p.capabilities ?? []).some((c) => futureCaps.has(c));
  for (const [re, msg] of banned) {
    const m = text.match(re);
    if (!m) continue;
    if (msg.startsWith("mentions API") && (usesFuture || p.category === "developers")) continue;
    if (msg.startsWith("mentions folders") && /not|no longer|removed/i.test(text)) { warnings.push(`${where}: ${msg} ("${m[0]}") — check framing`); continue; }
    warnings.push(`${where}: ${msg} ("${m[0]}")`);
  }
  for (const para of p.sections.flatMap((s) => s.body)) {
    const key = para.trim().toLowerCase();
    if (key.length < 60) continue;
    if (paragraphs.has(key)) errors.push(`${where}: paragraph duplicated from ${paragraphs.get(key)}`);
    paragraphs.set(key, p.slug);
  }
}

if (!filter) for (const slug of inv.keys()) if (slug !== "" && !seen.has(slug)) errors.push(`missing content for "${slug}"`);

for (const w of warnings) console.log("WARN ", w);
for (const e of errors) console.log("ERROR", e);
console.log(`\n${all.length} pages checked · ${errors.length} errors · ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);

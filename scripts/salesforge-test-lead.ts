/**
 * Sends test leads to Salesforge through the same sender and forms list the site uses (no retries).
 *   npm run salesforge:test -- --form contact
 *   npm run salesforge:test -- --all
 *   npm run salesforge:test -- --resend lead.json   (a "NOT delivered" log line, or just its JSON)
 * Exit code 0 = every lead sent was delivered, else 1.
 */
import { readFileSync } from "node:fs";
import { SALESFORGE_FORMS } from "../src/lib/salesforge-forms.ts";
import { envSettings, sendLeadToSalesforge, type SendResult } from "../src/lib/salesforge.ts";

const args = process.argv.slice(2);
const arg = (n: string) => args[args.indexOf(n) + 1];
const cc = (envSettings()().countryCode ?? "").replace(/\D/g, "");
const digits = () => String(Math.floor(1e9 + Math.random() * 9e9));

function sample(formId: string): Record<string, string> {
  const f = SALESFORGE_FORMS[formId];
  const v: Record<string, string> = {};
  const set = (k: string | undefined, val: string) => k && (v[k] = val);
  set(f.fields.name, `Test Lead (${formId})`);
  set(f.fields.phone, (cc ? `+${cc}` : "") + digits());
  set(f.fields.email, "test.lead@example.com");
  set(f.fields.notes, "Test from prl.gg");
  for (const e of f.extras ?? []) v[e] = "test";
  if (f.product && "field" in f.product) v[f.product.field] = f.product.options[0];
  return v;
}

async function run(formId: string): Promise<SendResult> {
  const r = await sendLeadToSalesforge(formId, sample(formId), { page: { url: "https://prl.gg/contact", title: "Contact" } }, { retries: 0 });
  console.log(`${formId} · ${r.listener ?? "none"} · ${r.status ?? "-"} · ${r.body}`);
  return r;
}

const results: SendResult[] = [];
if (args.includes("--all")) for (const id of Object.keys(SALESFORGE_FORMS)) results.push(await run(id));
else if (args.includes("--form")) {
  const id = arg("--form");
  if (!SALESFORGE_FORMS[id]) { console.error(`Unknown form "${id}". Forms: ${Object.keys(SALESFORGE_FORMS).join(", ")}`); process.exit(1); }
  results.push(await run(id));
} else if (args.includes("--resend")) {
  const text = readFileSync(arg("--resend"), "utf8").trim();
  const json = JSON.parse(text.slice(text.indexOf("{")));
  const body = json.body ?? json;
  const r = await sendLeadToSalesforge(body.form?.id ?? json.formId, {}, {}, { retries: 0, body });
  console.log(`${r.formId} · ${r.listener ?? "none"} · ${r.status ?? "-"} · ${r.body}`);
  results.push(r);
} else {
  console.error("Use --form <id>, --all or --resend <file>");
  process.exit(1);
}
process.exit(results.length && results.every((r) => r.delivered) ? 0 : 1);

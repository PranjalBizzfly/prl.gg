import { randomUUID } from "node:crypto";
import { Webhook } from "standardwebhooks";
import { SALESFORGE_FORMS, type SalesforgeForm } from "./salesforge-forms.ts";

/**
 * Sends a lead to a Salesforge inbound webhook (standard flat format).
 *
 * Limits to know about:
 * - Retries are held in memory: they are lost on a restart/deploy, and on serverless the whole
 *   retry window (~36 s + 4 x 10 s timeouts) can exceed the function time limit. On such a host
 *   lower `retries`/`delaysMs`, or move the send to a queue.
 * - The "NOT delivered" log line holds the visitor's personal data (name, phone, email, message).
 *   Keep log access restricted. Delivered leads are never logged.
 * - No admin area or settings store exists on this site, so settings come from env vars only.
 */

export interface LeadContext {
  page?: { url?: string; title?: string };
  utm?: Partial<Record<"source" | "medium" | "campaign" | "term" | "content", string>>;
}

export interface SendResult {
  delivered: boolean;
  status: number | null;
  body: string;
  webhookId: string;
  formId: string;
  listener: string | null;
  fallback: boolean;
}

export interface SalesforgeSettings {
  url?: string;
  secret?: string;
  token?: string;
}
export interface SendOptions {
  retries?: number;
  timeoutMs?: number;
  delaysMs?: number[];
  fetch?: typeof fetch;
  /** Settings reader or fixed values: (route) => settings of that listener; `countryCode` is global. */
  settings?: SalesforgeReader;
  env?: Record<string, string | undefined>;
  logger?: Pick<Console, "warn" | "error" | "info">;
  forms?: Record<string, SalesforgeForm>;
  /** Resend: send this exact body instead of building one. */
  body?: Record<string, unknown>;
}
export type SalesforgeReader = (route?: string) => SalesforgeSettings & { countryCode?: string };

/** One settings reader (env vars only on this site). */
export function envSettings(env: Record<string, string | undefined> = process.env): SalesforgeReader {
  return (route) => {
    const sfx = route ? `_${route.toUpperCase()}` : "";
    const get = (n: string) => env[`SALESFORGE_INBOUND_${n}${sfx}`]?.trim() || undefined;
    return { url: get("URL"), secret: get("SECRET"), token: get("TOKEN"), countryCode: env.SALESFORGE_DEFAULT_COUNTRY_CODE?.trim() || undefined };
  };
}

const warned = new Set<string>();
function warnOnce(logger: Pick<Console, "warn">, key: string, msg: string) {
  if (warned.has(key)) return;
  warned.add(key);
  logger.warn(msg);
}
export const _resetWarnings = () => warned.clear();

const cut = (v: unknown, n = 200) => (typeof v === "string" ? v.trim().slice(0, n) : "");

/** Phone to international form when possible. */
export function normalizePhone(raw: string, countryCode?: string): string {
  let p = raw.replace(/[\s\-.()]/g, "");
  if (!p) return "";
  if (p.startsWith("+")) return p;
  if (p.startsWith("00")) return "+" + p.slice(2);
  const cc = countryCode?.replace(/\D/g, "");
  if (!cc) return p;
  if (p.startsWith("0")) p = p.slice(1);
  if (p.startsWith(cc) && p.length - cc.length >= 8) return "+" + p;
  return "+" + cc + p;
}

const LEAD_KEYS = new Set(["name", "first_name", "last_name", "phone", "email", "city", "state", "pincode", "language", "notes", "product", "external_id", "form", "page", "utm"]);

export function buildBody(formId: string, form: SalesforgeForm, submitted: Record<string, unknown>, context: LeadContext, countryCode?: string): Record<string, unknown> {
  const body: Record<string, unknown> = {};
  for (const [leadKey, theirs] of Object.entries(form.fields)) {
    const v = cut(submitted[theirs as string], leadKey === "notes" ? 4000 : 200);
    if (v) body[leadKey] = v;
  }
  if (typeof body.phone === "string") {
    const p = normalizePhone(body.phone, countryCode);
    if (p) body.phone = p;
    else delete body.phone;
  }
  const product = form.product;
  if (product) {
    const p = "fixed" in product ? product.fixed : "field" in product ? cut(submitted[product.field]) : cut(context.page?.title);
    if (p) body.product = p;
  }
  for (const key of form.extras ?? []) {
    if (/pass|card|otp|token|secret|cvv/i.test(key)) continue;
    const v = cut(submitted[key]);
    if (!v) continue;
    body[LEAD_KEYS.has(key) ? `form_${key}` : key] = v;
  }
  body.external_id = randomUUID();
  body.form = { id: formId, name: form.name };
  const url = cut(context.page?.url, 2000);
  const title = cut(context.page?.title);
  if (url || title) body.page = { ...(url && { url }), ...(title && { title }) };
  const utm: Record<string, string> = {};
  for (const k of ["source", "medium", "campaign", "term", "content"] as const) {
    const v = cut(context.utm?.[k]);
    if (v) utm[k] = v;
  }
  if (Object.keys(utm).length) body.utm = utm;
  return body;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const isRetry = (s: number) => s === 408 || s === 429 || s >= 500;

/** Never throws. */
export async function sendLeadToSalesforge(formId: string, submitted: Record<string, unknown>, context: LeadContext = {}, options: SendOptions = {}): Promise<SendResult> {
  const logger = options.logger ?? console;
  const forms = options.forms ?? SALESFORGE_FORMS;
  const result: SendResult = { delivered: false, status: null, body: "", webhookId: "", formId, listener: null, fallback: false };
  try {
    const form = forms[formId];
    if (!form) {
      logger.error(`Salesforge: unknown form id "${formId}", nothing sent`);
      return result;
    }
    if (form.enabled === false) return result;

    const read = options.settings ?? envSettings(options.env);
    const def = read();
    let used = def;
    let listener: string | null = "default";
    const wanted = form.route;
    if (wanted) {
      const r = read(wanted);
      if (r.url) {
        used = r;
        listener = wanted;
      } else if (def.url) {
        result.fallback = true;
        warnOnce(logger, `route:${wanted}`, `Salesforge: route ${wanted} has no URL, using the default listener`);
      }
    }
    const body = options.body ?? buildBody(formId, form, submitted, context, def.countryCode);
    const externalId = String(body.external_id ?? randomUUID());
    body.external_id = externalId;
    result.webhookId = `lead_${externalId}`;

    if (!used.url) {
      warnOnce(logger, "no-listener", "Salesforge: no inbound URL configured, leads are not delivered");
      return notDelivered(result, body, logger, null);
    }
    result.listener = listener;

    const timeoutMs = options.timeoutMs ?? 10_000;
    const retries = options.retries ?? 3;
    const delays = options.delaysMs ?? [1000, 5000, 30_000];
    const doFetch = options.fetch ?? fetch;
    const payload = JSON.stringify(body);

    for (let attempt = 0; attempt <= retries; attempt++) {
      const headers: Record<string, string> = { "content-type": "application/json", "webhook-id": result.webhookId };
      if (used.secret) {
        const ts = new Date();
        headers["webhook-timestamp"] = String(Math.floor(ts.getTime() / 1000));
        headers["webhook-signature"] = new Webhook(used.secret).sign(result.webhookId, ts, payload);
      } else if (used.token) {
        headers.authorization = `Bearer ${used.token}`;
      }
      let retry = false;
      try {
        const res = await doFetch(used.url, { method: "POST", headers, body: payload, signal: AbortSignal.timeout(timeoutMs) });
        result.status = res.status;
        result.body = (await res.text().catch(() => "")).slice(0, 2000);
        const s = res.status;
        if ((s >= 200 && s < 300) || s === 409) {
          result.delivered = true;
          if (s === 202 && /"status"\s*:\s*"test"/.test(result.body)) logger.info(`Salesforge: ${formId} received in test mode`);
          if (s === 202 && /needs_review/.test(result.body)) logger.warn(`Salesforge: ${formId} lead needs review (name or phone missing)`);
          return result;
        }
        retry = isRetry(s);
      } catch (err) {
        result.status = null;
        result.body = err instanceof Error ? err.message : String(err);
        retry = true;
      }
      if (!retry || attempt === retries) break;
      await sleep(delays[Math.min(attempt, delays.length - 1)] ?? 0);
    }
    return notDelivered(result, body, logger, result.listener);
  } catch (err) {
    logger.error("Salesforge: unexpected error", err instanceof Error ? err.message : err);
    return result;
  }
}

function notDelivered(result: SendResult, body: Record<string, unknown>, logger: Pick<Console, "error">, listener: string | null): SendResult {
  logger.error("Salesforge lead NOT delivered " + JSON.stringify({ formId: result.formId, listener, status: result.status, webhookId: result.webhookId, body }));
  return result;
}

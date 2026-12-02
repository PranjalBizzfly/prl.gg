import { NextResponse, after } from "next/server";
import { validateAll, type ContactValues } from "@/lib/contact-validation";
import { countryByIso } from "@/lib/countries";
import { sendLeadToSalesforge, type LeadContext } from "@/lib/salesforge";

/**
 * Contact form endpoint. Runs the same field rules as the browser form
 * (src/lib/contact-validation.ts) and returns field errors with HTTP 422.
 * Valid submissions are sent to Salesforge after the response (src/lib/salesforge.ts).
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  const str = (k: keyof ContactValues) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const data: ContactValues = {
    name: str("name"),
    email: str("email"),
    country: str("country"),
    phone: str("phone"),
    company: str("company"),
    topic: str("topic"),
    message: str("message"),
  };

  const errors = validateAll(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  // Never fake success: with no Salesforge listener the lead could not be delivered, so say so.
  // (The form shows "not connected yet" and points to the booking link.)
  if (!process.env.SALESFORGE_INBOUND_URL?.trim()) return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });

  // Respond first, then send to Salesforge in the background (never blocks the visitor).
  const dial = countryByIso(data.country)?.dial ?? "";
  const ctx = readContext(body);
  after(() => sendLeadToSalesforge("contact", { ...data, phone: dial ? `+${dial}${data.phone}` : data.phone }, ctx));
  return NextResponse.json({ ok: true });
}

function readContext(body: Record<string, unknown>): LeadContext {
  const obj = (v: unknown) => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
  const s = (v: unknown) => (typeof v === "string" ? v : undefined);
  const page = obj(body.page);
  const utm = obj(body.utm);
  return {
    page: { url: s(page.url), title: s(page.title) },
    utm: { source: s(utm.source), medium: s(utm.medium), campaign: s(utm.campaign), term: s(utm.term), content: s(utm.content) },
  };
}

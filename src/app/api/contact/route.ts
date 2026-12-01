import { NextResponse } from "next/server";
import { validateAll, type ContactValues } from "@/lib/contact-validation";

/**
 * Contact form endpoint. Runs the same field rules as the browser form
 * (src/lib/contact-validation.ts) and returns field errors with HTTP 422.
 *
 * Valid submissions are always accepted. When CONTACT_WEBHOOK_URL is set
 * (server-side only) they are forwarded there; until then they are only
 * written to the server log.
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

  const hook = process.env.CONTACT_WEBHOOK_URL;
  // No delivery set up yet: accept the submission so the form completes,
  // and record it in the server log. Set CONTACT_WEBHOOK_URL later to deliver.
  if (!hook) {
    console.info("contact form submission (no webhook configured)", { ...data, receivedAt: new Date().toISOString() });
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...data, source: "prl.gg website", receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("contact webhook failed", err);
    return NextResponse.json({ ok: false, error: "delivery-failed" }, { status: 502 });
  }
}

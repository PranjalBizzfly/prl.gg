"use client";

import { useId, useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";
import { DEFAULT_COUNTRY } from "@/lib/countries";
import { FIELD_ORDER, validateAll, validateField, type ContactField, type ContactValues } from "@/lib/contact-validation";
import { CountrySelect } from "./CountrySelect";

declare global {
  interface Window {
    salesforgeTracking?: () => { page: { url: string; title: string }; utm: Record<string, string> };
  }
}

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string; offline?: boolean };
type Errors = Partial<Record<ContactField, string>>;

/**
 * Contact form with live validation:
 * - errors show while typing, but only once the user has typed something wrong;
 * - an empty field shows nothing until it is left (blur) or the form is submitted;
 * - errors clear as soon as the value becomes valid;
 * - on submit every field is checked, all errors show and the first invalid field gets focus.
 * The server repeats the same checks (src/lib/contact-validation.ts).
 */
export function ContactForm({ defaultTopic = "sales" }: { defaultTopic?: string }) {
  const id = useId();
  const [values, setValues] = useState<ContactValues>({ name: "", email: "", country: DEFAULT_COUNTRY, phone: "", company: "", topic: defaultTopic, message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const focusField = (f: ContactField) => document.getElementById(`${id}-${f}`)?.focus();

  function update(field: ContactField, raw: string) {
    const value = field === "phone" ? raw.replace(/\D/g, "") : raw; // phone accepts digits only
    const next = { ...values, [field]: value };
    setValues(next);
    const err = validateField(field, next);
    setErrors((e) => {
      const copy = { ...e };
      // Show an error while typing only when something has been typed (or the field was already touched).
      if (err && (value.trim() !== "" || touched[field])) copy[field] = err;
      else delete copy[field];
      // Re-check the phone when the country changes.
      if (field === "country" && (next.phone || touched.phone)) {
        const pe = validateField("phone", next);
        if (pe) copy.phone = pe;
        else delete copy.phone;
      }
      return copy;
    });
  }

  function blur(field: ContactField) {
    setTouched((t) => ({ ...t, [field]: true }));
    const err = validateField(field, values);
    setErrors((e) => {
      const copy = { ...e };
      if (err) copy[field] = err;
      else delete copy[field];
      return copy;
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()])) as unknown as ContactValues;
    const all = validateAll(trimmed);
    setErrors(all);
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
    const first = FIELD_ORDER.find((f) => all[f]);
    if (first) {
      focusField(first);
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const website = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...trimmed, website, ...(window.salesforgeTracking?.() ?? {}) }) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) return setStatus({ kind: "sent" });
      if (res.status === 422 && json.errors) {
        setErrors(json.errors);
        const f = FIELD_ORDER.find((k) => json.errors[k]);
        if (f) focusField(f);
        return setStatus({ kind: "idle" });
      }
      if (json.error === "not-configured") return setStatus({ kind: "error", offline: true, message: "This form isn't connected to an inbox yet, so your message was not sent." });
      setStatus({ kind: "error", message: "Your message couldn't be delivered. Please try again in a moment." });
    } catch {
      setStatus({ kind: "error", message: "Check your connection and try again." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="card p-6" role="status">
        <h3 className="text-lg font-bold">Message Sent</h3>
        <p className="mt-2 text-sm">Thank you. The PRL.gg team has received your message.</p>
      </div>
    );
  }

  const describe = (f: ContactField) => (errors[f] ? `${id}-${f}-e` : undefined);
  const err = (f: ContactField) => errors[f] && <p id={`${id}-${f}-e`} className="mt-1 text-xs text-danger">{errors[f]}</p>;
  const common = (f: ContactField) => ({
    id: `${id}-${f}`,
    name: f,
    value: values[f],
    "aria-invalid": !!errors[f],
    "aria-describedby": describe(f),
    onBlur: () => blur(f),
  });

  return (
    <form className="card grid gap-4 p-5 sm:p-6" onSubmit={onSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="label">Name *</label>
          <input {...common("name")} className="field" maxLength={60} autoComplete="name" onChange={(e) => update("name", e.target.value)} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="label">Work Email *</label>
          <input {...common("email")} type="email" className="field" maxLength={200} autoComplete="email" onChange={(e) => update("email", e.target.value)} />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-phone`} id={`${id}-phone-label`} className="label">Phone *</label>
          <div className="flex gap-2">
            <CountrySelect value={values.country} onChange={(iso) => update("country", iso)} labelledBy={`${id}-phone-label`} />
            <input
              {...common("phone")}
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              className="field min-w-0 flex-1"
              maxLength={15}
              autoComplete="tel-national"
              placeholder="Phone number"
              onKeyDown={(e) => {
                if (e.key.length === 1 && !/\d/.test(e.key) && !e.ctrlKey && !e.metaKey) e.preventDefault();
              }}
              onChange={(e) => update("phone", e.target.value)}
            />
          </div>
          {err("phone")}
        </div>
        <div>
          <label htmlFor={`${id}-company`} className="label">Company</label>
          <input {...common("company")} className="field" maxLength={120} autoComplete="organization" onChange={(e) => update("company", e.target.value)} />
          {err("company")}
        </div>
        <div>
          <label htmlFor={`${id}-topic`} className="label">Topic *</label>
          <select {...common("topic")} className="field" onChange={(e) => update("topic", e.target.value)}>
            <option value="sales">Sales And Plans</option>
            <option value="bulk-api">Bulk And API</option>
            <option value="support">Support</option>
            <option value="partnership">Partnership</option>
            <option value="other">Something Else</option>
          </select>
          {err("topic")}
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="label">How Can We Help? *</label>
        <textarea {...common("message")} className="field h-32" maxLength={4000} onChange={(e) => update("message", e.target.value)} />
        {err("message")}
      </div>
      <div className="hidden" aria-hidden>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {status.kind === "error" && (
        <p className="rounded-xl bg-gold-100 p-3 text-sm text-gold-700" role="alert">
          {status.message} {status.offline && <>Please <a href={site.links.bookCall} className="font-semibold underline">book a call with sales</a> instead.</>}
        </p>
      )}
      <button type="submit" className="btn-primary w-full sm:w-fit" disabled={status.kind === "sending"}>
        <Send className="size-4" aria-hidden /> {status.kind === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

import { phoneError } from "./countries";

/** Contact form rules, shared by the browser form and the /api/contact route. */
export const TOPICS = ["sales", "bulk-api", "support", "partnership", "other"] as const;

export interface ContactValues {
  name: string;
  email: string;
  country: string;
  phone: string;
  company: string;
  topic: string;
  message: string;
}

export type ContactField = keyof ContactValues;
export const FIELD_ORDER: ContactField[] = ["name", "email", "phone", "company", "topic", "message"];

export function validateField(field: ContactField, values: ContactValues): string | null {
  const v = (values[field] ?? "").trim();
  switch (field) {
    case "name":
      if (!v) return "Enter your name.";
      if (!/^[\p{L}' .]+$/u.test(v)) return "Use letters, spaces, apostrophes and full stops only.";
      if (v.length < 2) return "Your name needs at least 2 characters.";
      if (v.length > 60) return "Use 60 characters or fewer.";
      return null;
    case "email":
      if (!v) return "Enter your email address.";
      if (v.length > 200) return "Use 200 characters or fewer.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter a valid email address, like name@company.com.";
      return null;
    case "phone":
      return phoneError(values.country, v);
    case "country":
      return values.country ? null : "Choose a country code.";
    case "company":
      if (!v) return null; // optional
      if (v.length < 2) return "Company name needs at least 2 characters.";
      if (v.length > 120) return "Use 120 characters or fewer.";
      if (/[<>]/.test(v)) return "Remove the < and > characters.";
      return null;
    case "topic":
      return (TOPICS as readonly string[]).includes(v) ? null : "Choose a topic.";
    case "message":
      if (!v) return "Tell us how we can help.";
      if (v.length < 10) return "Add a little more detail (at least 10 characters).";
      if (v.length > 4000) return "Use 4000 characters or fewer.";
      return null;
  }
}

export function validateAll(values: ContactValues): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {};
  for (const f of [...FIELD_ORDER, "country" as const]) {
    const e = validateField(f, values);
    if (e) errors[f] = e;
  }
  return errors;
}

/**
 * Shared text helpers.
 *
 * toTitleCase: capitalises the first letter of every word, while leaving words
 * with a set spelling untouched (PRL.gg, WhatsApp, iPhone, API, UTM, URLs,
 * email addresses, code such as utm_source).
 */

/** Words with a fixed spelling, matched case-insensitively. */
const FIXED: Record<string, string> = {
  "prl.gg": "PRL.gg", url: "URL", urls: "URLs", utm: "UTM", api: "API", qr: "QR", csv: "CSV", sms: "SMS", faq: "FAQ", faqs: "FAQs",
  saas: "SaaS", esg: "ESG", csr: "CSR", dpa: "DPA", png: "PNG", svg: "SVG", https: "HTTPS", http: "HTTP", pdf: "PDF", pdfs: "PDFs",
  seo: "SEO", roi: "ROI", ctr: "CTR", ui: "UI", id: "ID", ids: "IDs", sdk: "SDK", sdks: "SDKs", crm: "CRM", pos: "POS", ats: "ATS",
  whatsapp: "WhatsApp", linkedin: "LinkedIn", youtube: "YouTube", iphone: "iPhone", tiktok: "TikTok", "e-commerce": "E-Commerce",
  dns: "DNS", cpc: "CPC", wcag: "WCAG", mit: "MIT", isc: "ISC", ofl: "OFL", "b2b": "B2B", "b2c": "B2C",
};

function fixWord(core: string): string | null {
  const f = FIXED[core.toLowerCase()];
  return f ?? null;
}

export function toTitleCase(input: string): string {
  return input
    .split(/(\s+)/)
    .map((token) => {
      if (/^\s+$/.test(token) || token === "") return token;
      // Keep URLs, emails, paths, code and words with deliberate inner capitals.
      if (/[@/_]|^https?:/i.test(token)) return token;
      const m = token.match(/^([^A-Za-z0-9]*)(.*?)([^A-Za-z0-9.]*)$/);
      if (!m) return token;
      const [, lead, core, trail] = m;
      if (!core) return token;
      const fixed = fixWord(core) ?? fixWord(core.replace(/[.]+$/, ""));
      if (fixed) return lead + (core.endsWith(".") && !fixed.endsWith(".") ? fixed + "." : fixed) + trail;
      if (/[a-z][A-Z]/.test(core) || /^[A-Z0-9.]{2,}$/.test(core) || /\.[a-z]/.test(core)) return token; // iPhone, NASA, 11.11, prl.gg-like
      // Capitalise each hyphen-separated part ("one-time" → "One-Time").
      const cased = core
        .split("-")
        .map((part) => (fixWord(part) ?? (part ? part[0].toUpperCase() + part.slice(1) : part)))
        .join("-");
      return lead + cased + trail;
    })
    .join("");
}

/** URL slug from a page name: "What Is a URL Shortener?" → "what-is-a-url-shortener". */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Page name from a URL segment: "url-shortening" → "URL Shortening". */
export function nameFromSlug(segment: string): string {
  return toTitleCase(segment.replace(/-/g, " "));
}

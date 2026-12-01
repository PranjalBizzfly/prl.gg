/**
 * PRL.gg subdomains (Master Website spec sections 2–5).
 * Each name is a subdomain and a page at /ecosystem/<name>.
 * Shared by the registry (hub grouping), navigation and src/proxy.ts (host routing).
 */
export const ECOSYSTEM = {
  customer: ["account", "portal", "support", "community", "academy", "billing", "onboarding", "feedback"],
  business: ["partners", "vendors", "affiliates", "resellers", "marketplace", "procurement"],
  technology: ["developers", "docs", "api", "status", "integrations", "sandbox", "labs", "changelog"],
  corporate: ["careers", "trust", "media", "investors", "sustainability"],
} as const;

export const ECOSYSTEM_SUBDOMAINS: readonly string[] = Object.values(ECOSYSTEM).flat();

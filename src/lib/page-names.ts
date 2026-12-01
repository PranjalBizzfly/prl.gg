import { inventory } from "@/content/inventory";

/**
 * Page name lookup. Every header, footer and menu link shows the exact name of
 * the page it points to, and every page name slugifies to its own URL segment.
 */
const names = new Map<string, string>();
for (const c of inventory) for (const [slug, name] of c.rows) names.set(slug ? `/${slug}` : "/", slug ? name : "Home");

export function pageName(href: string): string | undefined {
  return names.get(href);
}

/** The page's name, falling back to the given label for non-page links. */
export function linkLabel(href: string, fallback: string): string {
  return names.get(href) ?? fallback;
}

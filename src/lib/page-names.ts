import { inventory } from "@/content/inventory";

/**
 * Page name lookup. Every header, footer and menu link shows the name of the page it points to,
 * and every page name slugifies to its own URL segment.
 */
const names = new Map<string, string>();
for (const c of inventory) for (const [slug, name] of c.rows) names.set(slug ? `/${slug}` : "/", slug ? name : "Home");

const counts = new Map<string, number>();
for (const n of names.values()) counts.set(n, (counts.get(n) ?? 0) + 1);

export function pageName(href: string): string | undefined {
  return names.get(href);
}

/**
 * The text of a link to a page. Names that more than one page shares (Privacy, Terms, FAQ, Contact,
 * Support, ...) get their section in front: the heading of the group they are listed under when there
 * is one ("Trust & Security: Privacy"), otherwise the URL section ("Legal: Privacy"). Unique names, and top-level pages, stay as they are.
 * Page titles and headings are not affected. Falls back to the given label for non-page links.
 */
export function linkLabel(href: string, fallback: string, section?: string): string {
  const name = names.get(href);
  if (!name) return fallback;
  if ((counts.get(name) ?? 0) > 1) {
    // Prefer the heading of the group the link sits under ("Trust & Security"), else its URL section ("Trust").
    const cut = href.lastIndexOf("/");
    const parent = section ?? (cut > 0 ? names.get(href.slice(0, cut)) : undefined);
    if (parent && parent.toLowerCase() !== name.toLowerCase()) return `${parent}: ${name}`;
  }
  return name;
}

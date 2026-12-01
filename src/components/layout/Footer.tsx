import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { footerNav, legalNav } from "@/lib/navigation";
import { specFooter } from "@/lib/spec-footer";
import { linkLabel } from "@/lib/page-names";
import { Logo } from "./Logo";

// Every page is linked once: pages listed in the document section are dropped from the other rows.
const specHrefs = new Set(specFooter.flatMap((s) => s.columns.flatMap((c) => c.items.map((i) => i.href))));
const seen = new Set<string>(specHrefs);
const topColumns = footerNav
  .map((col) => ({
    ...col,
    items: col.items.filter((i) => {
      if (seen.has(i.href)) return false;
      seen.add(i.href);
      return true;
    }),
  }))
  .filter((col) => col.items.length);
const legalLinks = legalNav.filter((l) => !seen.has(l.href));

export function Footer() {
  return (
    <footer className="relative bg-forest-950 text-mist/80">
      <span className="bg-brand absolute inset-x-0 top-0 h-[3px]" aria-hidden />

      {/* Brand and CTA row */}
      <div className="container-x flex flex-col gap-8 border-b border-white/10 py-12 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-md">
          <Logo inverted />
          <p className="mt-5 font-display text-2xl font-bold text-white">Smarter links for a connected world.</p>
          <p className="mt-2 text-sm leading-relaxed">Create, customize, track, protect and share every link from one link management platform.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={site.links.signup} className="btn-gold !py-2.5">Get Started <ArrowRight className="size-4" aria-hidden /></a>
          <a href={site.links.bookCall} className="btn !py-2.5 border border-white/15 text-white hover:border-gold-400">Talk To Sales</a>
          <a href={site.links.login} className="btn !py-2.5 border border-white/15 text-white hover:border-gold-400">Login</a>
          <a href={site.links.extension} className="btn !py-2.5 border border-white/15 text-white hover:border-gold-400">Get The Extension</a>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {topColumns.map((col) => (
          <nav key={col.heading} aria-label={col.heading}>
            <h2 className="mb-4 text-xs font-semibold tracking-[0.14em] !text-white uppercase">{col.heading}</h2>
            <ul className="space-y-2.5 text-sm">
              {col.items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="transition hover:text-gold-400">{linkLabel(i.href, i.label)}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Below the line: every page from the Master Website & Subdomain Architecture document, in its own structure */}
      {specFooter.map((section, i) => (
        <div key={section.title} id={i === 0 ? "site-directory" : undefined} className="scroll-mt-24 border-t border-white/10">
          <div className="container-x py-10">
            <h2 className="mb-6 font-display text-sm font-bold tracking-[0.14em] !text-gold-400 uppercase">{section.title}</h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {section.columns.map((col) => (
                <nav key={col.heading} aria-label={col.heading}>
                  <h3 className="mb-3 text-xs font-semibold tracking-[0.14em] !text-white uppercase">{col.heading}</h3>
                  <ul className="space-y-2 text-sm">
                    {col.items.map((i) => (
                      <li key={i.href}>
                        <Link href={i.href} className="transition hover:text-gold-400">{linkLabel(i.href, i.label)}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Legal row */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© <CopyrightYear /> PRL.gg · Personal Redirect Link. All rights reserved.</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className="transition hover:text-gold-400">{linkLabel(l.href, l.label)}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

/** Cached so the year is computed at build/revalidation time, not during each prerender. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

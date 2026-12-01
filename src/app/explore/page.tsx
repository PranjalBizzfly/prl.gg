import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/page/blocks";
import { ExploreDirectory } from "@/components/page/ExploreDirectory";
import { getSearchGroups } from "@/lib/search-index";
import { TypeText } from "@/components/ui/TypeText";

export const metadata: Metadata = {
  title: "Explore Every Page",
  description: "Every page on PRL.gg in one place. Filter by section or search by name.",
  alternates: { canonical: "/explore" },
};

export default function ExplorePage() {
  const groups = getSearchGroups();
  const total = groups.reduce((n, g) => n + g.pages.length, 0);
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-offwhite">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="container-x relative py-12 sm:py-16 lg:py-20">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Explore", href: "/explore" }]} />
          <div className="mt-8 max-w-3xl">
            <p className="eyebrow">Directory</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[56px]"><TypeText text={"Every Page, In One Place"} /></h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-500">
              {total} pages across {groups.length} sections. Filter by section, or type to find a page by name.
            </p>
          </div>
        </div>
      </section>
      <div className="container-x py-12 sm:py-16">
        <ExploreDirectory groups={groups} />
      </div>
    </>
  );
}

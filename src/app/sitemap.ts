import type { MetadataRoute } from "next";
import { allPages } from "@/content/registry";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const top = new Set(["features", "use-cases", "industries", "platform", "pricing", "resources"]);
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    ...allPages
      .filter((p) => p.indexable !== false)
      .map((p) => ({
        url: `${site.url}/${p.slug}`,
        changeFrequency: "monthly" as const,
        priority: top.has(p.slug) || p.slug.startsWith("features/") ? 0.8 : 0.6,
      })),
  ];
}

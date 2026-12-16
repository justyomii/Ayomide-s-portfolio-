import type { MetadataRoute } from "next";
import { work, site } from "@/lib/content";

const siteUrl = site.portfolioUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.6 },
    ...work.items.map((project) => ({
      url: `${siteUrl}/work/${project.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

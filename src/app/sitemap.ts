import type { MetadataRoute } from "next";
import { featuredProjects } from "@/data/projects";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  if (!siteUrl) {
    return [];
  }

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...featuredProjects.map(({ slug }) => ({ url: new URL(`/projects/${slug}`, siteUrl).href })),
  ];
}

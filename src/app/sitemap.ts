import type { MetadataRoute } from "next";
import { articles, projects } from "@/lib/data";
import { caseStudies } from "@/lib/case-study";
import { getSiteUrl } from "@/lib/site-url";

// Lists the pages search engines should index. Every article has its own
// content. Only visible projects with their own written case study are listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const url = (path: string) => new URL(path, base).toString();
  const now = new Date();

  return [
    { url: url("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: url("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/projects"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...projects
      .map((p) => p.slug)
      .filter((slug) => slug in caseStudies)
      .map((slug) => ({
        url: url(`/projects/${slug}`),
        lastModified: now,
        changeFrequency: "yearly" as const,
        priority: 0.7,
      })),
    { url: url("/contact"), lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: url("/how-i-work"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: url("/blog"), lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...articles.map((a) => ({
      url: url(`/blog/${a.slug}`),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}

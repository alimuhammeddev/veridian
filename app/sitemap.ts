import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/data/articles";
import { getProjects } from "@/lib/data/projects";
import { getServices } from "@/lib/data/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;

  const staticPages: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    { url: url("/about"), changeFrequency: "yearly", priority: 0.7 },
    { url: url("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/projects"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/insights"), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];

  return [
    ...staticPages,
    ...getServices().map((s) => ({ url: url(`/services/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...getProjects().map((p) => ({ url: url(`/projects/${p.slug}`), changeFrequency: "yearly" as const, priority: 0.6 })),
    ...getArticles().map((a) => ({
      url: url(`/insights/${a.slug}`),
      lastModified: a.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}

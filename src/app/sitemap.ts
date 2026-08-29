import type { MetadataRoute } from "next";
import { disciplines, sectors, projectProfiles, journal } from "@/lib/content";
import { company } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: { path: string; priority: number; freq: "daily" | "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/about", priority: 0.9, freq: "monthly" },
    { path: "/about/profile", priority: 0.8, freq: "monthly" },
    { path: "/about/team", priority: 0.8, freq: "monthly" },
    { path: "/services", priority: 0.9, freq: "monthly" },
    { path: "/projects", priority: 0.9, freq: "weekly" },
    { path: "/gallery", priority: 0.7, freq: "monthly" },
    { path: "/process", priority: 0.8, freq: "monthly" },
    { path: "/knowledge", priority: 0.8, freq: "weekly" },
    { path: "/blog", priority: 0.8, freq: "weekly" },
    { path: "/careers", priority: 0.7, freq: "weekly" },
    { path: "/vendors", priority: 0.6, freq: "monthly" },
    { path: "/tender", priority: 0.6, freq: "weekly" },
    { path: "/contact", priority: 0.9, freq: "monthly" },
    { path: "/tools/estimator", priority: 0.9, freq: "monthly" },
    { path: "/tools/calculators", priority: 0.8, freq: "monthly" },
    { path: "/boq", priority: 0.9, freq: "monthly" },
    { path: "/cost-estimation", priority: 0.8, freq: "monthly" },
    { path: "/portal", priority: 0.5, freq: "daily" },
    { path: "/admin", priority: 0.3, freq: "daily" },
    { path: "/privacy", priority: 0.3, freq: "yearly" },
    { path: "/terms", priority: 0.3, freq: "yearly" },
    { path: "/site-map", priority: 0.4, freq: "monthly" },
    { path: "/search", priority: 0.4, freq: "monthly" },
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${company.siteUrl}${r.path}`,
      lastModified: now,
      changeFrequency: r.freq,
      priority: r.priority,
    })),
    ...disciplines.map((d) => ({
      url: `${company.siteUrl}/services/${d.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...sectors.map((s) => ({
      url: `${company.siteUrl}/sectors/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...projectProfiles.map((p) => ({
      url: `${company.siteUrl}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...journal.map((j) => ({
      url: `${company.siteUrl}/blog/${j.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

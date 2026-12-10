import type { MetadataRoute } from "next";
import { posts } from "@/app/lib/posts";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/company-profile", priority: 0.8, changeFrequency: "monthly" },
    { path: "/galeri", priority: 0.7, changeFrequency: "monthly" },
    { path: "/keluhan", priority: 0.5, changeFrequency: "yearly" },
    { path: "/security-incident", priority: 0.3, changeFrequency: "yearly" },
    { path: "/demo", priority: 0.1, changeFrequency: "yearly" },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const insightEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/insights/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...insightEntries];
}

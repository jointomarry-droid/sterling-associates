import type { MetadataRoute } from "next";
import { getLawyers, getPosts, getPracticeAreas } from "@/lib/data";

export const dynamic = "force-dynamic";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sterling-associates.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/lawyers`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/practice-areas`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/blog`, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE_URL}/booking`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const lawyerRoutes = getLawyers().map((lawyer) => ({
    url: `${BASE_URL}/lawyers/${lawyer.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const areaRoutes = getPracticeAreas().map((area) => ({
    url: `${BASE_URL}/practice-areas/${area.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const postRoutes = getPosts({ status: "published" }).map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.publishedAt ?? undefined,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...lawyerRoutes, ...areaRoutes, ...postRoutes];
}

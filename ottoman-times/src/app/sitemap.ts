import type { MetadataRoute } from "next";
import { mockArticles, mockCategories, mockAuthors } from "@/lib/mock-data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes: MetadataRoute.Sitemap = [
        { url: SITE_URL, changeFrequency: "hourly", priority: 1.0 },
        { url: `${SITE_URL}/bookmarks`, changeFrequency: "never", priority: 0.3 },
        { url: `${SITE_URL}/search`, changeFrequency: "weekly", priority: 0.4 },
    ];

    const articleRoutes: MetadataRoute.Sitemap = mockArticles.map((a) => ({
        url: `${SITE_URL}/article/${a.slug}`,
        lastModified: a.updated_at,
        changeFrequency: "weekly" as const,
        priority: a.is_featured ? 0.9 : 0.7,
    }));

    const categoryRoutes: MetadataRoute.Sitemap = mockCategories.map((c) => ({
        url: `${SITE_URL}/category/${c.slug}`,
        changeFrequency: "daily" as const,
        priority: 0.6,
    }));

    const authorRoutes: MetadataRoute.Sitemap = mockAuthors.map((a) => ({
        url: `${SITE_URL}/author/${a.id}`,
        changeFrequency: "weekly" as const,
        priority: 0.4,
    }));

    return [...staticRoutes, ...articleRoutes, ...categoryRoutes, ...authorRoutes];
}

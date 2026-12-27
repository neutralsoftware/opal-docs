import type { MetadataRoute } from "next";
import { source } from "@/lib/source";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: "https://opal.atlasengine.org/",
            changeFrequency: "weekly",
            priority: 1,
        },
        ...source.getPages().map((page) => ({
            url: new URL(page.url, "https://opal.atlasengine.org").toString(),
            changeFrequency: "weekly" as const,
            priority: page.slugs.length <= 1 ? 0.9 : 0.8,
        })),
    ];
}

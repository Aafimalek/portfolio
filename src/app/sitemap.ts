import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

// The portfolio is one page; #section links are the same URL to a search engine, so the sitemap lists the page once,
// with its images and the plain-text summary for AI assistants.
export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return [
        {
            url: SITE_URL,
            lastModified,
            changeFrequency: "weekly",
            priority: 1,
            images: [`${SITE_URL}/og-banner.jpg`, `${SITE_URL}/profile_picture.jpg`],
        },
        {
            url: `${SITE_URL}/llms.txt`,
            lastModified,
            changeFrequency: "weekly",
            priority: 0.5,
        },
    ];
}

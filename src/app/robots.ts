import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

// Search and AI answer crawlers named outright, so the welcome is explicit as well as covered by "*".
const ANSWER_ENGINES = [
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot",
    "Applebot-Extended",
    "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            // /_next/ stays open: it serves the page's scripts, styles and optimized images, which crawlers need to see the page.
            { userAgent: "*", allow: "/", disallow: ["/api/", "/private/"] },
            { userAgent: ANSWER_ENGINES, allow: "/" },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}

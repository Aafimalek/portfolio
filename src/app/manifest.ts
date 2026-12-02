import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Aafi Malek - AI/ML Engineer Portfolio",
        short_name: "Aafi Malek",
        description: SITE_DESCRIPTION,
        start_url: "/",
        display: "standalone",
        background_color: "#000000",
        theme_color: "#000000",
        orientation: "portrait-primary",
        categories: ["portfolio", "technology", "education"],
        icons: [
            {
                src: "/favicon.png",
                sizes: "any",
                type: "image/png",
                purpose: "any",
            },
            {
                src: "/favicon.png",
                sizes: "any",
                type: "image/png",
                purpose: "maskable",
            },
        ],
    };
}

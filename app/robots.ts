import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      // GEO (Generative Engine Optimization): Explicitly authorize AI search crawlers
      {
        userAgent: [
          "GPTBot",
          "PerplexityBot",
          "Google-Extended",
          "ClaudeBot",
          "Applebot-Extended",
        ],
        allow: ["/", "/blog", "/services/", "/work", "/about"],
        disallow: ["/api/"],
      },
    ],

    sitemap: "https://growqwiq.com/sitemap.xml",
  };
}

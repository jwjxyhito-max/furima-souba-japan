import type { MetadataRoute } from "next";

const BASE_URL = "https://souba.jakusha-no-tatakai.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        // Aggressive crawlers, SEO scrapers and AI-training bots are opted out.
        // Search engines and SNS preview bots are deliberately not listed.
        userAgent: [
          "AhrefsBot",
          "SemrushBot",
          "MJ12bot",
          "DotBot",
          "PetalBot",
          "Bytespider",
          "CCBot",
          "DataForSeoBot",
          "BLEXBot",
          "Diffbot",
          "Omgilibot",
          "ImagesiftBot",
          "GPTBot",
          "ClaudeBot",
          "anthropic-ai",
          "cohere-ai",
          "Google-Extended",
          "Meta-ExternalAgent",
          "Applebot-Extended",
          "Amazonbot",
        ],
        disallow: "/",
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}

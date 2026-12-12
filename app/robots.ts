import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const privatePaths = [
    "/private/",
    "/admin/",
    "/maintenance",
    "/profile/",
    "/ca-dashboard/",
    "/assessment/",
    "/review/",
    "/careers/auth/",
    "/careers/audit/",
    "/api/",
  ];

  const publicAllow = [
    "/",
    "/api/blog/thumbnail",
    "/llms.txt",
    "/llms-full.txt",
    "/ai.txt",
    "/humans.txt",
    "/feed.xml",
    "/sitemap.xml",
    "/.well-known/",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: publicAllow,
        disallow: privatePaths,
      },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User"],
        allow: publicAllow,
        disallow: privatePaths,
      },
      {
        userAgent: ["PerplexityBot", "Perplexity-User"],
        allow: publicAllow,
        disallow: privatePaths,
      },
      {
        userAgent: ["ClaudeBot", "Claude-Web", "anthropic-ai"],
        allow: publicAllow,
        disallow: privatePaths,
      },
      {
        userAgent: ["Googlebot", "Google-Extended", "Google-InspectionTool"],
        allow: publicAllow,
        disallow: privatePaths,
      },
      {
        userAgent: ["bingbot", "BingPreview", "msnbot", "Applebot", "Applebot-Extended"],
        allow: publicAllow,
        disallow: privatePaths,
      },
      {
        userAgent: [
          "Meta-ExternalAgent",
          "Meta-ExternalFetcher",
          "FacebookBot",
          "DuckDuckBot",
          "Bravebot",
          "YouBot",
          "Amazonbot",
          "Diffbot",
          "cohere-ai",
          "xAI-Bot",
          "Grok",
        ],
        allow: publicAllow,
        disallow: privatePaths,
      },
    ],
    sitemap: "https://vervenovatech.com/sitemap.xml",
    host: "https://vervenovatech.com",
  };
}

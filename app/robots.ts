import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const privatePaths = [
    '/private/',
    '/admin/',
    '/maintenance',
    '/profile/',
    '/ca-dashboard/',
    '/assessment/',
    '/review/',
    '/careers/auth/',
    '/careers/audit/',
    '/api/',
  ];

  const publicAllow = ['/', '/api/blog/thumbnail'];

  return {
    rules: [
      {
        userAgent: '*',
        allow: publicAllow,
        disallow: privatePaths,
      },
      // OpenAI / ChatGPT Search
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User'],
        allow: publicAllow,
        disallow: privatePaths,
      },
      // Perplexity AI Search
      {
        userAgent: 'PerplexityBot',
        allow: publicAllow,
        disallow: privatePaths,
      },
      // Anthropic Claude
      {
        userAgent: ['ClaudeBot', 'anthropic-ai'],
        allow: publicAllow,
        disallow: privatePaths,
      },
      // Google Gemini & Search
      {
        userAgent: ['Googlebot', 'Google-Extended'],
        allow: publicAllow,
        disallow: privatePaths,
      },
      // Microsoft Bing / Edge / Copilot & Apple
      {
        userAgent: ['bingbot', 'Applebot', 'Applebot-Extended'],
        allow: publicAllow,
        disallow: privatePaths,
      },
    ],
    sitemap: 'https://vervenovatech.com/sitemap.xml',
    host: 'https://vervenovatech.com',
  }
}

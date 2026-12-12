import { getPublicBlogs } from "@/app/actions/admin";
import { staticBlogs } from "@/lib/blogs-data";

export const revalidate = 3600;

function escapeXml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const baseUrl = "https://vervenovatech.com";
  let blogs: any[] = staticBlogs;

  try {
    const res = await getPublicBlogs();
    if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
      blogs = res.data;
    }
  } catch {
    blogs = staticBlogs;
  }

  const itemsXml = blogs
    .slice(0, 30)
    .map((blog: any) => {
      const link = `${baseUrl}/blog/${blog.slug}`;
      const pubDate = new Date(
        blog.updatedAt || blog.createdAt || Date.now()
      ).toUTCString();
      return `    <item>
      <title>${escapeXml(blog.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(blog.category || "Software Engineering")}</category>
      <description>${escapeXml(blog.excerpt || blog.title)}</description>
    </item>`;
    })
    .join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Verve Nova Technologies (VNT) — Engineering, AI &amp; SaaS Insights</title>
    <link>${baseUrl}/blog</link>
    <description>Technical essays, Next.js architectures, Agentic AI workflows, mobile app engineering, and SEO benchmarks from Verve Nova Technologies, Noida NCR.</description>
    <language>en-us</language>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}

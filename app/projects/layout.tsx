import Script from "next/script";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Portfolio & Production Software Projects | Web, Mobile & AI Systems",
  description:
    "Browse 50+ production software systems, mobile apps, and AI platforms built by Verve Nova Technologies—including ChotU quick commerce, ServiceHub, Advance Transcription, and Siora Infra Design.",
  path: "/projects",
  keywords: [
    "Software Development Portfolio",
    "Mobile App Portfolio India",
    "Web Application Projects Noida",
    "AI SaaS Projects",
    "Verve Nova Technologies Projects",
  ],
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ]);

  return (
    <>
      {children}
      <Script
        id="projects-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}

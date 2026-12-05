import Script from "next/script";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Engineering Case Studies | Real-World Scale, Architecture & ROI",
  description:
    "Deep-dive engineering case studies from Verve Nova Technologies: hyperlocal quick-commerce architecture, AI speech-to-text SaaS, and enterprise mobile app deployments.",
  path: "/case-studies",
  keywords: [
    "Software Engineering Case Studies",
    "Quick Commerce App Architecture",
    "AI SaaS Case Study",
    "Enterprise Software Case Studies India",
  ],
});

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
  ]);

  return (
    <>
      {children}
      <Script
        id="case-studies-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}

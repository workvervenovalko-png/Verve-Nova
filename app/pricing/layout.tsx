import Script from "next/script";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Software Development Pricing & MVP Packages | Transparent Milestone Plans",
  description:
    "View transparent custom software, website, mobile app, and AI automation pricing packages at Verve Nova Technologies. Startup MVP sprints and enterprise milestone contracts with 100% IP ownership.",
  path: "/pricing",
  keywords: [
    "Software Development Cost India",
    "Website Development Pricing Noida",
    "Mobile App Development Cost",
    "Startup MVP Development Package",
    "Affordable Custom Software Development",
    "Hire Dedicated Developers Cost",
  ],
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
  ]);

  return (
    <>
      {children}
      <Script
        id="pricing-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}

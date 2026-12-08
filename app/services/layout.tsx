import Script from "next/script";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Software, AI, Managed Customer Support (BPO) & Tech Support Services | Verve Nova",
  description:
    "Explore Verve Nova Technologies' services: custom web apps, iOS & Android mobile apps, Agentic AI chatbots, CRM/ERP platforms, AWS/GCP DevOps, plus managed Customer Support (BPO) and Tier-1/Tier-2 Tech Support pods.",
  path: "/services",
  keywords: [
    "Software Development Services",
    "Custom Web Application Development",
    "Mobile App Development Services Noida",
    "Agentic AI Development Services",
    "Managed Customer Support BPO India",
    "Tier 1 Tier 2 Technical Support Outsourcing",
    "Enterprise CRM ERP Development",
    "Cloud DevOps AWS GCP Services",
    "Cybersecurity VAPT Audits India",
  ],
});

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      {children}
      <Script
        id="services-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}

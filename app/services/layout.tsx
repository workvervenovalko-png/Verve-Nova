import Script from "next/script";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Custom Software, AI & Cloud Development Services in Noida & Delhi NCR",
  description:
    "Explore Verve Nova Technologies' full-stack software engineering services: custom web apps, iOS & Android mobile apps, Agentic AI chatbots, CRM/ERP platforms, AWS/GCP DevOps, and cybersecurity.",
  path: "/services",
  keywords: [
    "Software Development Services",
    "Custom Web Application Development",
    "Mobile App Development Services Noida",
    "Agentic AI Development Services",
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

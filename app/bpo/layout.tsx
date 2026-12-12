import Script from "next/script";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Verve Nova CX & BPO | Dedicated Support Pods, Voice, WhatsApp & Tech Support",
  description:
    "Launch 1–5+ seat dedicated BPO, D2C WhatsApp/Voice customer support, and Tier-1/Tier-2 technical support pods under Verve Nova Technologies (Noida, MSME Verified). 48-hour onboarding & 1-week pilot.",
  path: "/bpo",
  keywords: [
    "Verve Nova BPO",
    "Customer Support Outsourcing Noida",
    "D2C Customer Support BPO India",
    "WhatsApp and Voice Support Agency",
    "Tier 1 Tier 2 Technical Support Outsourcing",
    "Managed Support Pods for Startups",
    "White Label Support Agency India",
    "COD Confirmation Calling BPO",
  ],
});

export default function BpoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Verve Nova CX (BPO)", path: "/bpo" },
  ]);

  const bpoSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Verve Nova CX — Managed Customer Support & BPO Operations",
    provider: {
      "@type": "Organization",
      name: "Verve Nova Technologies (VNT)",
      url: "https://vervenovatech.com",
      identifier: "UDYAM-UP-10-0047070",
    },
    areaServed: ["India", "Noida", "Delhi NCR", "United States", "United Kingdom", "United Arab Emirates"],
    serviceType: [
      "Omnichannel Customer Support (WhatsApp, Voice, Email, Chat)",
      "D2C COD Verification & RTO Reduction",
      "Tier-1 & Tier-2 Technical Support",
      "White-Label Agency Support Pods",
    ],
  };

  return (
    <>
      <Script
        id="bpo-breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Script
        id="bpo-service-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bpoSchema) }}
      />
      {children}
    </>
  );
}

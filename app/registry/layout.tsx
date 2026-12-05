import Script from "next/script";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "MSME Govt. Registration & Company Registry (UDYAM-UP-10-0047070)",
  description:
    "Official MSME Udyam Registration details, corporate credentials, and compliance verification for Verve Nova Technologies Private Limited (UDYAM-UP-10-0047070).",
  path: "/registry",
  keywords: [
    "Verve Nova Technologies MSME Registration",
    "UDYAM-UP-10-0047070",
    "Verified IT Company Noida",
  ],
});

export default function RegistryLayout({ children }: { children: React.ReactNode }) {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Company Registry", path: "/registry" },
  ]);

  return (
    <>
      {children}
      <Script
        id="registry-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}

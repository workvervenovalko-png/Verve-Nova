import Script from "next/script";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Verve Nova Technologies | Book a Free Software & AI Consultation",
  description:
    "Get a custom software, mobile app, or Agentic AI development quote. Reach Verve Nova Technologies in Noida (Sector 62) & Delhi NCR, or schedule a discovery call worldwide.",
  path: "/contact",
  keywords: [
    "Contact Verve Nova Technologies",
    "Software Development Company Noida Contact",
    "Get Custom Software Quote",
    "Hire AI Developers Delhi NCR",
    "Book Software Consultation",
  ],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Verve Nova Technologies",
    url: "https://vervenovatech.com/contact",
    mainEntity: {
      "@type": "Organization",
      name: "Verve Nova Technologies",
      telephone: "+91-7380663685",
      email: "contact@vervenovatech.com",
    },
  };

  return (
    <>
      {children}
      <Script
        id="contact-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Script
        id="contact-page-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
    </>
  );
}

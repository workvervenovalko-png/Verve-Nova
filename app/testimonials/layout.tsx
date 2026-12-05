import Script from "next/script";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Client Reviews & Verified Testimonials (4.9/5 Rating) | Verve Nova",
  description:
    "Read verified client reviews and 4.9/5 rated testimonials for Verve Nova Technologies across custom web platforms, mobile apps, and enterprise AI systems.",
  path: "/testimonials",
  keywords: [
    "Verve Nova Technologies Reviews",
    "Client Testimonials Software Company Noida",
    "Verified Software Agency Ratings",
  ],
});

export default function TestimonialsLayout({ children }: { children: React.ReactNode }) {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Testimonials", path: "/testimonials" },
  ]);

  return (
    <>
      {children}
      <Script
        id="testimonials-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}

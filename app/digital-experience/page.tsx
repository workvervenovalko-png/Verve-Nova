import { Metadata } from "next";
import { ServiceTemplate } from "@/components/service-template";

export const metadata: Metadata = {
  title: "Website Development Company & UI/UX Design Agency | Verve Nova",
  description: "Leading website development company and UI/UX design agency in Noida & Delhi NCR. Custom business website development, full-stack web applications, and conversion-focused UX.",
  keywords: [
    "Website Development Company",
    "Web Development Agency",
    "Custom Website Development Services",
    "Business Website Development",
    "Web Development Company in Noida",
    "Looking for a company to develop my business website",
    "UI UX Design Agency",
    "Digital Experience Design",
    "Design Systems",
    "Conversion Optimization"
  ],
  alternates: {
    canonical: "https://vervenovatech.com/digital-experience",
  },
  openGraph: {
    title: "Website Development Company & UI/UX Product Design | Verve Nova",
    description: "Designing modern digital experiences and high-fidelity interfaces that captivate users and drive commercial results.",
    url: "https://vervenovatech.com/digital-experience",
    siteName: "Verve Nova Technologies",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Digital Experience - Verve Nova Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Company & UI/UX Design | Verve Nova",
    description: "Modern websites, web platforms, and UI/UX design in Noida & Delhi NCR.",
    creator: "@vervenova",
  },
};

export default function DigitalExperiencePage() {
  return (
    <ServiceTemplate 
      title="Digital Experience"
      subtitle="Designing Interfaces That Drive Results"
      overview="We create intuitive and visually refined digital experiences that enhance usability, engagement, and overall user satisfaction."
      deliverableLabel="What We Deliver"
      deliverables={[
        {
          title: "Modern UI Design",
          description: "Beautiful, clean interfaces that make your brand look like a leader in your industry."
        },
        {
          title: "User Experience",
          description: "We research how your customers think to build apps they will actually love using."
        },
        {
          title: "Brand Growth Strategy",
          description: "A digital roadmap that ensures your business stays ahead of competitors."
        }
      ]}
      capabilities={[
        "User-Centered Design",
        "Conversion Optimization",
        "Design Systems",
        "Consistent Branding"
      ]}
      ctaText="Enhance Your Digital Experience"
    />
  );
}

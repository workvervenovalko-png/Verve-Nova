import { Metadata } from "next";
import { ServiceTemplate } from "@/components/service-template";

export const metadata: Metadata = {
  title: "Custom Software Development Company in Noida & Delhi NCR | Verve Nova",
  description: "Premier custom software development company in Noida & Delhi NCR. We engineer high-performance SaaS platforms, Next.js web applications, MERN stack systems, and scalable cloud microservices.",
  keywords: [
    "Software Development Company",
    "Best Software Development Company",
    "Custom Software Development Company",
    "Software Development Company in Noida",
    "Software Development Services",
    "Full Stack Development Company",
    "React JS Development Company",
    "Next.js Development Company",
    "MERN Stack Development Company",
    "Need a team to build SaaS product",
    "Custom Software Developers for Hire",
    "Outsource Software Development",
    "Software Development Firm",
    "Professional Software Developers",
    "Software Development Company for Startups",
    "Affordable custom software development services"
  ],
  alternates: {
    canonical: "https://vervenovatech.com/software-engineering",
  },
  openGraph: {
    title: "Custom Software Development Company in Noida & Delhi NCR | Verve Nova",
    description: "Architecting high-performance, scalable software systems, web platforms, and custom SaaS applications.",
    url: "https://vervenovatech.com/software-engineering",
    siteName: "Verve Nova Technologies",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Software Engineering - Verve Nova Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Software Development Company in Noida & Delhi NCR | Verve Nova",
    description: "Enterprise custom software development, full stack web systems, and SaaS engineering.",
    creator: "@vervenova",
  },
};

export default function SoftwareEngineeringPage() {
  return (
    <ServiceTemplate 
      title="Software Engineering"
      subtitle="Architecting High-Performance, Scalable Software Systems"
      overview="At Verve Nova Tech, we engineer robust software systems designed to support enterprise-scale operations. Our development approach focuses on scalability, performance, and long-term adaptability, ensuring your technology evolves with your business."
      deliverableLabel="What We Build"
      deliverables={[
        {
          title: "Web Platforms",
          description: "Fast, reliable websites built to handle high traffic and scale with your user base."
        },
        {
          title: "Mobile Apps",
          description: "Custom mobile applications designed for seamless performance and great user experiences."
        },
        {
          title: "Custom Systems",
          description: "Tailor-made software solutions built to solve your unique business challenges."
        }
      ]}
      capabilities={[
        "Scalable System Architecture",
        "Modular & Maintainable Codebase",
        "Performance Optimization",
        "Security-First Development"
      ]}
      ctaText="Start Building Scalable Systems"
    />
  );
}

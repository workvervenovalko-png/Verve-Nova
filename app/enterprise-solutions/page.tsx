import { Metadata } from "next";
import { ServiceTemplate } from "@/components/service-template";

export const metadata: Metadata = {
  title: "Enterprise Software Development & ERP/CRM Solutions Company | Verve Nova",
  description: "Enterprise software development company in Noida & Delhi NCR. Custom ERP systems, enterprise CRM architecture, and end-to-end business automation solutions for scaling operations.",
  keywords: [
    "Enterprise Software Development",
    "Custom Software Development Company",
    "IT Solutions Company",
    "IT Company in Noida",
    "ERP Development Company",
    "CRM Development Company",
    "Business Process Automation",
    "Outsource Software Development",
    "Best IT Company for Business Solutions"
  ],
  alternates: {
    canonical: "https://vervenovatech.com/enterprise-solutions",
  },
  openGraph: {
    title: "Enterprise Software Development & ERP/CRM Systems | Verve Nova",
    description: "Unified platforms for scalable business operations, departmental sync, and automated enterprise reporting.",
    url: "https://vervenovatech.com/enterprise-solutions",
    siteName: "Verve Nova Technologies",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Enterprise Solutions - Verve Nova Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Software Development Company | Verve Nova",
    description: "Custom ERP, CRM, and enterprise automation software in Noida & Delhi NCR.",
    creator: "@vervenova",
  },
};

export default function EnterpriseSolutionsPage() {
  return (
    <ServiceTemplate 
      title="Enterprise Solutions"
      subtitle="Unified Platforms for Scalable Business Operations"
      overview="We design enterprise-grade systems that centralize processes, improve efficiency, and enable data-driven decision-making across organizations."
      deliverableLabel="What We Build"
      deliverables={[
        {
          title: "Team Sync Tools",
          description: "Internal software that helps your departments communicate and share data perfectly."
        },
        {
          title: "Operations Hub",
          description: "A single platform to manage your inventory, orders, and employees from one place."
        },
        {
          title: "Reporting Dashboards",
          description: "Clear, easy-to-read reports that show you exactly how your business is performing."
        }
      ]}
      capabilities={[
        "Process Integration",
        "Centralized Data Systems",
        "Scalable Architecture",
        "Business Intelligence"
      ]}
      ctaText="Transform Your Business Operations"
    />
  );
}

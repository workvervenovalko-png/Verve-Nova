import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software Development Services & Engineering Capabilities | Noida & Global",
  description: "Explore 25+ specialized software development services in Noida & Delhi NCR: Web Applications, Mobile Apps (Android/iOS), Agentic AI, Cloud DevOps, and Custom Enterprise Software.",
  keywords: [
    "Software Development Services",
    "Software Development Company",
    "Custom Software Development Company",
    "Software Development Company in Noida",
    "Web & App Development Company",
    "Mobile App Development Services",
    "AI Development Company",
    "IT Solutions Company",
    "Hire Software Development Company",
    "Software Development Firm"
  ],
  alternates: {
    canonical: "https://vervenovatech.com/services",
  },
  openGraph: {
    title: "Software Development Services | Verve Nova Technologies Noida",
    description: "Full-spectrum software engineering, mobile apps, cloud systems, and AI automation for global enterprises.",
    url: "https://vervenovatech.com/services",
    siteName: "Verve Nova Technologies",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Services - Verve Nova Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Development Services in Noida | Verve Nova",
    description: "25+ specialized engineering services across web, mobile, cloud, and agentic AI.",
    creator: "@vervenova",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software Development Portfolio & SaaS Case Studies | Verve Nova",
  description: "Explore live production software engineered by Verve Nova Technologies: Quick commerce platforms, mobile booking engines, AI audio transcription, and multi-tenant SaaS products.",
  keywords: [
    "Need a team to build SaaS product",
    "Software Development Company for Startups",
    "Mobile App Development Company Near Me",
    "Software Development Portfolio",
    "Production Systems",
    "ChotU Quick Commerce",
    "ServiceHub Play Store App",
    "Advance Transcription AI",
    "Verve Nova Projects"
  ],
  alternates: {
    canonical: "https://vervenovatech.com/projects",
  },
  openGraph: {
    title: "Featured Engineering Projects & Portfolio | Verve Nova Technologies",
    description: "Explore live enterprise web platforms, mobile apps, and SaaS systems engineered by Verve Nova Technologies.",
    url: "https://vervenovatech.com/projects",
    siteName: "Verve Nova Technologies",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Projects - Verve Nova Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Production Software Portfolio | Verve Nova Technologies",
    description: "Live SaaS products, mobile apps, and cloud systems built by Verve Nova.",
    creator: "@vervenova",
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

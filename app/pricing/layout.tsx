import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software Development Cost & Custom Pricing Quote | Verve Nova",
  description: "Transparent software development cost, MVP sprint packages, and custom quotes. Affordable software development company for startups and small businesses in Noida & worldwide.",
  keywords: [
    "Software Development Cost",
    "Custom Software Development Quote",
    "Affordable Software Development Company",
    "Software Development Company for Startups",
    "Software Development Company for Small Business",
    "Hire Software Development Company",
    "MVP Development Packages",
    "App Development Cost",
    "Verve Nova Pricing"
  ],
  alternates: {
    canonical: "https://vervenovatech.com/pricing",
  },
  openGraph: {
    title: "Software Development Cost & Packages | Verve Nova Technologies",
    description: "Transparent, milestone-based pricing for software engineering, MVP sprints, and enterprise platforms.",
    url: "https://vervenovatech.com/pricing",
    siteName: "Verve Nova Technologies",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Pricing - Verve Nova Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Development Cost & Custom Quote | Verve Nova",
    description: "Affordable custom software and MVP development packages.",
    creator: "@vervenova",
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}

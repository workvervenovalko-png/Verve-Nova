import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hire Software Development Company | Request Proposal & Consultation",
  description: "Hire top software developers and AI engineers in Noida & Delhi NCR. Get a custom software development quote within 2-4 hours. Free technical architecture discovery.",
  keywords: [
    "Hire Software Development Company",
    "Custom Software Developers for Hire",
    "Outsource Software Development",
    "Software Development Company in Noida",
    "Hire an AI development agency",
    "Request Software Proposal",
    "Software Development Partner",
    "Looking for a company to develop my business website",
    "Contact Verve Nova"
  ],
  alternates: {
    canonical: "https://vervenovatech.com/contact",
  },
  openGraph: {
    title: "Hire Software Development Company | Request Consultation | Verve Nova",
    description: "Get in touch with Verve Nova's software engineering and systems leadership in Noida. Rapid 2-4 hour executive response.",
    url: "https://vervenovatech.com/contact",
    siteName: "Verve Nova Technologies",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Contact - Verve Nova Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Software Development Company in Noida | Verve Nova",
    description: "Request a custom quote or architectural discovery consultation.",
    creator: "@vervenova",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

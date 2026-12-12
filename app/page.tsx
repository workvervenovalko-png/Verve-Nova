import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Best Software Development Company in Noida & Delhi NCR | Verve Nova Technologies",
  description: "Verve Nova Technologies is the #1 custom software development company in Noida & Delhi NCR. We build scalable web platforms, iOS & Android mobile apps, agentic AI solutions, and SaaS products for startups and enterprises worldwide.",
  keywords: [
    "Software Development Company",
    "Best Software Development Company",
    "Software Development Company in Noida",
    "Custom Software Development Company",
    "Web & App Development Company",
    "AI Development Company",
    "Agentic AI Development Agency",
    "Mobile App Development Services",
    "IT Solutions Company",
    "Hire Software Development Company",
    "Software Development Company for Startups",
    "Affordable custom software development services",
    "Looking for a company to develop my business website",
    "Mobile app development company near me",
    "Need a team to build SaaS product",
    "React JS Development Company",
    "Next.js Development Company",
    "MERN Stack Development Company",
    "Flutter App Development Company",
    "Software Development Company in Delhi NCR"
  ],
  alternates: {
    canonical: "https://vervenovatech.com",
  },
  openGraph: {
    title: "Best Software Development Company in Noida & Delhi NCR | Verve Nova",
    description: "Enterprise custom software development, mobile apps, and agentic AI systems. Trusted by high-growth startups and global enterprises.",
    url: "https://vervenovatech.com",
    siteName: "Verve Nova Technologies",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Verve Nova Technologies - Software Development Company in Noida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Software Development Company in Noida & Delhi NCR | Verve Nova",
    description: "Enterprise custom software development, mobile apps, and agentic AI systems.",
    creator: "@vervenova",
  },
};

import { Navbar } from "@/components/navbar";
import { HeroDialStage } from "@/components/hero-dial-stage";
import { ReadyProjects } from "@/components/ready-projects";
import { FAQSection } from "@/components/faq-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F5F4] text-[#0A0A0C] relative font-sans selection:bg-[#0070F3]/20">
      <Navbar />
      <HeroDialStage />
      <ReadyProjects />
      <FAQSection />
      <ContactSection />
            <Script
        id="homepage-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Why choose Verve Nova as your software development company in Noida & Delhi NCR?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Verve Nova Technologies delivers institutional-grade software engineering, modern cloud architectures, and agentic AI solutions. We provide dedicated development teams, transparent milestone pricing, 24/7 post-launch support, and rapid turnaround for startups and enterprises."
                }
              },
              {
                "@type": "Question",
                "name": "How much does custom software development cost?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Software development costs vary based on scope, feature complexity, and architecture. We offer affordable MVP sprint packages starting from competitive pricing for startups as well as custom enterprise milestone contracts with zero hidden fees."
                }
              },
              {
                "@type": "Question",
                "name": "How long does it take to develop a custom web or mobile app?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Standard business websites and MVPs typically take 1 to 3 weeks, while comprehensive web platforms and cross-platform mobile apps take 4 to 8 weeks. We provide guaranteed project timelines before kickoff."
                }
              },
              {
                "@type": "Question",
                "name": "Can you build AI chatbots and agentic AI workflows?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, our specialized AI division engineers custom LLM integrations, conversational customer support chatbots, and autonomous multi-agent workflows that automate repetitive business processes."
                }
              },
              {
                "@type": "Question",
                "name": "Do clients get 100% source code and intellectual property (IP) ownership?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, 100%. Every engagement with Verve Nova Technologies is backed by a mutual NDA and complete source code and intellectual property handover upon milestone settlement."
                }
              },
              {
                "@type": "Question",
                "name": "Do you provide software development services across Noida, Delhi NCR, and globally?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, Verve Nova Technologies operates from Noida (Delhi NCR), serving clients across Noida, Greater Noida, Delhi NCR, Gurgaon, pan-India, and international clients across the US, UK, and UAE."
                }
              }
            ]
          })
        }}
      />
      <Script
        id="homepage-speakable-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://vervenovatech.com/#webpage",
            "url": "https://vervenovatech.com",
            "name": "Verve Nova Technologies (VNT) — Software, Mobile Apps & Agentic AI in Noida NCR",
            "isPartOf": { "@id": "https://vervenovatech.com/#organization" },
            "speakable": {
              "@type": "SpeakableSpecification",
              "cssSelector": ["h1", "h2", "main p"]
            }
          })
        }}
      />
      <Footer />
    </main>
  );
}

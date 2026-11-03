import { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CareersHero, WhyJoinUs, InternshipProgram, ApplicationProcess } from "@/components/careers-sections";
import { NoiseTexture } from "@/components/ui/noise-texture";

export const metadata: Metadata = {
  title: "Careers & Software Engineering Jobs in Noida | Verve Nova",
  description: "Join premier software development company in Noida. Explore engineering roles, mobile app development jobs, AI research internships, and PPO pathways in modern software systems.",
  keywords: [
    "Software Development Company in Noida Careers",
    "Tech Careers Noida",
    "Software Engineering Internship",
    "Web Development Internship",
    "UI UX Design Internship",
    "Professional Software Developers",
    "Verve Nova Careers",
    "Verve Nova Technologies PPO"
  ],
  alternates: {
    canonical: "https://vervenovatech.com/careers",
  },
  openGraph: {
    title: "Careers & Engineering Internships in Noida | Verve Nova",
    description: "Build cutting-edge enterprise cloud systems, AI tools, and digital platforms. Apply for live internships and roles.",
    url: "https://vervenovatech.com/careers",
    siteName: "Verve Nova Technologies",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Careers - Verve Nova Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Engineering Careers in Noida | Verve Nova",
    description: "Explore engineering roles and high-impact internships at Verve Nova Technologies.",
    creator: "@vervenova",
  },
};

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background selection:bg-indigo-500/10 selection:text-indigo-900 overflow-hidden">
      <NoiseTexture />
      <Navbar />
      <CareersHero />
      <WhyJoinUs />
      <InternshipProgram />
      <ApplicationProcess />
      <Footer />
    </main>
  );
}

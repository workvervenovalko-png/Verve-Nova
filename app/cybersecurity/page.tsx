import { Metadata } from "next";
import { ServiceTemplate } from "@/components/service-template";

export const metadata: Metadata = {
  title: "Cybersecurity Audits, VAPT & Secure Software Development | Verve Nova",
  description: "Institutional cybersecurity audits, penetration testing (VAPT), compliance certifications, and secure software development partner in Noida & Delhi NCR.",
  keywords: [
    "Cybersecurity Audits",
    "VAPT Testing",
    "Secure Software Development",
    "IT Solutions Company in Noida",
    "Enterprise Cybersecurity",
    "Zero-Trust Architecture",
    "Penetration Testing Services",
    "Security Compliance Audits"
  ],
  alternates: {
    canonical: "https://vervenovatech.com/cybersecurity",
  },
  openGraph: {
    title: "Cybersecurity Audits & Secure Software Engineering | Verve Nova",
    description: "Protecting systems, securing high-growth architectures, and preventing breaches with 24/7 proactive security posture.",
    url: "https://vervenovatech.com/cybersecurity",
    siteName: "Verve Nova Technologies",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Cybersecurity - Verve Nova Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cybersecurity Audits & Secure Engineering | Verve Nova",
    description: "VAPT audits, zero-trust infrastructure, and compliance protection.",
    creator: "@vervenova",
  },
};

export default function CybersecurityPage() {
  return (
    <ServiceTemplate 
      title="Cybersecurity"
      subtitle="Protecting Systems. Securing Growth."
      overview="We provide advanced cybersecurity solutions and strategic consulting to safeguard digital assets and ensure compliance in an evolving threat landscape."
      deliverableLabel="What We Deliver"
      deliverables={[
        {
          title: "Full Security Audits",
          description: "We find the 'holes' in your current security before hackers do, so you stay one step ahead."
        },
        {
          title: "Real-time Protection",
          description: "Systems that watch your company data 24/7 to stop threats instantly."
        },
        {
          title: "Safe Scale Strategy",
          description: "Expert advice on how to keep your business secure as you grow into new markets."
        }
      ]}
      capabilities={[
        "Threat Detection & Prevention",
        "Vulnerability Assessments",
        "Data Protection Protocols",
        "Compliance & Risk Advisory"
      ]}
      ctaText="Secure Your Digital Operations"
    />
  );
}

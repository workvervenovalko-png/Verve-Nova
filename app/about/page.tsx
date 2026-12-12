import { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Target,
  Code2,
  Users,
  Terminal,
  Cpu,
  Mail,
  Phone,
  Cloud,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Best Software Development Company & Leadership in Noida",
  description:
    "Learn about Verve Nova Technologies and Founder & CEO Puneet Kushwaha. Top software development firm in Noida & Delhi NCR delivering custom cloud systems, mobile apps, and AI platforms.",
  keywords: [
    "Software Development Company",
    "Best Software Development Company",
    "Software Development Firm",
    "Software Development Partner",
    "Professional Software Developers",
    "Software Development Company in Noida",
    "IT Company in Noida",
    "Puneet Kushwaha",
    "Puneet Kushwaha Founder CEO",
    "Verve Nova Technologies Leadership",
  ],
  alternates: {
    canonical: "https://vervenovatech.com/about",
  },
  openGraph: {
    title:
      "About Verve Nova Technologies | Best Software Development Company in Noida",
    description:
      "Engineered with architectural rigor. Meet Puneet Kushwaha, Founder & CEO at Verve Nova Technologies.",
    url: "https://vervenovatech.com/about",
    siteName: "Verve Nova Technologies",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Verve Nova Technologies | Leadership & Architecture",
    description:
      "Meet the team and leadership powering Verve Nova Technologies in Noida & Delhi NCR.",
    creator: "@vervenova",
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Verve Nova Technologies & Leadership",
    url: "https://vervenovatech.com/about",
    description:
      "Verve Nova Technologies is an enterprise software engineering studio founded and led by Puneet Kushwaha, Principal Systems Architect and Technology Executive.",
    mainEntity: {
      "@type": "Person",
      name: "Puneet Kushwaha",
      jobTitle: "Founder & Chief Executive Officer",
      worksFor: {
        "@type": "Organization",
        name: "Verve Nova Technologies",
        url: "https://vervenovatech.com",
      },
      knowsAbout: [
        "Enterprise Cloud Systems Architecture",
        "Distributed Systems & Microservices",
        "High-Concurrency SaaS Engineering",
        "Next.js, TypeScript & Node.js Ecosystems",
        "Enterprise ERP & POS Platforms (VNT Billzer, Verve CRM, Verve ERP)",
        "Zero-Trust Cybersecurity & ISO 27001 Governance Standards",
      ],
      sameAs: [
        "https://www.linkedin.com/company/verve-nova/",
        "https://github.com/workvervenovalko-png",
      ],
    },
  };

  return (
    <main className="min-h-screen halftone-canvas text-[#0A0A0C] selection:bg-[#0070F3] selection:text-white font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      {/* Editorial Halftone Studio Hero */}
      <section className="pt-36 sm:pt-44 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1392px] mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0070F3] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-7">
            THE STUDIO PROFILE · SECTOR 62 NOIDA
          </span>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-normal text-[#0A0A0C] leading-[0.96] tracking-[-0.04em] max-w-5xl mb-8">
            Architected with{" "}
            <span className="inline-flex items-center justify-center px-6 sm:px-8 py-1 rounded-full bg-[#7C3AED] text-white font-medium align-middle">
              precision.
            </span>
            <br />
            Engineered for <span className="text-[#0070F3]">global scale.</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4 border-t border-black/10">
            <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
              Verve Nova Technologies (VNT) is an enterprise software, mobile app,
              and Agentic AI engineering studio delivering fault-tolerant cloud
              systems and proprietary SaaS platforms worldwide.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-[#0A0A0C] hover:bg-[#0070F3] text-white text-sm font-medium transition-colors"
              >
                <span className="nc-roll">
                  <span className="nc-roll-inner">
                    <span>Explore work</span>
                    <span>View case studies</span>
                  </span>
                </span>
                <span className="w-8 h-8 rounded-full bg-white text-[#0A0A0C] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Founder & Leadership Spotlight */}
      <section id="leadership" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1392px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Executive Card */}
            <div className="lg:col-span-5 bg-white rounded-[32px] border border-black/[0.08] shadow-[0_24px_60px_-20px_rgba(10,10,12,0.12)] p-8 sm:p-10 relative">
              <div className="flex items-center justify-between mb-7">
                <div className="w-20 h-20 rounded-2xl bg-[#0A0A0C] text-white flex items-center justify-center font-display font-bold text-2xl shadow-lg">
                  PK
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#EDEDED] text-[#0A0A0C] font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                  Founder &amp; CEO
                </span>
              </div>

              <h2 className="font-display text-3xl font-medium text-[#0A0A0C] tracking-tight">
                Puneet Kushwaha
              </h2>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0070F3] font-bold mt-1.5 mb-5">
                Principal Systems Architect · Noida NCR
              </p>

              <p className="text-sm text-zinc-600 leading-relaxed mb-7">
                Technology executive and enterprise software architect focused on
                distributed cloud systems, high-concurrency microservices, and
                mission-critical SaaS products across Verve Nova Technologies.
              </p>

              {/* Credentials */}
              <div className="space-y-3 py-5 border-y border-black/10 mb-6">
                <div className="flex items-center gap-3 text-xs font-medium text-[#0A0A0C]">
                  <Terminal className="w-4 h-4 text-[#0070F3] shrink-0" />
                  <span>Enterprise Cloud &amp; Distributed Systems Architect</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-medium text-[#0A0A0C]">
                  <Cpu className="w-4 h-4 text-[#7C3AED] shrink-0" />
                  <span>Principal Architect: VNT Billzer, Verve CRM &amp; ERP</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-medium text-[#0A0A0C]">
                  <Cloud className="w-4 h-4 text-[#0070F3] shrink-0" />
                  <span>High-Availability AWS &amp; Kubernetes Infrastructure</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-medium text-[#0A0A0C]">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Zero-Trust Cybersecurity &amp; ISO 27001 Standards</span>
                </div>
              </div>

              {/* Signature */}
              <div className="mb-7">
                <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400 mb-2">
                  Executive Endorsement
                </span>
                <img
                  src="/signatures/sign.png"
                  alt="Puneet Kushwaha Official Signature"
                  className="h-10 object-contain opacity-90"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="https://wa.me/917380663685?text=Hi%20Puneet%2C%20I%20would%20like%20to%20discuss%20an%20enterprise%20software%20project%20with%20Verve%20Nova."
                  target="_blank"
                  className="h-11 rounded-full bg-[#0070F3] hover:bg-[#7C3AED] text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </Link>
                <Link
                  href="mailto:contact@vervenovatech.com"
                  className="h-11 rounded-full bg-[#0A0A0C] hover:bg-[#0070F3] text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email CEO</span>
                </Link>
              </div>
            </div>

            {/* Right Story & Quote Column */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Sculpted Dark Quote Card */}
              <div
                data-surface="dark"
                className="bg-[#0A0A0C] text-white rounded-[32px] p-8 sm:p-10 relative overflow-hidden"
              >
                <span className="inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-[#60A5FA] mb-4">
                  EXECUTIVE MANDATE
                </span>
                <blockquote className="font-display text-xl sm:text-2xl font-normal text-white leading-snug tracking-tight">
                  &ldquo;In enterprise software engineering, architectural
                  discipline is non-negotiable. We engineer systems that deliver
                  measurable operational efficiency, sub-second latency, and
                  uncompromising fault tolerance globally.&rdquo;
                </blockquote>
                <div className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  — Puneet Kushwaha, Founder &amp; CEO
                </div>
              </div>

              {/* Studio Narrative Card */}
              <div className="bg-white rounded-[32px] border border-black/[0.08] p-8 sm:p-10 space-y-5 text-sm sm:text-base text-zinc-600 leading-relaxed">
                <p>
                  As an enterprise systems architect and engineering leader,
                  Puneet founded{" "}
                  <strong className="text-[#0A0A0C]">
                    Verve Nova Technologies
                  </strong>{" "}
                  with one mandate: replace bloated legacy IT templates with
                  resilient cloud-native engineering, clean microservices, and
                  refined digital craft.
                </p>
                <p>
                  With a technical core built around{" "}
                  <strong className="text-[#0A0A0C]">
                    Next.js, Node.js, distributed databases, and containerized
                    pipelines
                  </strong>
                  , our Sector 62 Noida squad oversees architecture and delivery
                  end-to-end—ensuring zero hidden debt, mutual NDA compliance,
                  and 100% client IP ownership.
                </p>
                <p>
                  Our team has also engineered proprietary enterprise software
                  suites including{" "}
                  <strong className="text-[#0A0A0C]">VNT Billzer</strong>,{" "}
                  <strong className="text-[#0A0A0C]">Verve CRM</strong>, and{" "}
                  <strong className="text-[#0A0A0C]">Verve ERP</strong>, alongside
                  client launches across SaaS, D2C e-commerce, and mobile apps.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-5 rounded-2xl bg-[#EDEDED]/70 border border-black/[0.06]">
                    <div className="flex items-center gap-2 mb-2">
                      <Code2 className="w-4 h-4 text-[#0070F3]" />
                      <h3 className="font-display text-sm font-semibold text-[#0A0A0C]">
                        Architectural Rigor
                      </h3>
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Modular codebases, automated CI/CD gates, horizontal
                      scaling, and verifiable security across every deploy.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#EDEDED]/70 border border-black/[0.06]">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-[#7C3AED]" />
                      <h3 className="font-display text-sm font-semibold text-[#0A0A0C]">
                        Direct Senior Ownership
                      </h3>
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Work directly with systems architects instead of layered
                      account managers, cutting discovery-to-launch in half.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Sculpted Standards Section -> Flows directly into Footer */}
      <section
        data-surface="dark"
        className="mt-12 bg-[#070709] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-10 rounded-t-[40px] sm:rounded-t-[56px]"
      >
        <div className="max-w-[1392px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#7C3AED] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                ENGINEERING STANDARDS
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-normal leading-[0.98] tracking-[-0.035em]">
                Why founders choose{" "}
                <span className="text-[#0070F3]">Verve Nova Tech.</span>
              </h2>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white text-sm font-medium transition-colors self-start lg:self-auto shrink-0"
            >
              <span className="nc-roll">
                <span className="nc-roll-inner">
                  <span>Book architecture call</span>
                  <span>Start project</span>
                </span>
              </span>
              <span className="w-8 h-8 rounded-full bg-[#0A0A0C] group-hover:bg-white text-white group-hover:text-[#0070F3] flex items-center justify-center transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Surgical Craft",
                desc: "Every layout, micro-interaction, and API route is engineered intentionally—sub-second Core Web Vitals with zero template bloat.",
                icon: Target,
                accent: "bg-[#0070F3]",
              },
              {
                num: "02",
                title: "100% Client IP Ownership",
                desc: "Every build starts with a mutual NDA and finishes with full repository, cloud, and intellectual property handover.",
                icon: ShieldCheck,
                accent: "bg-[#7C3AED]",
              },
              {
                num: "03",
                title: "Active Agentic AI",
                desc: "From RAG pipelines to autonomous multi-agent CRM automation, intelligence is wired straight into your product core.",
                icon: Zap,
                accent: "bg-emerald-500",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="p-8 sm:p-10 rounded-[32px] bg-[#131316] border border-white/[0.08] hover:border-[#0070F3]/60 transition-colors flex flex-col justify-between gap-8"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`w-11 h-11 rounded-full ${item.accent} text-white font-mono text-xs font-bold flex items-center justify-center`}
                  >
                    {item.num}
                  </span>
                  <item.icon className="w-5 h-5 text-zinc-400" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium text-white mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

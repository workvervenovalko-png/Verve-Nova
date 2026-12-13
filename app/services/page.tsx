"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import {
  Code2,
  Smartphone,
  Cpu,
  Building2,
  Cloud,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Layers,
  Server,
  Database,
  Lock,
  GitBranch,
  BarChart3,
  Bot,
  Workflow,
  CreditCard,
  Palette,
  Search,
  ShieldAlert,
  Headphones,
  LifeBuoy,
  Users,
} from "lucide-react";

interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category:
    | "Web & Mobile"
    | "AI & Automation"
    | "Enterprise & Cloud"
    | "Security & Audits"
    | "Design & Growth"
    | "CX, BPO & Tech Support";
  badge: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  deliverables: string[];
  techStack: string[];
  featured?: boolean;
}

const allServices: ServiceItem[] = [
  {
    id: "web-applications",
    slug: "web-applications",
    title: "Web Application Engineering",
    category: "Web & Mobile",
    badge: "Core Architecture",
    description:
      "High-performance, responsive, and secure web applications engineered to handle massive concurrent traffic with zero latency bottlenecks.",
    icon: Code2,
    deliverables: [
      "Enterprise Web Portals",
      "Multi-tenant SaaS Platforms",
      "High-Conversion E-Commerce",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js"],
    featured: true,
  },
  {
    id: "mobile-applications",
    slug: "mobile-applications",
    title: "Mobile Application Development",
    category: "Web & Mobile",
    badge: "iOS & Android",
    description:
      "Native and cross-platform mobile apps built with fluid 60fps animations, offline-first sync engines, and verified store deployment (e.g. ServiceHub on Google Play).",
    icon: Smartphone,
    deliverables: [
      "Consumer Mobile Ecosystems",
      "Field Force GPS Tracking",
      "Real-Time Push & Siren Alerts",
    ],
    techStack: ["React Native", "Flutter", "Kotlin", "Swift"],
    featured: true,
  },
  {
    id: "custom-platforms",
    slug: "custom-platforms",
    title: "Custom Platform Architecture",
    category: "Web & Mobile",
    badge: "Bespoke Engineering",
    description:
      "Tailor-made software built from the ground up to match unique operational workflows without compromising on scalability or maintainability.",
    icon: Layers,
    deliverables: [
      "Domain-Specific Architecture",
      "Custom Logic Engines",
      "Third-Party API Integrations",
    ],
    techStack: ["PostgreSQL", "Docker", "GraphQL", "Tailwind CSS"],
  },
  {
    id: "rest-apis",
    slug: "rest-apis",
    title: "High-Throughput REST APIs",
    category: "Web & Mobile",
    badge: "Backend Core",
    description:
      "Clean, documented, and versioned API microservices engineered for low-latency client synchronization and seamless third-party partner integration.",
    icon: Server,
    deliverables: [
      "Public API Developer Portals",
      "Mobile Sync Backends",
      "Rate-Limited Gateway Proxies",
    ],
    techStack: ["Node.js", "Express", "PostgreSQL", "Redis"],
  },
  {
    id: "payment-integrations",
    slug: "payment-integrations",
    title: "Payment Gateway Systems",
    category: "Web & Mobile",
    badge: "Fintech Engine",
    description:
      "Frictionless, PCI-compliant payment integrations supporting recurring subscriptions, smart dunning, split marketplace disbursements, and multi-currency transactions.",
    icon: CreditCard,
    deliverables: [
      "Subscription Billing Engines",
      "Razorpay / Stripe Connect",
      "Tax & GST Automation",
    ],
    techStack: ["Stripe", "Razorpay", "Webhooks", "PostgreSQL"],
  },
  {
    id: "ai-chatbots",
    slug: "ai-chatbots",
    title: "Enterprise AI Agents & Chatbots",
    category: "AI & Automation",
    badge: "Autonomous AI",
    description:
      "Conversational assistants and customer support bots powered by LLMs, fine-tuned with company documentation and automated CRM sync.",
    icon: Bot,
    deliverables: [
      "Multi-Channel Chatbots",
      "Knowledge Base RAG Engines",
      "Automated Lead Qualification",
    ],
    techStack: ["OpenAI API", "Claude", "LangChain", "Vector DBs"],
    featured: true,
  },
  {
    id: "workflow-automation",
    slug: "workflow-automation",
    title: "Workflow & Process Automation",
    category: "AI & Automation",
    badge: "Zero Manual Work",
    description:
      "End-to-end operational automation eliminating repetitive manual tasks between CRM, ERP, messaging channels, and inventory systems.",
    icon: Workflow,
    deliverables: [
      "Event-Driven Workflows",
      "Custom Webhooks & Scripting",
      "Cross-Platform Sync",
    ],
    techStack: ["n8n", "Node.js", "Python", "Zapier"],
  },
  {
    id: "intelligent-systems",
    slug: "intelligent-systems",
    title: "Machine Learning & Predictive Systems",
    category: "AI & Automation",
    badge: "Neural Insights",
    description:
      "Predictive data modeling and neural analytics that forecast inventory demand, user churn, and business anomalies in real-time.",
    icon: Cpu,
    deliverables: [
      "Predictive Churn Modeling",
      "Demand Forecasting",
      "Automated Anomaly Detection",
    ],
    techStack: ["Python", "TensorFlow", "Scikit-Learn", "FastAPI"],
  },
  {
    id: "enterprise-software",
    slug: "enterprise-software",
    title: "Enterprise Software Modernization",
    category: "Enterprise & Cloud",
    badge: "Mission Critical",
    description:
      "Large-scale systems engineered to orchestrate multi-department operations, modernize legacy monoliths, and guarantee 99.9% uptime.",
    icon: Building2,
    deliverables: [
      "Legacy Monolith Refactoring",
      "Microservices Migration",
      "Departmental Orchestration",
    ],
    techStack: ["Microservices", "Docker", "PostgreSQL", "Kubernetes"],
    featured: true,
  },
  {
    id: "crm-development",
    slug: "crm-development",
    title: "Custom CRM Systems",
    category: "Enterprise & Cloud",
    badge: "Pipeline Engine",
    description:
      "Tailor-made client relationship platforms that track leads from first click to closed deal, built specifically around your sales pipeline.",
    icon: BarChart3,
    deliverables: [
      "Lead Attribution Tracking",
      "Automated Follow-ups",
      "Executive Revenue Dashboards",
    ],
    techStack: ["React", "Node.js", "PostgreSQL", "Supabase"],
  },
  {
    id: "erp-solutions",
    slug: "erp-solutions",
    title: "Enterprise ERP Solutions",
    category: "Enterprise & Cloud",
    badge: "Operations Hub",
    description:
      "Unified institutional resource planning systems uniting supply chain, warehousing, payroll, and financial ledgers into one truth source.",
    icon: Database,
    deliverables: [
      "Inventory & Warehouse Sync",
      "Automated Payroll Modules",
      "Real-Time Ledger Audits",
    ],
    techStack: ["Next.js", "PostgreSQL", "Redis", "TypeScript"],
  },
  {
    id: "cloud-deployment",
    slug: "cloud-deployment",
    title: "Cloud Infrastructure & Hosting",
    category: "Enterprise & Cloud",
    badge: "High Availability",
    description:
      "Production cloud environments built on AWS, GCP, and Vercel with automated load balancing, CDN edge caching, and zero-downtime rolling deploys.",
    icon: Cloud,
    deliverables: [
      "AWS / GCP Cloud Architecture",
      "Edge CDN Configuration",
      "Database Sharding & Caching",
    ],
    techStack: ["AWS", "Vercel", "Docker", "Cloudflare"],
  },
  {
    id: "cicd-pipelines",
    slug: "cicd-pipelines",
    title: "CI/CD & DevOps Automation",
    category: "Enterprise & Cloud",
    badge: "Continuous Delivery",
    description:
      "Automated test suites, linting gates, and staging-to-production pipelines that allow your team to deploy software safely multiple times a day.",
    icon: GitBranch,
    deliverables: [
      "GitHub Actions Workflows",
      "Automated Unit/E2E Tests",
      "Multi-Environment Staging",
    ],
    techStack: ["GitHub Actions", "Docker", "Jest", "Playwright"],
  },
  {
    id: "security-audits",
    slug: "security-audits",
    title: "Cybersecurity & Vulnerability Audits",
    category: "Security & Audits",
    badge: "Zero Vulnerabilities",
    description:
      "Comprehensive penetration testing and source code security audits to uncover SQLi, XSS, exposed tokens, and infrastructure vulnerabilities.",
    icon: ShieldCheck,
    deliverables: [
      "Penetration Testing Reports",
      "OWASP Top 10 Hardening",
      "Secrets & Env Variable Audit",
    ],
    techStack: ["OWASP", "SSL/TLS", "Burp Suite", "SonarQube"],
    featured: true,
  },
  {
    id: "secure-authentication",
    slug: "secure-authentication",
    title: "Identity & Access Management (IAM)",
    category: "Security & Audits",
    badge: "Role-Based Security",
    description:
      "Industry-standard authentication architectures with Multi-Factor Authentication (MFA), Single Sign-On (SSO), and granular role permissions.",
    icon: Lock,
    deliverables: [
      "Role-Based Access Control (RBAC)",
      "OAuth2 & SSO Integration",
      "Biometric / OTP Verification",
    ],
    techStack: ["NextAuth", "Supabase Auth", "JWT", "OAuth2"],
  },
  {
    id: "risk-analysis",
    slug: "risk-analysis",
    title: "Technical Risk & Disaster Recovery",
    category: "Security & Audits",
    badge: "Disaster Preparedness",
    description:
      "Architectural resilience reviews, point-in-time database backups, and emergency failover protocols ensuring business continuity.",
    icon: ShieldAlert,
    deliverables: [
      "Failover & Backup Runbooks",
      "Compliance Gap Analysis",
      "Incident Response Protocols",
    ],
    techStack: ["S3 Backups", "Multi-AZ Cloud", "Redis Sentinel"],
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Product Design",
    category: "Design & Growth",
    badge: "User Experience",
    description:
      "Research-backed digital interfaces and modern component design systems crafted to elevate brand authority and maximize user conversion.",
    icon: Palette,
    deliverables: [
      "Interactive Figma Prototypes",
      "Custom Design Systems",
      "Responsive Mobile Wireframes",
    ],
    techStack: ["Figma", "Tailwind CSS", "Design Tokens"],
  },
  {
    id: "seo",
    slug: "seo",
    title: "Technical SEO & Speed Optimization",
    category: "Design & Growth",
    badge: "Top Google Ranking",
    description:
      "Core Web Vitals tuning, structured schema metadata, server-side rendering, and crawl budget optimization for maximum search visibility.",
    icon: Search,
    deliverables: [
      "Sub-Second Core Web Vitals",
      "Dynamic OpenGraph & Schema",
      "Sitemap & Robots Automation",
    ],
    techStack: ["Next.js SSR", "Google Search Console", "Lighthouse"],
  },
  {
    id: "customer-support-bpo",
    slug: "customer-support-bpo",
    title: "Customer Support & CX Operations (BPO)",
    category: "CX, BPO & Tech Support",
    badge: "Omnichannel CX",
    description:
      "Brand-trained remote support pods managing WhatsApp, Email, Live Chat, Instagram DMs, D2C order/COD confirmations, and voice support across 7 days.",
    icon: Headphones,
    deliverables: [
      "WhatsApp, Chat & Voice Support",
      "D2C Order, COD & Returns Desk",
      "Lead Calling & Appointment Booking",
    ],
    techStack: ["WhatsApp Business", "Shopify", "HubSpot", "Zoho CRM"],
    featured: true,
  },
  {
    id: "technical-support",
    slug: "technical-support",
    title: "Tier-1 & Tier-2 Technical Support",
    category: "CX, BPO & Tech Support",
    badge: "Tech-Trained Pods",
    description:
      "Engineering-backed technical support for SaaS, web platforms, and app makers—handling user onboarding, API/log debugging, and clean bug escalations.",
    icon: LifeBuoy,
    deliverables: [
      "SaaS Onboarding & Helpdesk Ops",
      "API, Webhook & Theme Debugging",
      "L1/L2 Application Maintenance",
    ],
    techStack: ["Zendesk", "Intercom", "Freshdesk", "Jira"],
    featured: true,
  },
  {
    id: "virtual-operations",
    slug: "virtual-operations",
    title: "Managed Support Pods & Overflow Ops",
    category: "CX, BPO & Tech Support",
    badge: "Flexible Seats",
    description:
      "Lean 1–5+ seat dedicated remote teams and white-label overflow capacity for startups, D2C brands, and agencies—starting with a low-risk 1-week pilot.",
    icon: Users,
    deliverables: [
      "Dedicated 1–5+ Seat Support Pods",
      "White-Label Agency Overflow",
      "7-Day & Global Shift Coverage",
    ],
    techStack: ["SLA Monitoring", "NDA Protected", "CSAT Tracking", "CRM Sync"],
  },
];

const categories = [
  "All Services",
  "Web & Mobile",
  "AI & Automation",
  "Enterprise & Cloud",
  "Security & Audits",
  "Design & Growth",
  "CX, BPO & Tech Support",
] as const;

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All Services");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredServices = allServices.filter((service) => {
    const matchesCategory =
      activeCategory === "All Services" || service.category === activeCategory;
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.techStack.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase())
      ) ||
      service.deliverables.some((d) =>
        d.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen halftone-canvas text-[#0A0A0C] selection:bg-[#0070F3] selection:text-white font-sans">
      <Navbar />

      {/* Editorial Halftone Hero */}
      <section className="pt-36 sm:pt-44 pb-14 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1392px] mx-auto">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 mb-5">
            CAPABILITIES · SOFTWARE, AI &amp; CX
          </p>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-normal text-[#0A0A0C] leading-[0.96] tracking-[-0.04em] max-w-5xl mb-7">
            Engineering services{" "}
            <span className="inline-flex items-center justify-center px-6 sm:px-8 py-1 rounded-full bg-[#7C3AED] text-white font-medium align-middle">
              built
            </span>{" "}
            to ship fast.
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 max-w-3xl leading-relaxed mb-12">
            From high-concurrency web platforms, Play Store &amp; iOS apps, and
            Agentic AI workflows to managed CX (BPO) and Tier-1/Tier-2 tech
            support pods—delivered with 100% IP ownership.
          </p>

          {/* 4 Guarantees Bento */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { val: "2 – 4 Weeks", label: "Rapid Production MVP" },
              { val: "100% IP", label: "Complete Code Ownership" },
              { val: "Senior Pods", label: "Direct Architect Access" },
              { val: "99.9% Uptime", label: "Cloud Hardened Security" },
            ].map((item) => (
              <div
                key={item.val}
                className="bg-white rounded-[24px] border border-black/[0.08] p-5 sm:p-6 shadow-xs"
              >
                <div className="font-display text-2xl sm:text-3xl font-medium text-[#0070F3] tracking-tight">
                  {item.val}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 mt-1.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-5 px-4 sm:px-6 lg:px-10 sticky top-[68px] z-30 bg-[#EDEDED]/90 backdrop-blur-xl border-y border-black/[0.08]">
        <div className="max-w-[1392px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 w-full lg:w-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === category
                    ? "bg-[#0A0A0C] text-white shadow-sm"
                    : "bg-white text-zinc-700 border border-black/[0.08] hover:border-black/30"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search capability or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-black/[0.1] rounded-full text-xs text-[#0A0A0C] placeholder-zinc-400 focus:outline-none focus:border-[#0070F3] transition-all"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1392px] mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#0A0A0C] tracking-tight">
              {activeCategory === "All Services"
                ? "All Engineering Services"
                : activeCategory}
            </h2>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 mt-1">
              {filteredServices.length}{" "}
              {filteredServices.length === 1 ? "CAPABILITY" : "CAPABILITIES"}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-5">
            <a
              href="https://cx.vervenovatech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0A0A0C] hover:bg-[#7C3AED] text-white text-xs font-medium transition-colors"
            >
              <span>CX &amp; BPO Portal (vervenova.cx)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0070F3] hover:text-[#7C3AED] transition-colors"
            >
              <span>Need custom scope?</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="text-center py-20 bg-white border border-black/[0.08] rounded-[32px] p-8">
            <Layers className="w-10 h-10 text-zinc-400 mx-auto mb-4" />
            <h3 className="font-display text-xl font-medium text-[#0A0A0C] mb-2">
              No matching services found
            </h3>
            <p className="text-zinc-600 text-sm mb-6 max-w-md mx-auto">
              Tell us what you want to build and our lead architects will scope a
              custom sprint.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All Services");
                setSearchQuery("");
              }}
              className="px-6 py-2.5 bg-[#0A0A0C] hover:bg-[#0070F3] text-white text-xs font-medium rounded-full transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(index * 0.04, 0.25),
                  }}
                  className="bg-white border border-black/[0.08] rounded-[28px] p-7 hover:shadow-[0_24px_60px_-20px_rgba(10,10,12,0.14)] hover:border-[#0070F3]/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#0A0A0C] text-white group-hover:bg-[#0070F3] flex items-center justify-center transition-colors shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                          service.featured
                            ? "bg-[#0070F3]/10 text-[#0070F3]"
                            : "bg-[#EDEDED] text-zinc-700"
                        }`}
                      >
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-medium text-[#0A0A0C] group-hover:text-[#0070F3] transition-colors mb-2.5 leading-snug tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <div className="space-y-2 mb-6 pt-4 border-t border-black/[0.06]">
                      <div className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-[0.16em] mb-2">
                        Deliverables
                      </div>
                      {service.deliverables.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-zinc-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {service.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-700 border border-zinc-300 px-2.5 py-0.5 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between gap-2 mt-auto">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0C] hover:text-[#0070F3] transition-colors"
                    >
                      <span>Explore service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="text-xs font-medium text-white bg-[#0A0A0C] hover:bg-[#7C3AED] px-4 py-1.5 rounded-full transition-colors"
                    >
                      Book call
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* Dark Methodology + Technologies -> Flows into Footer */}
      <section
        data-surface="dark"
        className="mt-10 bg-[#070709] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-10 rounded-t-[40px] sm:rounded-t-[56px]"
      >
        <div className="max-w-[1392px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-400 mb-4">
                DELIVERY METHODOLOGY
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.03em]">
                How we engineer &amp; deliver.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white text-sm font-medium transition-colors"
              >
                <span className="nc-roll">
                  <span className="nc-roll-inner">
                    <span>Schedule call</span>
                    <span>Start sprint</span>
                  </span>
                </span>
                <span className="w-8 h-8 rounded-full bg-[#0A0A0C] group-hover:bg-white text-white group-hover:text-[#0070F3] flex items-center justify-center transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
              <Link
                href="/pricing"
                className="px-5 py-2.5 rounded-full border border-white/15 hover:border-white/40 text-sm text-white transition-colors"
              >
                View Sprint Pricing
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-16">
            {[
              {
                num: "01",
                title: "Architecture Blueprint",
                desc: "Scope definition, schema modeling, cloud topology, and fixed weekly milestones before writing code.",
              },
              {
                num: "02",
                title: "Rapid Sprint MVP",
                desc: "Working software in 2–4 weeks with live staging links deployed early for continuous team testing.",
              },
              {
                num: "03",
                title: "Enterprise Hardening",
                desc: "Penetration testing, automated CI/CD gates, rate limiting, and query indexing for peak traffic.",
              },
              {
                num: "04",
                title: "Launch & Handover",
                desc: "Zero-downtime rollout, complete Git repository + 100% IP transfer, and 99.9% SLA monitoring.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-7 rounded-[28px] bg-[#131316] border border-white/[0.08]"
              >
                <span className="inline-flex w-10 h-10 rounded-full bg-[#0070F3] text-white font-mono text-xs font-bold items-center justify-center mb-5">
                  {step.num}
                </span>
                <h3 className="font-display text-lg font-medium text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Core Stack Strip */}
          <div className="pt-10 border-t border-white/10 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 mb-6">
              Core Engineering &amp; CX Stack
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-5xl mx-auto">
              {[
                "Next.js 16",
                "React 19",
                "TypeScript",
                "React Native",
                "Flutter",
                "Node.js",
                "Python",
                "FastAPI",
                "PostgreSQL",
                "MongoDB",
                "Redis",
                "Docker & K8s",
                "AWS / GCP",
                "OpenAI & Claude",
                "Zendesk",
                "Tailwind CSS",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full bg-[#131316] border border-white/10 font-mono text-[10px] uppercase tracking-wider text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

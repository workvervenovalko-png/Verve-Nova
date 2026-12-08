"use client";

import {
  Linkedin,
  ArrowUpRight,
  MessageCircle,
  Facebook,
  Instagram,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import * as React from "react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    { name: "Web Applications", href: "/services/web-applications" },
    { name: "Mobile Apps & APKs", href: "/services/mobile-applications" },
    { name: "AI Chatbots & Agents", href: "/services/ai-chatbots" },
    { name: "Workflow Automation", href: "/services/workflow-automation" },
    { name: "Customer Support & CX (BPO)", href: "/services/customer-support-bpo" },
    { name: "Tier-1 & Tier-2 Tech Support", href: "/services/technical-support" },
    { name: "Managed Support Pods", href: "/services/virtual-operations" },
    { name: "Custom CRM & ERP", href: "/services/crm-development" },
    { name: "Cloud Ops & DevOps", href: "/cloud-infrastructure" },
    { name: "Cybersecurity & VAPT", href: "/cybersecurity" },
    { name: "Technical SEO", href: "/services/seo" },
  ];

  const studioLinks = [
    { name: "About Us", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Pricing & Plans", href: "/pricing" },
    { name: "Client Reviews", href: "/testimonials" },
    { name: "Blog & Insights", href: "/blog" },
    { name: "MSME Registry", href: "/registry" },
    { name: "Careers & Internships", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ];

  const moreLinks = [
    { name: "VNT Billzer", href: "/products/verve-ledger" },
    { name: "Verve CRM", href: "/products/verve-crm" },
    { name: "Verve ERP", href: "/products/verve-erp" },
    { name: "Verify Certificate", href: "/verify" },
    { name: "Software Co. in Noida", href: "/locations/software-development-company-noida" },
    { name: "App Dev in Noida", href: "/locations/mobile-app-development-company-noida" },
    { name: "Web Dev in Noida", href: "/locations/website-development-company-noida" },
    { name: "AI Agency Delhi NCR", href: "/locations/ai-automation-company-delhi-ncr" },
    { name: "Greater Noida", href: "/locations/software-development-company-greater-noida" },
    { name: "Gurgaon", href: "/locations/software-development-company-gurgaon" },
  ];

  const socialItems = [
    {
      label: "LinkedIn",
      icon: <Linkedin className="w-4 h-4" />,
      href: "https://www.linkedin.com/company/verve-nova/",
      hover: "hover:text-[#1b67b2] hover:border-[#1b67b2]/40 hover:bg-blue-50",
    },
    {
      label: "X",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.292 19.49h2.039L6.486 3.24H4.298l13.311 17.403z" />
        </svg>
      ),
      href: "https://x.com/vervenova",
      hover: "hover:text-slate-950 hover:border-slate-400 hover:bg-slate-100",
    },
    {
      label: "WhatsApp",
      icon: <MessageCircle className="w-4 h-4" />,
      href: "https://wa.me/917380663685",
      hover: "hover:text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50",
    },
    {
      label: "Facebook",
      icon: <Facebook className="w-4 h-4" />,
      href: "https://www.facebook.com/share/1CboBbz1bF/",
      hover: "hover:text-[#1b67b2] hover:border-[#1b67b2]/40 hover:bg-blue-50",
    },
    {
      label: "Instagram",
      icon: <Instagram className="w-4 h-4" />,
      hover: "hover:text-pink-600 hover:border-pink-300 hover:bg-pink-50",
      handles: [
        { label: "Global", href: "https://www.instagram.com/vntech_global" },
        { label: "India", href: "https://www.instagram.com/vntech_india" },
        { label: "Lucknow", href: "https://www.instagram.com/vntech_lucknow" },
      ],
    },
  ];

  return (
    <footer className="relative pt-20 pb-0 border-t border-slate-200 overflow-hidden bg-gradient-to-b from-[#f8fafc] via-white to-[#edf4fc] text-slate-900">
      {/* Light Architectural Dot & Soft Halo Background (Non-Map Studio Aesthetic) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none"
        style={{
          backgroundImage: "radial-gradient(rgba(27, 103, 178, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#1b67b2]/[0.06] blur-[110px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-12 left-[-8%] w-[420px] h-[420px] rounded-full bg-sky-400/[0.08] blur-[100px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Top Statement & CTA Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-16 border-b border-slate-200/80">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#1b67b2] text-[10px] font-extrabold uppercase tracking-[0.22em] mb-4">
              <span>Noida • Delhi NCR • Global</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950 uppercase leading-[0.98]">
              A Tech &amp; CX Studio <br className="hidden sm:block" />
              For Startups <span className="text-[#1b67b2]">&amp; Brands.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-slate-950 hover:bg-[#1b67b2] text-white text-xs font-black uppercase tracking-[0.18em] rounded-xl shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/"
              aria-label="Verve Nova Home"
              className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:border-[#1b67b2]/50 hover:scale-105 transition-all"
            >
              <img
                src="/vnt-logo.png"
                alt="Verve Nova Logo"
                className="w-9 h-9 object-contain"
              />
            </Link>
          </div>
        </div>

        {/* 4-Column Architectural Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-14">
          {/* Column 1: Direct Contact, Socials & MSME Trust */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.25em] mb-2">
                  Direct Contact
                </p>
                <a
                  href="tel:+917380663685"
                  className="block text-xl sm:text-2xl font-black text-slate-950 hover:text-[#1b67b2] transition-colors tracking-tight"
                >
                  +91 7380663685
                </a>
                <a
                  href="mailto:contact@vervenovatech.com"
                  className="inline-block mt-1.5 text-sm font-bold text-slate-600 hover:text-[#1b67b2] transition-colors break-all"
                >
                  contact@vervenovatech.com
                </a>
              </div>

              <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-xs">
                Sector 62, Electronic City, Noida, Uttar Pradesh 201301 — Full-Stack Engineering, AI, BPO &amp; Tech Support.
              </p>

              {/* Social Icons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {socialItems.map((item) =>
                  item.handles ? (
                    <div key={item.label} className="relative group/insta">
                      <button
                        aria-label={item.label}
                        className={`w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 shadow-2xs transition-all cursor-pointer ${item.hover}`}
                      >
                        {item.icon}
                      </button>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 pb-2 opacity-0 pointer-events-none group-hover/insta:opacity-100 group-hover/insta:pointer-events-auto transition-all duration-200 z-50">
                        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xl">
                          {item.handles.map((h) => (
                            <Link
                              key={h.label}
                              href={h.href}
                              target="_blank"
                              className="block px-4 py-2 text-[10px] font-bold text-slate-700 hover:text-pink-600 hover:bg-pink-50/70 uppercase tracking-wider transition-colors whitespace-nowrap"
                            >
                              {h.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href || "#"}
                      target="_blank"
                      aria-label={item.label}
                      className={`w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 shadow-2xs transition-all ${item.hover}`}
                    >
                      {item.icon}
                    </Link>
                  )
                )}
              </div>
            </div>

            {/* Compact MSME / Udyam Trust Pill */}
            <Link
              href="/registry#msme-udyam"
              className="inline-flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#1b67b2]/50 hover:shadow-md transition-all max-w-xs group"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center shrink-0">
                <img
                  src="/msme-udyam-registration.jpeg"
                  alt="MSME Udyam Registered"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-slate-900 uppercase tracking-wider group-hover:text-[#1b67b2] transition-colors">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>MSME Registered</span>
                </div>
                <p className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
                  UDYAM-UP-10-0047070
                </p>
              </div>
            </Link>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3">
            <h5 className="text-xs font-extrabold text-slate-400 uppercase tracking-[0.2em] mb-5">
              Services
            </h5>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-slate-700 hover:text-[#1b67b2] transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Studio */}
          <div className="lg:col-span-2">
            <h5 className="text-xs font-extrabold text-slate-400 uppercase tracking-[0.2em] mb-5">
              Studio
            </h5>
            <ul className="space-y-2.5">
              {studioLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-slate-700 hover:text-[#1b67b2] transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: More (Products & Locations) */}
          <div className="lg:col-span-3">
            <h5 className="text-xs font-extrabold text-slate-400 uppercase tracking-[0.2em] mb-5">
              Products &amp; Locations
            </h5>
            <ul className="space-y-2.5">
              {moreLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-slate-700 hover:text-[#1b67b2] transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal & Location Strip */}
        <div className="py-5 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-900 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-slate-900 transition-colors">
              Cookie Policy
            </Link>
            <Link href="/nda" className="hover:text-slate-900 transition-colors">
              NDA Compliance
            </Link>
            <span className="text-slate-400">Sector 62, Noida • India</span>
          </div>

          <p className="text-slate-500 text-center sm:text-right">
            © {currentYear} Verve Nova Technologies. All rights reserved.
          </p>
        </div>
      </div>

      {/* Monumental Architectural Wordmark (Light Theme Bottom Anchor) */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full max-w-[1440px] mx-auto px-3 sm:px-6 pt-4 overflow-hidden select-none pointer-events-none"
      >
        <div className="flex items-end justify-between gap-1 sm:gap-3">
          <span
            className="block font-black uppercase tracking-[-0.045em] leading-[0.8] bg-gradient-to-b from-slate-950 via-slate-800 to-slate-300/30 bg-clip-text text-transparent whitespace-nowrap"
            style={{ fontSize: "clamp(3.2rem, 13.8vw, 12.8rem)" }}
          >
            VERVE NOVA
          </span>
          <span
            className="block font-black uppercase tracking-[0.06em] leading-none bg-gradient-to-b from-[#1b67b2] via-[#1b67b2]/80 to-blue-200/20 bg-clip-text text-transparent pb-1 sm:pb-2 shrink-0"
            style={{
              writingMode: "vertical-rl",
              fontSize: "clamp(1.1rem, 3.6vw, 3.2rem)",
            }}
          >
            TECH
          </span>
        </div>
      </div>
    </footer>
  );
}

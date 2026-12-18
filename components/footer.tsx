"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Facebook,
  Instagram,
  Linkedin,
  Moon,
  Phone,
  ShieldCheck,
  Twitter,
} from "lucide-react";
import { useAmbient } from "./ambient-context";

const INSTAGRAM_HANDLES = [
  { label: "Global", handle: "@vntech_global", href: "https://www.instagram.com/vntech_global" },
  { label: "India", handle: "@vntech_india", href: "https://www.instagram.com/vntech_india" },
  { label: "Lucknow", handle: "@vntech_lucknow", href: "https://www.instagram.com/vntech_lucknow" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { focusMode, toggleFocusMode } = useAmbient();
  const [copied, setCopied] = useState(false);
  const [instaOpen, setInstaOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("contact@vervenovatech.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      data-surface="dark"
      className="bg-[#070709] text-white px-4 sm:px-6 pb-6 pt-2"
    >
      <footer
        id="site-footer"
        className="relative max-w-[1392px] mx-auto bg-[#161619] rounded-[40px] sm:rounded-[48px] overflow-hidden min-h-[700px] flex flex-col justify-between"
      >
        {/* Top-Right Concave Notched Cutout + 64px White Circle "↑" Nested Inside */}
        <div
          className="hidden sm:block absolute top-0 right-0 z-20 w-[104px] h-[96px]"
          aria-label="Back to top container"
        >
          <svg
            viewBox="0 0 104 96"
            fill="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M0,0 H104 V96 C104,84 94,78 78,78 H48 C28,78 18,66 18,46 V20 C18,8 10,0 0,0 Z"
              fill="#070709"
            />
          </svg>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="absolute top-2 right-2 w-16 h-16 rounded-full bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer group"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Main Footer Content */}
        <div className="px-6 sm:px-12 lg:px-14 pt-14 sm:pt-16 pb-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.85fr_0.95fr_1.15fr] gap-10 lg:gap-7 pb-14 sm:pb-20">
            {/* Column 1: "Got an idea? Give it a home." + Subtitle + Dual CTA Pills + Noida MSME Trust */}
            <div className="flex flex-col items-start justify-between gap-6">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-normal text-white leading-[1.06] tracking-[-0.03em]">
                  Got an idea?
                  <br />
                  <span className="text-[#0070F3]">Give it a home.</span>
                </h2>

                <p className="text-[13px] sm:text-sm text-zinc-400 leading-relaxed max-w-[330px] mt-4 mb-6">
                  Web apps, iOS &amp; Android builds, Agentic AI &amp; CX pods
                  engineered in Noida NCR—built to ship fast with 100% IP
                  ownership.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/projects"
                    className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white text-sm font-medium transition-colors"
                  >
                    <span className="nc-roll">
                      <span className="nc-roll-inner">
                        <span>Explore work</span>
                        <span>See 07 builds</span>
                      </span>
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#0A0A0C] group-hover:bg-white text-white group-hover:text-[#0070F3] flex items-center justify-center transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>

                  <Link
                    href="/services"
                    className="px-5 py-2.5 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/[0.06] text-white text-sm font-medium transition-colors"
                  >
                    Our services
                  </Link>
                </div>
              </div>

              {/* Direct Call + MSME Badge */}
              <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-[11px] text-zinc-400">
                <a
                  href="tel:+917380663685"
                  className="text-zinc-200 hover:text-[#0070F3] transition-colors font-semibold"
                >
                  +91 7380663685
                </a>
                <span className="text-zinc-600">·</span>
                <Link
                  href="/registry"
                  className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>MSME UDYAM-UP-10-0047070</span>
                </Link>
              </div>

              {/* TechBehemoths Verified Agency Badge (exact verbatim HTML required by TechBehemoths bot) */}
              <div
                className="pt-1 [&_a]:inline-flex [&_a]:items-center [&_a]:rounded-lg [&_a]:bg-white/95 [&_a]:px-2.5 [&_a]:py-1.5 [&_a]:opacity-90 [&_a]:transition-opacity [&_a:hover]:opacity-100 [&_img]:h-5 [&_img]:w-auto"
                dangerouslySetInnerHTML={{
                  __html: `<a href="https://techbehemoths.com/company/verve-nova-technologies-vnt" target="_blank" rel="noopener" data-techbehemoths-verification><img src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg" alt="TechBehemoths Verification" /></a>`,
                }}
              />
            </div>

            {/* Column 2: Services */}
            <div>
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500 mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-[13px] text-zinc-300">
                {[
                  { name: "Web Applications", href: "/services/web-applications" },
                  {
                    name: "Mobile Apps & APKs",
                    href: "/services/mobile-applications",
                  },
                  { name: "AI Chatbots & Agents", href: "/ai-automation" },
                  {
                    name: "Workflow Automation",
                    href: "/services/workflow-automation",
                  },
                  {
                    name: "Customer Support (BPO)",
                    href: "https://cx.vervenovatech.com",
                    external: true,
                  },
                  {
                    name: "Cloud & Cybersecurity",
                    href: "/cloud-infrastructure",
                  },
                ].map((item: { name: string; href: string; external?: boolean }) => (
                  <li key={item.name}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-white transition-colors"
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="hover:text-white transition-colors"
                      >
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Studio */}
            <div>
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500 mb-4">
                Studio
              </h3>
              <ul className="space-y-2.5 text-[13px] text-zinc-300">
                {[
                  { name: "About Us", href: "/about" },
                  { name: "Projects", href: "/projects" },
                  { name: "Case Studies", href: "/case-studies" },
                  { name: "Client Reviews", href: "/reviews" },
                  { name: "Blogs & Insights", href: "/blog" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="https://careers.vervenovatech.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Careers &amp; Internships
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Products & NCR Hubs */}
            <div>
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500 mb-4">
                Products &amp; Divisions
              </h3>
              <ul className="space-y-2.5 text-[13px] text-zinc-300">
                <li>
                  <a
                    href="https://cx.vervenovatech.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <span>Verve Nova CX</span>
                    <span className="px-1.5 py-0.5 rounded bg-[#7C3AED] text-white font-mono text-[9px] font-bold uppercase tracking-wider leading-none">
                      LIVE
                    </span>
                  </a>
                </li>
                <li>
                  <Link
                    href="/products/verve-ledger"
                    className="hover:text-white transition-colors"
                  >
                    VNT Billzer
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/verve-crm"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <span>Verve CRM</span>
                    <span className="px-1.5 py-0.5 rounded bg-[#0070F3] text-white font-mono text-[9px] font-bold uppercase tracking-wider leading-none">
                      LIVE
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/verve-erp"
                    className="hover:text-white transition-colors"
                  >
                    Verve ERP
                  </Link>
                </li>
                <li>
                  <Link
                    href="/verify"
                    className="hover:text-white transition-colors"
                  >
                    Verify Certificate
                  </Link>
                </li>
                <li>
                  <a
                    href="https://www.outsourceaccelerator.com/company/verve-nova-cx-verve-nova-technologies/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>Outsource Accelerator</span>
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/locations/software-development-company-noida"
                    className="hover:text-white transition-colors"
                  >
                    Software Co. in Noida
                  </Link>
                </li>
                <li>
                  <Link
                    href="/locations/ai-automation-company-delhi-ncr"
                    className="hover:text-white transition-colors"
                  >
                    AI Agency Delhi NCR
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 5: Get in Touch (Email + Inline COPY + Custom Start-a-Project Card + Socials) */}
            <div className="flex flex-col gap-4 sm:pr-14 lg:pr-12">
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500">
                Get in touch
              </h3>

              {/* Inline Email + COPY Chip */}
              <div className="flex items-center gap-2">
                <a
                  href="mailto:contact@vervenovatech.com"
                  className="text-[13px] text-zinc-200 hover:text-white transition-colors whitespace-nowrap"
                >
                  contact@vervenovatech.com
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-200 transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-2.5 h-2.5 text-emerald-400" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-2.5 h-2.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

              {/* Bordered "Need something custom? Start a project" Card with Bright Blue Circle Arrow */}
              <Link
                href="/contact"
                className="group flex items-center justify-between px-4 py-3.5 rounded-2xl border border-white/15 bg-white/[0.03] hover:border-[#0070F3] hover:bg-white/[0.06] transition-all"
              >
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
                    Need something custom?
                  </div>
                  <div className="font-display text-sm font-medium text-white mt-0.5">
                    Start a project
                  </div>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#0070F3] group-hover:bg-[#7C3AED] text-white flex items-center justify-center transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>

              {/* Dedicated Department Email Desks */}
              <div className="space-y-1.5 border-t border-white/10 pt-3">
                {[
                  { dept: "Sales", mail: "sales@vervenovatech.com" },
                  { dept: "CX & BPO", mail: "cx@vervenovatech.com" },
                  { dept: "Support", mail: "support@vervenovatech.com" },
                  { dept: "Careers", mail: "careers@vervenovatech.com" },
                  { dept: "Founder", mail: "founder@vervenovatech.com" },
                ].map((desk) => (
                  <div
                    key={desk.mail}
                    className="flex items-center justify-between gap-2 text-[11.5px]"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500 shrink-0">
                      {desk.dept}
                    </span>
                    <a
                      href={`mailto:${desk.mail}`}
                      className="text-zinc-300 hover:text-white transition-colors truncate"
                    >
                      {desk.mail}
                    </a>
                  </div>
                ))}
              </div>

              {/* Social Circle Buttons */}
              <div className="flex items-center gap-2 pt-0.5">
                <a
                  href="https://www.linkedin.com/company/verve-nova/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-white/[0.07] border border-white/10 hover:bg-[#0070F3] hover:border-[#0070F3] text-white flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com/vervenova"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="w-9 h-9 rounded-full bg-white/[0.07] border border-white/10 hover:bg-[#0070F3] hover:border-[#0070F3] text-white flex items-center justify-center transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <div
                  className="relative"
                  onMouseEnter={() => setInstaOpen(true)}
                  onMouseLeave={() => setInstaOpen(false)}
                >
                  <button
                    type="button"
                    aria-label="Instagram accounts"
                    aria-expanded={instaOpen}
                    onClick={() => setInstaOpen((prev) => !prev)}
                    className={`w-9 h-9 rounded-full border text-white flex items-center justify-center transition-colors cursor-pointer ${
                      instaOpen
                        ? "bg-[#7C3AED] border-[#7C3AED]"
                        : "bg-white/[0.07] border-white/10 hover:bg-[#7C3AED] hover:border-[#7C3AED]"
                    }`}
                  >
                    <Instagram className="w-4 h-4" />
                  </button>

                  {instaOpen && (
                    <div className="absolute bottom-full left-0 sm:left-1/2 sm:-translate-x-1/2 pb-2.5 z-50 w-52">
                      <div className="rounded-2xl border border-white/15 bg-[#121216]/95 p-1.5 shadow-2xl backdrop-blur-xl">
                        <p className="px-2.5 pt-1 pb-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                          Instagram Accounts
                        </p>
                        <div className="flex flex-col gap-0.5">
                          {INSTAGRAM_HANDLES.map((item) => (
                            <a
                              key={item.href}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
                            >
                              <span className="flex flex-col">
                                <span className="font-medium text-white">
                                  {item.label}
                                </span>
                                <span className="font-mono text-[10px] text-zinc-400">
                                  {item.handle}
                                </span>
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <a
                  href="tel:+917380663685"
                  aria-label="Call Verve Nova"
                  className="w-9 h-9 rounded-full bg-white/[0.07] border border-white/10 hover:bg-[#0070F3] hover:border-[#0070F3] text-white flex items-center justify-center transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/share/1CboBbz1bF/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/[0.07] border border-white/10 hover:bg-[#0070F3] hover:border-[#0070F3] text-white flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Utility Row (Exact NiceCrate Alignment: Left Copyright | Right: Purple Moon FOCUS ON + Legal Links) */}
          <div className="py-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            <span>
              © {currentYear} VERVE NOVA TECHNOLOGIES · NOIDA, INDIA · ALL
              RIGHTS RESERVED.
            </span>

            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <button
                type="button"
                onClick={toggleFocusMode}
                aria-pressed={focusMode}
                className="inline-flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    focusMode
                      ? "bg-[#0070F3] text-white shadow-[0_0_16px_rgba(0,112,243,0.6)]"
                      : "bg-[#7C3AED] text-white"
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                </span>
                <span>{focusMode ? "FOCUS ACTIVE" : "FOCUS ON"}</span>
              </button>

              <Link
                href="/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link
                href="/cookies"
                className="hover:text-white transition-colors"
              >
                Cookies
              </Link>
              <Link href="/nda" className="hover:text-white transition-colors">
                NDA
              </Link>
            </div>
          </div>
        </div>

        {/* Slightly Tilted Pure-White Edge-to-Edge Wordmark Cropped Cleanly at Bottom */}
        <div
          className="w-full overflow-hidden select-none pointer-events-none pt-3 -mb-5 sm:-mb-9 flex justify-center"
          aria-hidden="true"
        >
          <span className="font-display font-extrabold uppercase text-[14.8vw] leading-[0.76] tracking-[-0.045em] text-white block whitespace-nowrap -rotate-[1.5deg] origin-center">
            VERVE NOVA
          </span>
        </div>
      </footer>
    </div>
  );
}

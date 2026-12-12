"use client";

import React from "react";
import { Award, Briefcase, Users, RefreshCw, ShieldCheck, Check } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function TrustMatrix() {
  const metrics = [
    {
      value: "4.9/5.0",
      label: "Client Rating",
      sub: "Verified Case Reviews",
      icon: Award,
      link: "/testimonials",
    },
    {
      value: "100%",
      label: "Job Success",
      sub: "Upwork & Direct Delivery",
      icon: Briefcase,
      link: "/testimonials",
    },
    {
      value: "50+",
      label: "Projects Done",
      sub: "Production Systems",
      icon: Users,
      link: "/projects",
    },
    {
      value: "100% IP",
      label: "Code Ownership",
      sub: "Full Client IP Transfer",
      icon: RefreshCw,
      link: "/nda",
    },
    {
      value: "MSME URN",
      label: "Govt. Registered",
      sub: "UDYAM-UP-10-0047070",
      icon: ShieldCheck,
      link: "/registry",
    },
  ];

  const competencies = [
    "Software & Applications (Web, Mobile, Enterprise)",
    "AI & Automation (Chatbots & Workflow Agents)",
    "Enterprise Systems (Custom CRM & ERP Engines)",
    "Backend & APIs (REST, Auth, Secure Payments)",
    "Cloud & DevOps (AWS / GCP & CI/CD Pipelines)",
    "Cybersecurity (VAPT Audits & Zero-Trust SecOps)",
    "UI/UX & Branding (Design Systems & Interfaces)",
    "Performance Marketing & Search Optimization",
    "MSME Govt. of India Registered Enterprise",
    "100% NDA & Intellectual Property Confidentiality",
  ];

  return (
    <section className="w-full halftone-canvas py-16 sm:py-20 border-b border-zinc-300/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-[10px] font-bold text-[#0070F3] uppercase tracking-[0.25em] block mb-2">
              Why Clients Trust Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0A0A0C] tracking-tight">
              Proven Results &amp; Verified Delivery
            </h2>
          </div>
          <p className="text-sm text-zinc-600 max-w-md">
            Backed by milestone transparency, 100% IP ownership, and MSME registration.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  href={item.link}
                  className="h-full flex flex-col justify-between bg-white hover:border-[#0070F3] p-5 rounded-2xl border border-zinc-300/90 transition-all duration-300 hover:shadow-[4px_4px_0px_#0A0A0C] group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#0070F3]/10 text-[#0070F3] flex items-center justify-center group-hover:bg-[#0070F3] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] font-bold text-zinc-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-black text-[#0A0A0C]">
                      {item.value}
                    </p>
                    <p className="text-xs font-bold text-zinc-800 mt-0.5">
                      {item.label}
                    </p>
                    <p className="font-mono text-[10px] text-zinc-500 mt-1">
                      {item.sub}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="rounded-3xl bg-white border border-zinc-300/90 p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {competencies.map((comp) => (
              <div
                key={comp}
                className="flex items-start gap-2.5 bg-[#F4F4F2] rounded-xl px-3.5 py-2.5 text-xs font-semibold text-zinc-700 border border-zinc-200/80"
              >
                <Check className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
                <span className="leading-snug">{comp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

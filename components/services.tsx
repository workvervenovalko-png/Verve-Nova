"use client";

import React from "react";
import Link from "next/link";
import {
  Code2,
  Cpu,
  Building2,
  Database,
  Layout,
  BarChart3,
  Cloud,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

export function Services() {
  const serviceCategories = [
    {
      title: "Software & Application",
      icon: Code2,
      items: [
        { name: "Web Applications", slug: "web-applications" },
        { name: "Mobile Applications", slug: "mobile-applications" },
        { name: "Enterprise Software", slug: "enterprise-software" },
        { name: "Custom Platforms", slug: "custom-platforms" },
      ],
    },
    {
      title: "AI & Automation",
      icon: Cpu,
      items: [
        { name: "AI Chatbots", slug: "ai-chatbots" },
        { name: "Workflow Automation", slug: "workflow-automation" },
        { name: "Intelligent Systems", slug: "intelligent-systems" },
      ],
    },
    {
      title: "Enterprise Systems",
      icon: Building2,
      items: [
        { name: "CRM Development", slug: "crm-development" },
        { name: "ERP Solutions", slug: "erp-solutions" },
        { name: "Business Automation", slug: "business-automation" },
      ],
    },
    {
      title: "Backend & APIs",
      icon: Database,
      items: [
        { name: "REST APIs", slug: "rest-apis" },
        { name: "Secure Authentication", slug: "secure-authentication" },
        { name: "Payment Integrations", slug: "payment-integrations" },
      ],
    },
    {
      title: "UI/UX & Branding",
      icon: Layout,
      items: [
        { name: "UI/UX Design", slug: "ui-ux-design" },
        { name: "Brand Identity", slug: "brand-identity" },
        { name: "Creative Assets", slug: "creative-assets" },
      ],
    },
    {
      title: "Marketing & Growth",
      icon: BarChart3,
      items: [
        { name: "SEO", slug: "seo" },
        { name: "Performance Marketing", slug: "performance-marketing" },
        { name: "Lead Generation", slug: "lead-generation" },
      ],
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      items: [
        { name: "AWS / GCP Deployment", slug: "cloud-deployment" },
        { name: "CI/CD Pipelines", slug: "cicd-pipelines" },
        { name: "Infrastructure Scaling", slug: "infrastructure-scaling" },
      ],
    },
    {
      title: "Cybersecurity",
      icon: ShieldCheck,
      items: [
        { name: "Security Audits", slug: "security-audits" },
        { name: "Risk Analysis", slug: "risk-analysis" },
        { name: "IT Consulting", slug: "it-consulting" },
      ],
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-24 halftone-canvas border-b border-zinc-300/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#0070F3]/10 border border-[#0070F3]/25 text-[#0070F3] font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
              Digital Services
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0A0A0C] tracking-tight">
              Solutions for <span className="text-[#0070F3]">Your Business</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0C] hover:text-[#0070F3]"
          >
            <span className="nc-roll">
              <span className="nc-roll-inner">
                <span>All 25+ Services</span>
                <span className="text-[#0070F3]">Explore Catalog</span>
              </span>
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {serviceCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="bg-white border border-zinc-300/90 hover:border-[#0070F3] hover:shadow-[4px_4px_0px_#0A0A0C] rounded-3xl p-6 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#0070F3]/10 text-[#0070F3] flex items-center justify-center group-hover:bg-[#0070F3] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] font-bold text-zinc-400">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-extrabold text-[#0A0A0C] mb-4">
                    {category.title}
                  </h3>

                  <ul className="space-y-2">
                    {category.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/services/${item.slug}`}
                          className="flex items-center justify-between text-xs font-semibold text-zinc-600 hover:text-[#0070F3] py-1 transition-colors group/item"
                        >
                          <span>{item.name}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-zinc-300 group-hover/item:text-[#0070F3] group-hover/item:translate-x-0.5 transition-all" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

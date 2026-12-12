"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Code2, Cpu, Building2, Cloud, Sparkles, Shield } from "lucide-react";
import { motion } from "framer-motion";

export function Capabilities() {
  const capabilities = [
    {
      id: "01",
      title: "Software Engineering",
      description: "Reliable, high-performance software systems for global enterprise needs.",
      href: "/software-engineering",
      tag: "Core Layer",
      icon: Code2,
    },
    {
      id: "02",
      title: "AI Systems",
      description: "Smart automation and assistants that save your company hours of manual work.",
      href: "/ai-automation",
      tag: "Intelligence",
      icon: Cpu,
    },
    {
      id: "03",
      title: "Enterprise Solutions",
      description: "Integrated platforms that keep your entire team in sync and productive.",
      href: "/enterprise-solutions",
      tag: "Efficiency",
      icon: Building2,
    },
    {
      id: "04",
      title: "Cloud Infrastructure",
      description: "Always-on systems that ensure your business never goes offline.",
      href: "/cloud-infrastructure",
      tag: "Stability",
      icon: Cloud,
    },
    {
      id: "05",
      title: "Digital Experience",
      description: "Modern websites and apps built to grow your revenue and user base.",
      href: "/digital-experience",
      tag: "Experience",
      icon: Sparkles,
    },
    {
      id: "06",
      title: "Cybersecurity",
      description: "Total protection for your business data and legal peace of mind.",
      href: "/cybersecurity",
      tag: "Immunity",
      icon: Shield,
    },
  ];

  return (
    <section id="capabilities" className="py-20 sm:py-24 bg-white border-b border-zinc-300/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#0070F3]/10 border border-[#0070F3]/25 text-[#0070F3] font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
              Execution Pillars
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0A0A0C] tracking-tight">
              Specialized <span className="text-[#0070F3]">Capabilities</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-zinc-600 leading-relaxed">
            The technological architecture we deploy to solve complex enterprise problems at scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  href={cap.href}
                  className="bg-[#F4F4F2] hover:bg-white border border-zinc-300/90 hover:border-[#0070F3] hover:shadow-[5px_5px_0px_#0A0A0C] rounded-3xl p-7 flex flex-col justify-between h-full transition-all duration-300 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-2xl bg-white border border-zinc-300 text-[#0070F3] flex items-center justify-center group-hover:bg-[#0070F3] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white border border-zinc-300 text-zinc-700">
                        {cap.id} · {cap.tag}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-extrabold text-[#0A0A0C] mb-2 group-hover:text-[#0070F3] transition-colors">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                      {cap.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-200/80 font-mono text-xs font-bold text-[#0A0A0C] group-hover:text-[#0070F3]">
                    <span>Explore Pillar</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl bg-[#EDEDED] border border-zinc-300/90 px-6 py-5">
          <p className="text-sm font-semibold text-[#0A0A0C]">
            Want to audit your idea before writing code?
          </p>
          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0A0C] hover:bg-[#7C3AED] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <span>Run Project Assessment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

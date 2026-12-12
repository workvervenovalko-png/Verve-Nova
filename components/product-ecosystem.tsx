"use client";

import React from "react";
import { LayoutDashboard, Users, Cpu, ArrowUpRight, Globe } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function ProductEcosystem() {
  const products = [
    {
      name: "VNT Billzer",
      slug: "verve-ledger",
      type: "Billing & Inventory",
      desc: "Institutional-grade SaaS platform for retail leaders. High-performance POS with neural analytics.",
      link: "https://verve-ledger.vercel.app/",
      icon: LayoutDashboard,
      status: "Live Now",
      isExternal: true,
    },
    {
      name: "Verve CRM",
      slug: "verve-crm",
      type: "Client Relations",
      desc: "Intelligent client relationship management built to transform leads into lifelong customers and automate sales pipelines.",
      link: "https://www.vervenovatechcrm.online/login",
      icon: Users,
      status: "Live Now",
      isExternal: true,
    },
    {
      name: "Verve ERP",
      slug: "verve-erp",
      type: "Resource Planning",
      desc: "Comprehensive orchestration platform for large-scale operations—integrating logistics, HR, finance, and production.",
      link: "/contact?service=erp",
      icon: Cpu,
      status: "Enterprise Early Access",
      isExternal: false,
    },
  ];

  return (
    <section
      id="products"
      className="py-20 sm:py-24 halftone-canvas border-b border-zinc-300/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7C3AED] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-4 shadow-[3px_3px_0px_#0A0A0C]">
              <Globe className="w-3.5 h-3.5" />
              <span>The Verve Nova Ecosystem</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0A0A0C] tracking-tight">
              Our SaaS <span className="text-[#0070F3]">Products</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-600 max-w-md">
            Standardized software suites built in-house to digitize retail, sales, and enterprise operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product, idx) => {
            const Icon = product.icon;
            const isLive = product.status === "Live Now";
            const Wrapper = product.isExternal ? "a" : Link;
            const wrapperProps = product.isExternal
              ? { href: product.link, target: "_blank", rel: "noopener noreferrer" }
              : { href: product.link };

            return (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <Wrapper
                  {...(wrapperProps as any)}
                  className="bg-white border border-zinc-300/90 rounded-3xl p-7 sm:p-8 hover:border-[#0070F3] hover:shadow-[6px_6px_0px_#0A0A0C] transition-all duration-300 flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#0070F3]/10 text-[#0070F3] flex items-center justify-center group-hover:bg-[#0070F3] group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span
                        className={`font-mono text-[10px] font-bold uppercase px-3 py-1 rounded-full border ${
                          isLive
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-violet-50 text-[#7C3AED] border-violet-200"
                        }`}
                      >
                        {product.status}
                      </span>
                    </div>

                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                      0{idx + 1} · {product.type}
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-[#0A0A0C] mb-3 group-hover:text-[#0070F3] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed mb-8">
                      {product.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-200/80 font-mono text-xs font-bold text-[#0A0A0C] group-hover:text-[#0070F3]">
                    <span>{isLive ? "Launch Platform" : "Request Early Access"}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Wrapper>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Building2,
  Clock,
} from "lucide-react";
import Link from "next/link";
import { projectsData } from "@/lib/projects-data";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Mobile Apps",
    "SaaS Products",
    "Enterprise & Portals",
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen halftone-canvas text-[#0A0A0C] selection:bg-[#0070F3] selection:text-white font-sans">
      <Navbar />

      {/* Editorial Halftone Hero */}
      <section className="pt-36 sm:pt-44 pb-12 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1392px] mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0070F3] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-7">
            PORTFOLIO · VERIFIED PRODUCTION BUILDS
          </span>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-normal text-[#0A0A0C] leading-[0.96] tracking-[-0.04em] max-w-5xl mb-7">
            Every build has a{" "}
            <span className="inline-flex items-center justify-center px-6 sm:px-8 py-1 rounded-full bg-[#7C3AED] text-white font-medium align-middle">
              story
            </span>{" "}
            behind it.
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed mb-10">
            Explore D2C e-commerce studios, Google Play mobile apps, AI SaaS
            platforms, and enterprise POS/CRM systems shipped by Verve Nova
            Technologies.
          </p>

          {/* Interactive Category Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#0A0A0C] text-white shadow-sm"
                    : "bg-white text-zinc-700 border border-black/[0.08] hover:border-black/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Bleed Studio Projects Grid */}
      <section className="py-12 pb-24 px-4 sm:px-6 lg:px-10 max-w-[1392px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => {
            const isExternalLive = project.liveUrl.startsWith("http");

            return (
              <div
                key={project.slug}
                className="group rounded-[32px] overflow-hidden bg-white border border-black/[0.08] hover:shadow-[0_28px_70px_-20px_rgba(10,10,12,0.16)] hover:border-[#0070F3]/40 transition-all duration-300 flex flex-col"
              >
                {/* Crisp Full-Bleed Preview Frame */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="aspect-[16/10] relative overflow-hidden bg-[#0F1115] block"
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${project.bgGradient} relative p-6 flex flex-col justify-between text-white`}
                    >
                      <div
                        className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-45 pointer-events-none"
                        style={{ background: project.glowColor }}
                      />
                      <span className="relative z-10 self-start px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 font-mono text-[9px] uppercase tracking-[0.18em]">
                        {project.badge}
                      </span>
                      <div className="relative z-10 flex items-center gap-4 my-auto">
                        {project.logo && (
                          <div className="bg-white/10 backdrop-blur-xl p-3 rounded-2xl border border-white/20 shrink-0">
                            <img
                              src={project.logo}
                              alt={project.title}
                              className="h-12 w-12 object-contain rounded-xl"
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="font-display text-xl font-medium truncate">
                            {project.title}
                          </div>
                          <div className="text-xs text-white/75 truncate">
                            {project.subtitle}
                          </div>
                        </div>
                      </div>
                      <div className="relative z-10 font-mono text-[10px] text-white/75 flex justify-between">
                        <span>{project.year}</span>
                        <span>{project.timeline}</span>
                      </div>
                    </div>
                  )}
                </Link>

                {/* Card Body */}
                <div className="p-7 flex flex-col flex-grow">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0070F3] font-bold">
                      {project.category}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {project.timeline}
                    </span>
                  </div>

                  <Link href={`/projects/${project.slug}`}>
                    <h2 className="font-display text-2xl font-medium text-[#0A0A0C] group-hover:text-[#0070F3] transition-colors tracking-tight">
                      {project.title}
                    </h2>
                  </Link>
                  <p className="text-xs font-medium text-zinc-500 mt-1 mb-3 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#7C3AED]" />
                    <span>{project.client.split("(")[0].trim()}</span>
                  </p>

                  <p className="text-sm text-zinc-600 leading-relaxed mb-6 line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Feature Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                    {project.features.map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-700 border border-zinc-300 px-2.5 py-0.5 rounded-full"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#0070F3]" />
                        {feat}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5 pt-4 border-t border-black/[0.06]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="flex-1 h-11 px-5 rounded-full bg-[#0A0A0C] hover:bg-[#0070F3] text-white text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    {isExternalLive && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={project.ctaText}
                        className="h-11 px-4 rounded-full border border-zinc-300 hover:border-[#0A0A0C] text-xs font-medium text-[#0A0A0C] inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dark CTA Band -> Seamless into Footer */}
      <section
        data-surface="dark"
        className="bg-[#070709] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-10 rounded-t-[40px] sm:rounded-t-[56px]"
      >
        <div className="max-w-[1392px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#7C3AED] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
              NEXT LAUNCH
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.03em]">
              Ready to build your{" "}
              <span className="text-[#0070F3]">next vision?</span>
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-3 max-w-xl">
              From D2C boutiques in 3 weeks to custom SaaS platforms and Play
              Store apps—let&apos;s scope your build today.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white text-sm font-medium transition-colors self-start lg:self-auto shrink-0"
          >
            <span className="nc-roll">
              <span className="nc-roll-inner">
                <span>Start a project</span>
                <span>Get roadmap</span>
              </span>
            </span>
            <span className="w-8 h-8 rounded-full bg-[#0A0A0C] group-hover:bg-white text-white group-hover:text-[#0070F3] flex items-center justify-center transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

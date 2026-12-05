"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  ArrowUpRight,
  CheckCircle2,
  Headphones,
  Building2,
  LayoutDashboard,
  Users,
  ShoppingBag,
  Wrench,
  Sparkles,
  Clock,
  ShoppingCart,
} from "lucide-react";
import Link from "next/link";
import { projectsData } from "@/lib/projects-data";

const slugIcons: Record<string, React.ElementType> = {
  cocoon: ShoppingCart,
  chotu: ShoppingBag,
  servicehub: Wrench,
  "vnt-billzer": LayoutDashboard,
  "verve-crm": Users,
  "advance-transcription": Headphones,
  "siora-infra-design": Building2,
};

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Mobile Apps", "SaaS Products", "Enterprise & Portals"];

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-blue-500/20 font-sans">
      <Navbar />

      {/* Hero Header */}
      <section className="pt-36 pb-16 px-6 relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-slate-50/40 to-white border-b border-slate-200">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[550px] bg-blue-500/[0.05] blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#1b67b2] text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Portfolio of Excellence
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase leading-tight mb-6 text-slate-950">
            Our <span className="text-[#1b67b2]">Projects</span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-normal leading-relaxed mb-12">
            Explore custom mobile applications, e-commerce boutiques, enterprise SaaS suites, and digital platforms—click any project for its full case study, challenges, timeline, and founder review.
          </p>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#1b67b2] text-white border-[#1b67b2] shadow-md shadow-blue-500/20 scale-105"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const Icon = slugIcons[project.slug] || Building2;
            const isExternalLive = project.liveUrl.startsWith("http");

            return (
              <div
                key={project.slug}
                className="group rounded-3xl overflow-hidden transition-all duration-300 flex flex-col h-full border border-slate-200 bg-white shadow-sm hover:border-[#1b67b2] hover:shadow-xl relative"
              >
                {/* Visual Media Header (Clickable to Case Study) */}
                <Link
                  href={`/projects/${project.slug}`}
                  className={`aspect-[16/9] relative overflow-hidden bg-gradient-to-br ${project.bgGradient} flex items-center justify-center p-8 border-b border-slate-200`}
                >
                  <div
                    className="absolute inset-0 opacity-40 group-hover:opacity-75 transition-opacity duration-500 blur-2xl"
                    style={{
                      background: `radial-gradient(circle at center, ${project.glowColor} 0%, transparent 70%)`,
                    }}
                  />

                  {/* Top Badge Overlay */}
                  <div className="absolute top-4 right-4 z-20">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border shadow-xs ${project.badgeColor}`}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 shadow-sm">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Main Graphic Presentation */}
                  {project.logo ? (
                    <div className="w-full h-full relative flex flex-col items-center justify-center p-4 group-hover:scale-105 transition-transform duration-500">
                      <div
                        className={`relative flex items-center justify-center ${
                          project.logoBg ||
                          "bg-black/40 backdrop-blur-xl p-4 rounded-3xl border border-white/10 shadow-2xl"
                        }`}
                      >
                        <img
                          src={project.logo}
                          alt={project.title}
                          className="h-16 md:h-20 max-w-[200px] object-contain drop-shadow-2xl rounded-2xl"
                        />
                      </div>
                      <span className="text-xs font-bold text-white/70 uppercase tracking-widest font-mono mt-3">
                        {project.subtitle}
                      </span>
                    </div>
                  ) : project.image ? (
                    <div
                      className={`w-full h-full relative overflow-hidden rounded-xl border border-white/20 shadow-md ${
                        project.imageContain ? "bg-[#F7F1EA] flex items-center justify-center p-2" : ""
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                          project.imageContain ? "object-contain" : "object-cover object-top"
                        }`}
                      />
                      {!project.imageContain && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                      )}
                    </div>
                  ) : (
                    <div className="relative z-10 flex flex-col items-center text-center group-hover:scale-105 transition-transform duration-500">
                      <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-200/80 mb-2">
                        Handcrafted Boutique
                      </span>
                      <span className="text-3xl font-black tracking-[0.18em] text-white uppercase">
                        {project.title}
                      </span>
                      <span className="text-[11px] font-mono text-white/70 mt-2">
                        gococoon.store
                      </span>
                    </div>
                  )}
                </Link>

                {/* Card Body */}
                <div className="p-7 flex flex-col flex-grow">
                  <div className="mb-3">
                    <Link href={`/projects/${project.slug}`}>
                      <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight group-hover:text-[#1b67b2] transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="text-xs font-bold text-[#1b67b2] uppercase tracking-wider mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Client & Timeline Pill Row */}
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-500 mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-[#1b67b2]" />
                      {project.client.split("(")[0].trim()}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#1b67b2]" />
                      {project.timeline}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 font-normal leading-relaxed mb-6 line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Feature Chips */}
                  <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                    {project.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700 uppercase tracking-wider bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1b67b2]" />
                        {feat}
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons: Case Study + Direct Live Link */}
                  <div className="flex items-center gap-2.5">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex h-11 px-5 items-center bg-[#1b67b2] hover:bg-[#15538e] text-white text-[11px] font-extrabold uppercase tracking-widest transition-all rounded-xl flex-1 justify-center group/btn shadow-md shadow-blue-500/20 active:scale-95"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="ml-1.5 w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </Link>

                    {isExternalLive && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={project.ctaText}
                        className="inline-flex h-11 px-4 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider transition-colors shrink-0"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="ml-1 w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto rounded-3xl p-10 md:p-16 text-center border border-slate-200 bg-white relative overflow-hidden shadow-lg">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6 text-slate-950">
            Ready to Build Your <br /> <span className="text-[#1b67b2]">Next Vision?</span>
          </h2>
          <p className="text-slate-600 text-base md:text-lg mb-8 max-w-xl mx-auto font-normal">
            Let&apos;s architect a solution that defines your industry. From concept to global deployment.
          </p>
          <Link
            href="/#contact"
            className="inline-flex h-14 px-10 items-center bg-[#1b67b2] hover:bg-[#15538e] text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-500/25 transition-all rounded-xl active:scale-95"
          >
            <span>Start Your Project</span>
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

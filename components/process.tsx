"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface Chapter {
  id: string;
  tag: string;
  headline: string;
  desc: string;
  chips: string[];
  angle: number;
}

const chapters: Chapter[] = [
  {
    id: "01",
    tag: "CHAPTER 01 · THE IDEA",
    headline: "It starts with a what if.",
    desc: "Every great product begins as a rough founder vision. We run a crisp discovery sprint to align on business goals, target users, and revenue impact—before writing a single line of code.",
    chips: ["Product Discovery", "MVP Scoping", "NDA Protected"],
    angle: -60,
  },
  {
    id: "02",
    tag: "CHAPTER 02 · ARCHITECTURE",
    headline: "Blueprints built for scale.",
    desc: "We map out clean database schemas, cloud infrastructure (AWS/GCP), API contracts, and fixed milestone timelines with zero hidden costs.",
    chips: ["System Design", "Fixed Milestones", "Tech Stack Lock"],
    angle: -40,
  },
  {
    id: "03",
    tag: "CHAPTER 03 · INTERFACE",
    headline: "Crafted to feel effortless.",
    desc: "High-converting UI/UX systems, interactive prototypes, and responsive layouts engineered so users immediately trust your brand on desktop and mobile.",
    chips: ["UI/UX Systems", "Motion Craft", "Conversion UX"],
    angle: -20,
  },
  {
    id: "04",
    tag: "CHAPTER 04 · ENGINEERING",
    headline: "Fast code. Zero bloat.",
    desc: "Our Sector 62 Noida engineering squad builds full-stack Next.js platforms, Flutter mobile apps, and custom CRMs/ERPs in weekly shippable sprints.",
    chips: ["Next.js & React", "Flutter & iOS", "Clean TypeScript"],
    angle: 0,
  },
  {
    id: "05",
    tag: "CHAPTER 05 · AGENTIC AI",
    headline: "Intelligence wired inside.",
    desc: "We integrate autonomous AI agents, custom RAG knowledge bases, and WhatsApp/CRM automation so your business saves 60%+ manual operational hours.",
    chips: ["Agentic AI", "LLM Pipelines", "Workflow Automation"],
    angle: 20,
  },
  {
    id: "06",
    tag: "CHAPTER 06 · LAUNCH",
    headline: "Shipped with 100% IP.",
    desc: "Automated VAPT security checks, 95+ Core Web Vitals optimization, Play Store/App Store approval, and complete source code IP transfer.",
    chips: ["Security Audits", "Play Store Launch", "100% Client IP"],
    angle: 40,
  },
  {
    id: "07",
    tag: "CHAPTER 07 · GROWTH",
    headline: "Your story goes on.",
    desc: "24/7 cloud monitoring, SEO & auto-content engines, and rapid feature iterations so your product keeps compounding traffic and revenue.",
    chips: ["24/7 SecOps", "SEO Growth", "Continuous Scale"],
    angle: 60,
  },
];

export function Process() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const active = chapters[activeIdx];

  // Subtle scroll-linked dial progression when user scrolls across the section
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh * 0.65 && rect.bottom > vh * 0.35) {
        const progress = Math.min(
          0.999,
          Math.max(0, (vh * 0.65 - rect.top) / (rect.height * 0.85))
        );
        const idx = Math.floor(progress * chapters.length);
        setActiveIdx((prev) => (prev !== idx ? idx : prev));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dialRotation = activeIdx * 24 - 72;

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-20 sm:py-28 halftone-canvas border-b border-zinc-300/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Giant Interactive Radial Compass Dial (Chapters 01 - 07) */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] flex items-center justify-center select-none">
              {/* Outer Dashed Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-zinc-400/50 bg-white/60 backdrop-blur-xs shadow-[0_24px_60px_-20px_rgba(0,112,243,0.14)]" />

              {/* Rotating Protractor SVG Ticks */}
              <motion.svg
                viewBox="0 0 400 400"
                className="w-[88%] h-[88%]"
                animate={{ rotate: dialRotation }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#0A0A0C"
                  strokeOpacity="0.12"
                  strokeWidth="1.5"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="125"
                  fill="none"
                  stroke="#0070F3"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                {Array.from({ length: 48 }).map((_, i) => {
                  const deg = i * 7.5;
                  const isMajor = i % 4 === 0;
                  return (
                    <line
                      key={i}
                      x1="200"
                      y1={isMajor ? "20" : "26"}
                      x2="200"
                      y2="36"
                      stroke={isMajor ? "#0070F3" : "#71717A"}
                      strokeWidth={isMajor ? "2.2" : "1"}
                      strokeOpacity={isMajor ? "0.75" : "0.45"}
                      transform={`rotate(${deg} 200 200)`}
                    />
                  );
                })}
                {/* Rotating Needle */}
                <line
                  x1="200"
                  y1="200"
                  x2="200"
                  y2="46"
                  stroke="#7C3AED"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="200" cy="46" r="6" fill="#7C3AED" />
              </motion.svg>

              {/* 7 Interactive Tilted Chapter Badges Around the Dial */}
              {chapters.map((ch, idx) => {
                const deg = -135 + idx * 45;
                const rad = (deg * Math.PI) / 180;
                const radiusPct = 44;
                const leftPct = 50 + radiusPct * Math.cos(rad);
                const topPct = 50 + radiusPct * Math.sin(rad);
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: `translate(-50%, -50%) rotate(${idx % 2 === 0 ? -6 : 6}deg)`,
                    }}
                    className={`absolute z-20 px-3 py-1.5 rounded-xl font-mono text-xs font-extrabold border-2 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#0070F3] text-white border-[#0A0A0C] shadow-[3px_3px_0px_#0A0A0C] scale-115"
                        : "bg-white text-[#0A0A0C] border-zinc-300 hover:border-[#0070F3] hover:text-[#0070F3]"
                    }`}
                  >
                    {ch.id}
                  </button>
                );
              })}

              {/* Center Sculpted Core */}
              <div className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#0A0A0C] text-white flex flex-col items-center justify-center shadow-2xl border-4 border-white z-10">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#38BDF8]">
                  Chapter
                </span>
                <span className="font-display text-3xl sm:text-4xl font-black tracking-tight">
                  {active.id}
                </span>
                <span className="font-mono text-[9px] text-zinc-400">
                  of 07
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Masked Text Wipe Chapter Copy & 01-07 Stepper */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0070F3]/10 border border-[#0070F3]/25 text-[#0070F3] font-mono text-[11px] font-bold uppercase tracking-[0.18em] mb-5">
                  {active.tag}
                </div>

                <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0A0A0C] leading-[1.06] tracking-[-0.03em] mb-5">
                  {active.headline}
                </h2>

                <p className="text-base sm:text-lg text-zinc-600 leading-relaxed mb-7 max-w-xl">
                  {active.desc}
                </p>

                <div className="flex flex-wrap gap-2.5 mb-10">
                  {active.chips.map((chip) => (
                    <span
                      key={chip}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-zinc-300 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A0A0C]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Horizontal 01-07 Stepper */}
            <div className="w-full pt-6 border-t border-zinc-300/80 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 sm:gap-2">
                {chapters.map((ch, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`h-9 px-3 rounded-full font-mono text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#0A0A0C] text-white shadow-sm"
                          : "bg-white/80 text-zinc-500 border border-zinc-300 hover:border-[#0070F3] hover:text-[#0070F3]"
                      }`}
                    >
                      {ch.id}
                    </button>
                  );
                })}
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0070F3] hover:text-[#7C3AED] transition-colors"
              >
                <span className="nc-roll">
                  <span className="nc-roll-inner">
                    <span>Start Chapter 01</span>
                    <span>Book Discovery</span>
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

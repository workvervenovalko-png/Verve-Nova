"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

export function Hero() {
  const scrollToDial = () => {
    const el = document.getElementById("process");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 sm:pt-40 pb-28 sm:pb-36 overflow-hidden halftone-canvas border-b border-zinc-300/80">
      {/* Playful Peripheral Stickers & Mascots (NiceCrate Signature Framing) */}

      {/* Left Sticker 1: Smiling Verve Azure Browser Mascot */}
      <motion.div
        initial={{ opacity: 0, x: -30, rotate: -12 }}
        animate={{ opacity: 1, x: 0, rotate: -6 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:block absolute left-[6%] xl:left-[9%] top-[27%] pointer-events-none select-none z-10"
      >
        <div className="animate-sticker">
          <div className="w-28 h-24 rounded-2xl bg-[#0070F3] border-2 border-[#0A0A0C] shadow-[5px_5px_0px_#0A0A0C] flex flex-col overflow-hidden">
            <div className="h-5 bg-[#0A0A0C] px-2.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
              <span className="w-2 h-2 rounded-full bg-[#A78BFA]" />
              <span className="w-2 h-2 rounded-full bg-white/40" />
            </div>
            <div className="flex-1 flex flex-col items-center justify-center text-white">
              {/* Cute Expressive Eyes & Smile */}
              <div className="flex items-center gap-4 mb-1.5">
                <span className="w-2.5 h-3 rounded-full bg-white flex items-center justify-center">
                  <span className="w-1 h-1.5 rounded-full bg-[#0A0A0C]" />
                </span>
                <span className="w-2.5 h-3 rounded-full bg-white flex items-center justify-center">
                  <span className="w-1 h-1.5 rounded-full bg-[#0A0A0C]" />
                </span>
              </div>
              <svg width="24" height="10" viewBox="0 0 24 10" fill="none">
                <path
                  d="M3 2C6 8 18 8 21 2"
                  stroke="white"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Left Sticker 2: Rotating Circular Tech Stamp */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="hidden md:flex absolute left-[10%] xl:left-[14%] bottom-[22%] w-24 h-24 items-center justify-center pointer-events-none select-none z-10"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full animate-spin-slow"
          aria-hidden="true"
        >
          <defs>
            <path
              id="vntStampPath"
              d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
            />
          </defs>
          <text
            fill="#0A0A0C"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="2.4"
            className="font-mono uppercase"
          >
            <textPath href="#vntStampPath">
              NEXT.JS • FLUTTER • AGENTIC AI •
            </textPath>
          </text>
        </svg>
        <div className="absolute w-7 h-7 rounded-full bg-[#0070F3] text-white flex items-center justify-center shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
        </div>
      </motion.div>

      {/* Right Sticker 1: Smiling Verve Violet Lightbulb Mascot */}
      <motion.div
        initial={{ opacity: 0, x: 30, rotate: 12 }}
        animate={{ opacity: 1, x: 0, rotate: 7 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:block absolute right-[6%] xl:right-[9%] top-[28%] pointer-events-none select-none z-10"
      >
        <div className="animate-sticker" style={{ animationDelay: "-2s" }}>
          <div className="relative flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-[#7C3AED] border-2 border-[#0A0A0C] shadow-[5px_5px_0px_#0A0A0C] flex flex-col items-center justify-center text-white">
              <div className="flex items-center gap-3.5 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white" />
                <span className="w-2.5 h-2.5 rounded-full bg-white" />
              </div>
              <svg width="22" height="10" viewBox="0 0 24 10" fill="none">
                <path
                  d="M4 2C8 8 16 8 20 2"
                  stroke="white"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="w-10 h-4 bg-[#0A0A0C] rounded-b-lg -mt-1 flex items-center justify-center">
              <div className="w-5 h-0.5 bg-zinc-500 rounded-full" />
            </div>
            <span className="mt-2 px-2.5 py-0.5 rounded-full bg-white border border-[#0A0A0C] font-mono text-[9px] font-bold uppercase tracking-wider text-[#0A0A0C] shadow-xs">
              AI Ready
            </span>
          </div>
        </div>
      </motion.div>

      {/* Right Sticker 2: 4-Point Sparkle Cluster */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="hidden md:flex absolute right-[12%] xl:right-[16%] bottom-[24%] items-center gap-2 pointer-events-none select-none z-10"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#0070F3">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#7C3AED" className="mt-6">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </motion.div>

      {/* CENTERED EDITORIAL FOCAL STACK */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        {/* Monospace Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 border border-zinc-300/90 shadow-xs mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#0070F3]" />
          <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-700">
            Verve Nova · Software, Mobile Apps &amp; AI For What Comes Next
          </span>
        </motion.div>

        {/* Bold Inter Tight Display Headline with Inline Violet "idea" Pill & Verve Blue Highlight */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl sm:text-6xl lg:text-[4.85rem] font-extrabold text-[#0A0A0C] leading-[1.03] tracking-[-0.035em] mb-7 max-w-4xl"
        >
          From an{" "}
          <span className="inline-block px-4 sm:px-5 py-0.5 sm:py-1 mx-0.5 rounded-2xl sm:rounded-3xl bg-[#7C3AED] text-white -rotate-2 shadow-[4px_4px_0px_#0A0A0C]">
            idea
          </span>{" "}
          to{" "}
          <span className="block sm:inline text-[#0070F3]">
            your product.
          </span>
        </motion.h1>

        {/* Concise 2-Line Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-xl text-zinc-600 font-medium leading-relaxed max-w-2xl mb-10"
        >
          Custom web platforms, Play Store mobile apps, and Agentic AI workflows
          engineered in Noida for high-growth startups and global enterprises.
        </motion.p>

        {/* NiceCrate "SCROLL" Black Pill + Secondary Case Study Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-10"
        >
          <button
            type="button"
            onClick={scrollToDial}
            className="group h-12 px-7 rounded-full bg-[#0A0A0C] hover:bg-[#0070F3] text-white font-mono text-xs font-bold uppercase tracking-[0.18em] flex items-center gap-2.5 shadow-[0_10px_25px_-8px_rgba(10,10,12,0.35)] transition-colors cursor-pointer"
          >
            <span className="nc-roll">
              <span className="nc-roll-inner">
                <span>Scroll</span>
                <span>Explore</span>
              </span>
            </span>
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </button>

          <Link
            href="/projects"
            className="group h-12 px-6 rounded-full bg-white hover:bg-zinc-100 text-[#0A0A0C] border border-zinc-300 font-mono text-xs font-bold uppercase tracking-[0.15em] flex items-center gap-2 shadow-xs transition-colors"
          >
            <span className="nc-roll">
              <span className="nc-roll-inner">
                <span>View Projects</span>
                <span className="text-[#0070F3]">50+ Shipped</span>
              </span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#0070F3]" />
          </Link>
        </motion.div>

        {/* Compact Mono Proof Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500"
        >
          <span>4.9/5 Client Rating</span>
          <span className="text-zinc-300">•</span>
          <span>100% IP Ownership</span>
          <span className="text-zinc-300">•</span>
          <span>MSME UDYAM-UP-10-0047070</span>
        </motion.div>
      </div>

      {/* Top Arc of the Giant Radial Dial Peeking Into View at Bottom */}
      <div
        className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[520px] sm:w-[700px] h-[220px] rounded-t-full border-2 border-dashed border-[#0070F3]/35 bg-white/55 backdrop-blur-xs pointer-events-none flex items-start justify-center pt-5"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-[#0070F3]">
          Chapter 01 — The Process Dial ↓
        </span>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const DAY_LINES: Record<number, string[]> = {
  0: [
    "Sunday. Crafting digital craft in silence.",
    "Calm before Monday's deployment...",
  ],
  1: [
    "Monday. Let's ship something unforgettable.",
    "New week, clean code, zero bloat.",
  ],
  2: [
    "Tuesday. Systems engineered for scale.",
    "Building web, mobile & Agentic AI...",
  ],
  3: [
    "Wednesday. Midweek sprint in motion.",
    "Fast APIs. Crisp motion. 100% IP.",
  ],
  4: [
    "Thursday. Architecture locked tight.",
    "Almost weekend—production stays fast.",
  ],
  5: [
    "Friday. Deploy clean, ship with confidence.",
    "Sprint review ready. Zero compromises.",
  ],
  6: [
    "Saturday. 24/7 engineering craft stays on.",
    "Building what comes next from Noida...",
  ],
};

export function Preloader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [filled, setFilled] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [percent, setPercent] = useState(0);
  const [tagline, setTagline] = useState("Building what comes next.");
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (pathname !== "/" || hasPlayedRef.current) {
      setVisible(false);
      return;
    }
    hasPlayedRef.current = true;

    const day = new Date().getDay();
    const list = DAY_LINES[day] ?? DAY_LINES[1];
    setTagline(list[Math.floor(Math.random() * list.length)]);

    const raf = requestAnimationFrame(() => setFilled(true));

    // Smooth numeric counter 0 -> 100 over ~1.25s
    const start = performance.now();
    const duration = 1250;
    let countRaf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setPercent(Math.round(eased * 100));
      if (progress < 1) countRaf = requestAnimationFrame(tick);
    };
    countRaf = requestAnimationFrame(tick);

    // Begin sculpted curtain exit
    const exitTimer = setTimeout(() => setExiting(true), 1550);
    const unmountTimer = setTimeout(() => setVisible(false), 2200);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(countRaf);
      clearTimeout(exitTimer);
      clearTimeout(unmountTimer);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <motion.div
      data-preloader
      aria-hidden="true"
      initial={{ y: "0%" }}
      animate={exiting ? { y: "-100%" } : { y: "0%" }}
      transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[9998] bg-[#070709] text-white flex flex-col items-center justify-center px-6 overflow-hidden pointer-events-none select-none"
    >
      {/* Ambient Verve Blue + Violet Core Glow */}
      <div
        className="absolute w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(0,112,243,0.22)_0%,rgba(124,58,237,0.12)_45%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Animated Geometric Logo Centerpiece */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72, filter: "blur(8px)" }}
        animate={
          exiting
            ? { opacity: 0, scale: 0.88, y: -24 }
            : { opacity: 1, scale: 1, filter: "blur(0px)" }
        }
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center mb-8"
      >
        {/* Outer SVG Stroke-Draw Orbital Ring */}
        <svg
          viewBox="0 0 140 140"
          fill="none"
          className="absolute inset-0 w-full h-full -rotate-90"
        >
          <defs>
            <linearGradient id="vntLoaderRing" x1="0" y1="0" x2="140" y2="140">
              <stop offset="0%" stopColor="#0070F3" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <circle
            cx="70"
            cy="70"
            r="64"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.5"
          />
          <motion.circle
            cx="70"
            cy="70"
            r="64"
            stroke="url(#vntLoaderRing)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        {/* Inner Counter-Rotating Dashed Precision Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-3.5 rounded-full border border-dashed border-white/20"
        />

        {/* Animated VNT Ribbon Mark + Vector Accent */}
        <motion.div
          initial={{ scale: 0.8, rotate: -8 }}
          animate={{ scale: [0.8, 1.06, 1], rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-20 h-20 rounded-[22px] bg-[#111116] border border-white/15 shadow-[0_0_40px_rgba(0,112,243,0.3)] flex items-center justify-center"
        >
          <img
            src="/vnt-logo.png"
            alt="Verve Nova Technologies"
            className="w-11 h-11 object-contain"
          />
        </motion.div>
      </motion.div>

      {/* SecureNode-Style Ink-Sweep Headline Reveal */}
      <div className="relative z-10 text-center max-w-2xl">
        <div
          suppressHydrationWarning
          className={`vn-preloader-wipe font-display text-3xl sm:text-5xl font-medium tracking-[-0.035em] leading-[1.06] ${
            filled ? "is-filled" : ""
          }`}
        >
          Verve Nova Technologies
        </div>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          suppressHydrationWarning
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400 mt-4"
        >
          {tagline}
        </motion.p>
      </div>

      {/* Bottom Corner Telemetry & Counter */}
      <div className="absolute bottom-7 inset-x-7 sm:inset-x-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
        <span>NOIDA · DELHI NCR · VNT</span>
        <span className="text-white font-bold tabular-nums">
          {String(percent).padStart(2, "0")}%
        </span>
      </div>
    </motion.div>
  );
}

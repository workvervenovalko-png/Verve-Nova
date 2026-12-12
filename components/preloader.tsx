"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const DAY_QUOTES: Record<number, string[]> = {
  0: [
    "Sunday. Crafting quietly for Monday’s launch.",
    "Calm before a bold product week...",
    "Software engineered with zero compromises.",
  ],
  1: [
    "Monday. Let’s build something remarkable.",
    "New week. Clean architecture. Zero bloat.",
    "From a raw idea to shipped production...",
  ],
  2: [
    "Tuesday. Every endpoint fast & verified.",
    "Shipping web, mobile & Agentic AI...",
    "Engineered in Noida for global teams.",
  ],
  3: [
    "Wednesday. Midweek sprints in motion.",
    "High-concurrency SaaS, zero latency...",
    "Built to scale from day one.",
  ],
  4: [
    "Thursday. Almost weekend, code stays fast.",
    "Clean APIs. Sharp motion. 100% IP.",
    "Systems hardened, sprints on track.",
  ],
  5: [
    "Friday. Deploy cleanly, ship with speed.",
    "Another week, another live launch...",
    "Crafted for users who notice details.",
  ],
  6: [
    "Saturday. Building what comes next.",
    "Quiet studio hours. Pure engineering craft.",
    "Verve Nova Technologies — live & shipping.",
  ],
};

export function Preloader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [filled, setFilled] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [line, setLine] = useState(() => DAY_QUOTES[new Date().getDay()][0]);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (pathname !== "/" || hasPlayedRef.current) {
      setVisible(false);
      return;
    }
    hasPlayedRef.current = true;

    const day = new Date().getDay();
    const options = DAY_QUOTES[day] ?? DAY_QUOTES[1];
    setLine(options[Math.floor(Math.random() * options.length)]);

    const raf = requestAnimationFrame(() => {
      setFilled(true);
    });

    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 1550);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 2050);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <motion.div
      data-preloader
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: fadingOut ? 0 : 1 }}
      transition={{ duration: 0.48, ease: "easeOut" }}
      className="pointer-events-none fixed inset-0 z-[9998] flex flex-col items-center justify-center overflow-hidden halftone-canvas px-6 select-none"
    >
      {/* Pure Fluid Verve Nova Ribbon Wipe Reveal (No Boxes, No Spinners) */}
      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)", scale: 0.92, opacity: 0.4 }}
        animate={{ clipPath: "inset(0 0% 0 0)", scale: 1, opacity: 1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8"
      >
        <img
          src="/vnt-logo.png"
          alt="Verve Nova Technologies"
          className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
        />
      </motion.div>

      {/* Exact SecureNode Ink-Sweep Massive Editorial Typography */}
      <h2
        suppressHydrationWarning
        className={`vn-preloader-wipe font-display max-w-5xl text-center text-[34px] font-medium leading-[0.98] tracking-[-0.035em] sm:text-[54px] lg:text-[68px] ${
          filled ? "is-filled" : ""
        }`}
      >
        {line}
      </h2>
    </motion.div>
  );
}

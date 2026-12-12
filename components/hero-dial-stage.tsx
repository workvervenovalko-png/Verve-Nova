"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface Chapter {
  id: string;
  label: string;
  headline: string;
  desc: string;
}

const chapters: Chapter[] = [
  {
    id: "01",
    label: "THE IDEA",
    headline: "It starts with a what if.",
    desc: "Every great product begins as a founder's hunch. We run a crisp discovery sprint to lock scope, user flows, and business ROI before a single line of code is written.",
  },
  {
    id: "02",
    label: "ARCHITECTURE",
    headline: "Blueprints built for scale.",
    desc: "Clean database schemas, AWS & GCP cloud topology, API contracts, and fixed weekly milestones—engineered from day one with zero hidden surprises.",
  },
  {
    id: "03",
    label: "PROTOTYPE",
    headline: "Take it for a scroll.",
    desc: "Tactile interfaces, fluid motion systems, and mobile-first layouts crafted so your customers immediately trust your brand on every screen.",
  },
  {
    id: "04",
    label: "ENGINEERING",
    headline: "Fast code. Zero bloat.",
    desc: "Our Noida engineering squad ships production Next.js platforms, Flutter mobile apps, and custom CRM/ERP suites in tight, testable weekly sprints.",
  },
  {
    id: "05",
    label: "AGENTIC AI",
    headline: "Intelligence wired inside.",
    desc: "Autonomous multi-agent workflows, private RAG knowledge assistants, and WhatsApp/CRM automation that save teams 60%+ manual operational hours.",
  },
  {
    id: "06",
    label: "LAUNCH",
    headline: "Shipped with 100% IP.",
    desc: "VAPT security hardening, 95+ Core Web Vitals, Google Play Store & cloud rollout, and complete source code intellectual property transferred to you.",
  },
  {
    id: "07",
    label: "GROWTH",
    headline: "Your story goes on.",
    desc: "24/7 cloud monitoring, automated SEO & daily content engines, and rapid feature iterations so your product compounds traffic and revenue.",
  },
];

export function HeroDialStage() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Buttery silk spring interpolation without per-frame React re-renders
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.45,
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [dialReady, setDialReady] = useState(false);

  // Sync active chapter index ONLY when the integer chapter boundary changes (7 updates total)
  useMotionValueEvent(smoothProgress, "change", (val) => {
    const chProgress = Math.min(0.9999, Math.max(0, (val - 0.16) / 0.8));
    const nextIdx = Math.min(
      chapters.length - 1,
      Math.floor(chProgress * chapters.length)
    );
    setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));

    const readyNow = val > 0.08;
    setDialReady((prev) => (prev === readyNow ? prev : readyNow));
  });

  // Pure GPU-accelerated continuous transforms
  const heroOpacity = useTransform(smoothProgress, [0, 0.085], [1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.1], [0, -88]);
  const heroPointerEvents = useTransform(smoothProgress, (v) =>
    v > 0.08 ? "none" : "auto"
  );
  const heroVisibility = useTransform(smoothProgress, (v) =>
    v > 0.11 ? "hidden" : "visible"
  );

  const dialLeft = useTransform(smoothProgress, [0.02, 0.16], ["50vw", "-2.75vw"]);
  const dialTop = useTransform(smoothProgress, [0.02, 0.16], ["130vh", "50vh"]);
  const dialRotate = useTransform(
    smoothProgress,
    [0.02, 0.16, 0.96],
    [0, -90, -198]
  );
  const needleRotate = useTransform(smoothProgress, [0.02, 0.16], [-90, 0]);
  const badgeOpacity = useTransform(smoothProgress, [0.05, 0.12], [0, 1]);
  const storyOpacity = useTransform(smoothProgress, [0.11, 0.18], [0, 1]);
  const storyY = useTransform(smoothProgress, [0.11, 0.18], [22, 0]);
  const storyPointerEvents = useTransform(smoothProgress, (v) =>
    v > 0.12 ? "auto" : "none"
  );

  const active = chapters[activeIdx];
  const nextChapter = chapters[activeIdx + 1];

  // Ensure initial scroll at top doesn't leave stale state on mount
  useEffect(() => {
    if (window.scrollY < 40) {
      setActiveIdx(0);
      setDialReady(false);
    }
  }, []);

  const scrollToFraction = (fraction: number) => {
    const el = containerRef.current;
    if (!el) return;
    const top = el.offsetTop;
    const maxScroll = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + maxScroll * fraction,
      behavior: "smooth",
    });
  };

  const scrollToChapter = (idx: number) => {
    const frac = 0.18 + (idx / (chapters.length - 1)) * 0.78;
    scrollToFraction(frac);
  };

  const scrollPastStage = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="process"
      className="relative h-[460vh] w-full halftone-canvas"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* ─── LAYER 1: HERO CONTENT (GPU fades & glides cleanly before Dial settles) ─── */}
        <motion.div
          className="absolute inset-x-0 top-[21vh] z-20 px-4 will-change-transform"
          style={{
            opacity: heroOpacity,
            y: heroY,
            pointerEvents: heroPointerEvents,
            visibility: heroVisibility,
          }}
        >
          {/* 5 Light Editorial Stickers (Softened crisp shadows matching NiceCrate airiness) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute left-[7vw] top-[4vh] w-[11.5vw] max-w-[168px] -rotate-8 pointer-events-none select-none"
          >
            <div className="animate-sticker">
              <svg
                viewBox="0 0 180 170"
                fill="none"
                className="w-full h-auto drop-shadow-[0_14px_28px_rgba(0,112,243,0.12)]"
              >
                <path
                  d="M68 125 V148 H56"
                  stroke="#0070F3"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M112 125 V148 H124"
                  stroke="#0070F3"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M30 82 C12 72, 10 56, 20 48"
                  stroke="#0070F3"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M150 82 C168 72, 170 56, 160 48"
                  stroke="#0070F3"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <rect
                  x="28"
                  y="28"
                  width="124"
                  height="98"
                  rx="20"
                  fill="#FFFFFF"
                  stroke="#0070F3"
                  strokeWidth="3"
                />
                <path
                  d="M28 48 C28 36.95 36.95 28 48 28 H132 C143.05 28 152 36.95 152 48 V54 H28 V48 Z"
                  fill="#0070F3"
                />
                <circle cx="46" cy="41" r="3" fill="#FFFFFF" />
                <circle cx="58" cy="41" r="3" fill="#FFFFFF" fillOpacity="0.65" />
                <circle cx="70" cy="41" r="3" fill="#FFFFFF" fillOpacity="0.35" />
                <ellipse cx="72" cy="80" rx="4.5" ry="6" fill="#0A0A0C" />
                <ellipse cx="108" cy="80" rx="4.5" ry="6" fill="#0A0A0C" />
                <path
                  d="M78 96 C84 103, 96 103, 102 96"
                  stroke="#0070F3"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>

          {/* 2. Lower-Left Rotating Stamp */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:flex absolute left-[12vw] top-[38vh] w-[7vw] max-w-[96px] h-[96px] rotate-12 items-center justify-center pointer-events-none select-none"
          >
            <div className="w-full h-full rounded-full bg-[#0A0A0C] text-white flex items-center justify-center relative p-1 border-[3px] border-white shadow-[0_14px_30px_rgba(10,10,12,0.14)]">
              <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
                <defs>
                  <path
                    id="dialHeroStamp"
                    d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                  />
                </defs>
                <text
                  fill="#FFFFFF"
                  fontSize="9.5"
                  fontWeight="700"
                  letterSpacing="2"
                  className="font-mono uppercase"
                >
                  <textPath href="#dialHeroStamp">NEXT.JS • FLUTTER • AI •</textPath>
                </text>
              </svg>
              <span className="absolute w-3 h-3 rounded-full bg-[#0070F3]" />
            </div>
          </motion.div>

          {/* 3. Outer-Left Violet Sparkle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block absolute left-[4vw] top-[34vh] w-[3.4vw] max-w-[48px] -rotate-6 pointer-events-none select-none"
          >
            <svg viewBox="0 0 48 48" fill="none" className="w-full h-auto drop-shadow-sm">
              <path
                d="M24 2L29 19L46 24L29 29L24 46L19 29L2 24L19 19L24 2Z"
                fill="#7C3AED"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          {/* 4. Top-Right Violet Lightbulb */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute right-[7vw] top-[3vh] w-[11vw] max-w-[162px] rotate-8 pointer-events-none select-none"
          >
            <div className="animate-sticker" style={{ animationDelay: "-2.2s" }}>
              <svg
                viewBox="0 0 170 175"
                fill="none"
                className="w-full h-auto drop-shadow-[0_14px_28px_rgba(124,58,237,0.14)]"
              >
                <line x1="85" y1="6" x2="85" y2="18" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="36" y1="24" x2="45" y2="33" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="134" y1="24" x2="125" y2="33" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="18" y1="66" x2="30" y2="66" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="152" y1="66" x2="140" y2="66" stroke="#7C3AED" strokeWidth="3.5" strokeLinecap="round" />
                <path
                  d="M85 28 C56 28 38 49 38 74 C38 92 49 104 59 114 C63 118 65 124 65 130 H105 C105 124 107 118 111 114 C121 104 132 92 132 74 C132 49 114 28 85 28 Z"
                  fill="#7C3AED"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                />
                <rect x="66" y="130" width="38" height="20" rx="6" fill="#0A0A0C" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="72" cy="73" r="4" fill="#FFFFFF" />
                <circle cx="98" cy="73" r="4" fill="#FFFFFF" />
                <path d="M74 88 C79 94, 91 94, 96 88" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </motion.div>

          {/* 5. Lower-Right Blue Sparkle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:block absolute right-[16vw] top-[34vh] w-[3.8vw] max-w-[54px] rotate-12 pointer-events-none select-none"
          >
            <svg viewBox="0 0 48 48" fill="none" className="w-full h-auto drop-shadow-sm">
              <path
                d="M24 2L29 19L46 24L29 29L24 46L19 29L2 24L19 19L24 2Z"
                fill="#0070F3"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          {/* Centered Focal Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto text-center flex flex-col items-center"
          >
            <p className="font-mono text-[10px] sm:text-xs font-medium uppercase tracking-[0.22em] text-zinc-500 mb-4">
              VERVE NOVA TECHNOLOGIES (VNT) · SOFTWARE, APPS &amp; AI FOR WHAT COMES NEXT
            </p>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-normal text-[#0A0A0C] leading-[1.02] tracking-[-0.035em] max-w-4xl">
              From an{" "}
              <span className="inline-flex items-center justify-center px-6 sm:px-9 py-1 sm:py-1.5 rounded-full bg-[#7C3AED] text-white font-medium align-middle shadow-[0_12px_30px_rgba(124,58,237,0.22)]">
                idea
              </span>
              <br />
              to <span className="text-[#0070F3]">your product.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-zinc-600 font-normal leading-relaxed">
              Custom web platforms, Play Store mobile apps, and Agentic AI
              systems engineered in Noida for startups and global teams.
            </p>

            <button
              type="button"
              onClick={() => scrollToChapter(0)}
              className="mt-7 px-6 py-2.5 rounded-full bg-[#0A0A0C] hover:bg-[#0070F3] text-white font-mono text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors shadow-[0_10px_25px_rgba(10,10,12,0.15)] cursor-pointer"
            >
              <span className="nc-roll">
                <span className="nc-roll-inner">
                  <span>SCROLL</span>
                  <span>EXPLORE</span>
                </span>
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* ─── LAYER 2: GIANT 124vh RADIAL COMPASS DIAL (Pure GPU MotionValues) ─── */}
        <motion.div
          className="absolute pointer-events-none select-none z-10 will-change-transform"
          style={{
            width: "124vh",
            height: "124vh",
            left: dialLeft,
            top: dialTop,
            x: "-50%",
            y: "-50%",
          }}
        >
          <motion.div
            className="w-full h-full relative rounded-full border border-[#0A0A0C]/10 bg-white/75 backdrop-blur-md shadow-[0_32px_100px_rgba(10,10,12,0.05)] will-change-transform"
            style={{ rotate: dialRotate }}
          >
            {/* Inner Dashed Ring */}
            <div className="absolute inset-[18%] rounded-full border border-dashed border-[#0A0A0C]/12 pointer-events-none" />

            {/* 80 Protractor Tick Marks */}
            {Array.from({ length: 80 }).map((_, i) => {
              const deg = i * 4.5;
              const isMajor = i % 10 === 0;
              const isTwelve = i === 0;
              return (
                <div
                  key={i}
                  className="absolute inset-0 pointer-events-none"
                  style={{ transform: `rotate(${deg}deg)` }}
                >
                  <div
                    className={`mx-auto ${
                      isTwelve
                        ? "w-[2.5px] h-9 bg-[#0070F3]"
                        : isMajor
                        ? "w-[1.5px] h-6 bg-[#0A0A0C]/35"
                        : "w-[1px] h-3.5 bg-[#0A0A0C]/14"
                    }`}
                  />
                </div>
              );
            })}

            {/* Spoke Labels */}
            <span className="absolute top-[9%] left-1/2 -translate-x-1/2 font-mono text-[10px] font-bold tracking-[0.22em] text-[#0070F3] uppercase">
              IDEA
            </span>
            <span className="absolute top-[13%] left-[72%] -translate-x-1/2 rotate-[26deg] font-mono text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
              EXPLORE
            </span>
            <span className="absolute top-[13%] left-[28%] -translate-x-1/2 -rotate-[26deg] font-mono text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
              LAUNCH
            </span>
            <span className="absolute right-[8%] top-1/2 -translate-y-1/2 rotate-90 font-mono text-[10px] font-bold tracking-[0.22em] text-zinc-500 uppercase">
              BUILD IT
            </span>

            {/* 7 Chapter Badges */}
            {chapters.map((ch, idx) => {
              const angleDeg = 180 + idx * 18;
              const rad = ((angleDeg - 90) * Math.PI) / 180;
              const rPct = 52.5;
              const xPct = 50 + rPct * Math.cos(rad);
              const yPct = 50 + rPct * Math.sin(rad);
              const isActive = idx === activeIdx && dialReady;

              return (
                <motion.button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  style={{
                    left: `${xPct}%`,
                    top: `${yPct}%`,
                    opacity: badgeOpacity,
                    transform: `translate(-50%, -50%) rotate(${angleDeg - 90}deg)`,
                  }}
                  className={`pointer-events-auto absolute px-2.5 py-1 rounded-lg font-mono text-xs font-bold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#0070F3] text-white scale-110 shadow-md"
                      : "bg-[#0A0A0C]/80 text-white/90 hover:bg-[#7C3AED]"
                  }`}
                >
                  {ch.id}
                </motion.button>
              );
            })}
          </motion.div>

          {/* Fixed Indicator Needle */}
          <motion.div
            className="absolute inset-0 pointer-events-none will-change-transform"
            style={{ rotate: needleRotate }}
          >
            <div className="absolute top-1/2 left-1/2 w-[45%] h-[1.5px] bg-[#0A0A0C]/65 origin-left -translate-y-1/2 flex items-center justify-end">
              <span className="w-4 h-4 rounded-full border-[2.5px] border-[#0070F3] bg-[#F5F5F4] -mr-2 shadow-sm" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#0A0A0C]" />
          </motion.div>
        </motion.div>

        {/* ─── LAYER 3: RIGHT-SIDE CHAPTER STORY COPY (Smooth AnimatePresence crossfade) ─── */}
        <motion.div
          className="absolute left-6 right-6 lg:left-[50%] lg:right-[5vw] top-1/2 -translate-y-1/2 z-20 will-change-transform"
          style={{
            opacity: storyOpacity,
            y: storyY,
            pointerEvents: storyPointerEvents,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="px-2.5 py-1 rounded-md bg-[#0A0A0C] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
                  CHAPTER {active.id}
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {active.label}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-normal text-[#0A0A0C] leading-[1.08] tracking-[-0.03em] mb-5 flex items-start gap-3">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#7C3AED] mt-4 shrink-0" />
                <span>{active.headline}</span>
              </h2>

              <p className="text-base sm:text-lg text-zinc-600 leading-relaxed ml-6 max-w-lg">
                {active.desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* ─── LAYER 4: BOTTOM-RIGHT 01-07 ROUNDED-SQUARE STEPPER ─── */}
        <motion.div
          className="absolute bottom-6 left-6 right-6 lg:left-[50%] lg:right-[5vw] z-20 flex flex-wrap items-center justify-between gap-4"
          style={{
            opacity: storyOpacity,
            pointerEvents: storyPointerEvents,
          }}
        >
          <div className="flex items-center">
            {chapters.map((ch, idx) => {
              const isActive = idx === activeIdx;
              const isDone = idx < activeIdx;
              return (
                <React.Fragment key={ch.id}>
                  <button
                    type="button"
                    onClick={() => scrollToChapter(idx)}
                    className={`w-8 h-8 rounded-lg font-mono text-[11px] font-bold transition-all duration-300 cursor-pointer flex items-center justify-center ${
                      isActive
                        ? "bg-[#0070F3] text-white scale-105 shadow-sm"
                        : isDone
                        ? "bg-[#0A0A0C] text-white"
                        : "bg-transparent border border-zinc-400/70 text-zinc-600 hover:border-[#0070F3] hover:text-[#0070F3]"
                    }`}
                  >
                    {ch.id}
                  </button>
                  {idx < chapters.length - 1 && (
                    <span className="w-3 sm:w-5 h-px bg-zinc-400/50" />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              nextChapter
                ? scrollToChapter(activeIdx + 1)
                : scrollPastStage()
            }
            className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-700 hover:text-[#0070F3] transition-colors cursor-pointer"
          >
            {nextChapter
              ? `UP NEXT → ${nextChapter.label}`
              : "THE END → SEE PROJECTS ↓"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

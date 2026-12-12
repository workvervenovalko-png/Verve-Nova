"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projectsData } from "@/lib/projects-data";

export function ReadyProjects() {
  const count = projectsData.length;
  // Monotonic step index enables seamless infinite sliding in both directions
  const [step, setStep] = useState(count * 100);
  const [isPaused, setIsPaused] = useState(false);

  const activeIdx = ((step % count) + count) % count;
  const active = projectsData[activeIdx];

  const prev = () => setStep((s) => s - 1);
  const next = () => setStep((s) => s + 1);

  // Auto-advance continuously in an infinite loop (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setStep((s) => s + 1);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const renderPreview = (project: (typeof projectsData)[number]) => {
    if (project.image) {
      return (
        <div className="w-full h-full bg-[#0F1115] relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top"
            draggable={false}
          />
        </div>
      );
    }

    if (project.logo) {
      return (
        <div
          className={`w-full h-full bg-gradient-to-br ${project.bgGradient} relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 text-white`}
        >
          <div
            className="absolute -top-16 -right-16 w-64 h-64 rounded-full blur-3xl opacity-45 pointer-events-none"
            style={{ background: project.glowColor }}
          />
          <div className="relative z-10 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 font-mono text-[10px] uppercase tracking-[0.18em]">
              {project.badge}
            </span>
            <span className="font-mono text-[10px] text-white/75 uppercase tracking-wider">
              {project.year} · {project.timeline}
            </span>
          </div>

          <div className="relative z-10 flex items-center gap-5 my-auto">
            <div
              className={
                project.logoBg ||
                "bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-2xl shrink-0"
              }
            >
              <img
                src={project.logo}
                alt={project.title}
                className="h-14 sm:h-20 w-14 sm:w-20 object-contain rounded-xl"
                draggable={false}
              />
            </div>
            <div className="text-left min-w-0">
              <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight truncate">
                {project.title}
              </div>
              <div className="text-xs sm:text-sm text-white/80 line-clamp-2 mt-1">
                {project.subtitle}
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/15 font-mono text-[10px] text-white/80">
            <span className="truncate">{project.clientLocation}</span>
            <span className="shrink-0 font-semibold text-white">
              {project.caseStudyMetrics[0]?.value}
            </span>
          </div>
        </div>
      );
    }

    return null;
  };

  const stackPills = [active.category, ...active.techStack].slice(0, 6);
  const offsets = [-2, -1, 0, 1, 2];

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 halftone-canvas relative overflow-hidden"
    >
      {/* Centered NiceCrate Display Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto px-4 text-center mb-14"
      >
        <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-normal text-[#0A0A0C] leading-[1.03] tracking-[-0.035em] mb-5">
          Every story starts
          <br />
          somewhere.
        </h2>
        <p className="text-base sm:text-lg text-zinc-600 max-w-xl mx-auto leading-relaxed">
          Production web platforms, D2C boutiques, SaaS suites, and mobile apps
          shipped by Verve Nova Technologies (VNT).
        </p>
      </motion.div>

      {/* Infinite Auto-Looping Sliding Stage: 1 Centered Active Card + Peeking Edge Cards */}
      <div
        className="relative w-full overflow-hidden py-6 select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative w-full h-[240px] sm:h-[360px] md:h-[430px] flex items-center justify-center">
          <AnimatePresence initial={false}>
            {offsets.map((offset) => {
              const virtualIdx = step + offset;
              const projIdx = ((virtualIdx % count) + count) % count;
              const project = projectsData[projIdx];
              const isCenter = offset === 0;
              const isAdjacent = Math.abs(offset) === 1;

              const xOffset =
                offset === 0
                  ? "0%"
                  : offset === 1
                  ? "96%"
                  : offset === -1
                  ? "-96%"
                  : offset > 1
                  ? "185%"
                  : "-185%";

              const targetScale = isCenter ? 1 : isAdjacent ? 0.78 : 0.65;
              const targetOpacity = isCenter ? 1 : isAdjacent ? 0.45 : 0;

              return (
                <motion.div
                  key={virtualIdx}
                  initial={{
                    x: offset >= 0 ? "185%" : "-185%",
                    scale: 0.65,
                    opacity: 0,
                  }}
                  animate={{
                    x: xOffset,
                    scale: targetScale,
                    opacity: targetOpacity,
                  }}
                  exit={{
                    x: offset <= 0 ? "-185%" : "185%",
                    scale: 0.65,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  drag={isCenter ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.15}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) next();
                    else if (info.offset.x > 50) prev();
                  }}
                  style={{ zIndex: isCenter ? 20 : isAdjacent ? 10 : 1 }}
                  className={`absolute w-[88vw] sm:w-[74vw] md:w-[50vw] max-w-[680px] aspect-[16/10] rounded-[2rem] overflow-hidden ${
                    isCenter
                      ? "shadow-[0_30px_70px_-20px_rgba(10,10,12,0.28)] cursor-grab active:cursor-grabbing group"
                      : isAdjacent
                      ? "shadow-lg hover:opacity-75 transition-opacity cursor-pointer"
                      : "pointer-events-none"
                  }`}
                >
                  {isCenter ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block w-full h-full relative"
                    >
                      {renderPreview(project)}
                      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity px-4 py-2 rounded-full bg-[#0A0A0C]/85 backdrop-blur-md text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                        Open Case Study
                      </div>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => (offset < 0 ? prev() : next())}
                      aria-label={`View ${project.title}`}
                      className="w-full h-full block cursor-pointer"
                    >
                      {renderPreview(project)}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
          {/* Centered Overlay Frame for Flanking Prev / Next Arrow Buttons */}
          <div className="hidden md:block absolute w-[88vw] sm:w-[74vw] md:w-[50vw] max-w-[680px] aspect-[16/10] pointer-events-none z-30">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous project"
              className="pointer-events-auto absolute -left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/95 backdrop-blur-md border border-zinc-300/80 shadow-[0_10px_30px_rgba(0,0,0,0.16)] text-[#0A0A0C] hover:bg-[#0070F3] hover:text-white hover:border-[#0070F3] flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next project"
              className="pointer-events-auto absolute -right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/95 backdrop-blur-md border border-zinc-300/80 shadow-[0_10px_30px_rgba(0,0,0,0.16)] text-[#0A0A0C] hover:bg-[#0070F3] hover:text-white hover:border-[#0070F3] flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Visible Prev / Counter / Next Bar (Mobile + Desktop) */}
        <div className="flex items-center justify-center gap-3 mt-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="w-10 h-10 rounded-full bg-white border border-zinc-300 hover:bg-[#0070F3] hover:text-white hover:border-[#0070F3] flex items-center justify-center text-[#0A0A0C] shadow-sm transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-3.5 py-1.5 rounded-full bg-white/90 border border-zinc-300 font-mono text-[11px] font-semibold tracking-wider text-[#0A0A0C]">
            {String(activeIdx + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="w-10 h-10 rounded-full bg-white border border-zinc-300 hover:bg-[#0070F3] hover:text-white hover:border-[#0070F3] flex items-center justify-center text-[#0A0A0C] shadow-sm transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Minimal Centered Active Title (~18px, no arrow) + 6 Compact 10px Mono Stack Pills */}
      <div className="max-w-3xl mx-auto px-4 text-center mt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            <Link
              href={`/projects/${active.slug}`}
              className="inline-block font-display text-[18px] font-medium text-[#0A0A0C] hover:text-[#0070F3] transition-colors mb-3.5"
            >
              {active.title}
            </Link>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {stackPills.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-full border border-zinc-400/75 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

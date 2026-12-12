"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projectsData } from "@/lib/projects-data";

export function ReadyProjects() {
  const count = projectsData.length;
  const [step, setStep] = useState(count * 100);
  const [isPaused, setIsPaused] = useState(false);

  const activeIdx = ((step % count) + count) % count;
  const active = projectsData[activeIdx];

  const prev = () => setStep((s) => s - 1);
  const next = () => setStep((s) => s + 1);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setStep((s) => s + 1);
    }, 3200);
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-white pointer-events-none">
            <div className="text-left">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/75">
                {project.badge}
              </div>
              <div className="font-display text-2xl sm:text-3xl font-medium tracking-tight mt-0.5">
                {project.title}
              </div>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
              {project.timeline}
            </span>
          </div>
        </div>
      );
    }

    if (project.logo) {
      return (
        <div
          className={`w-full h-full bg-gradient-to-br ${project.bgGradient} relative overflow-hidden flex flex-col justify-between p-7 sm:p-9 text-white`}
        >
          <div
            className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-50 pointer-events-none"
            style={{ background: project.glowColor }}
          />
          <div
            className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{ background: project.glowColor }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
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
                "bg-white/12 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-2xl shrink-0"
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
              <div className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] truncate">
                {project.title}
              </div>
              <div className="text-xs sm:text-sm text-white/80 line-clamp-2 mt-1">
                {project.subtitle}
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/15 font-mono text-[10px] text-white/80">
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
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto px-4 text-center mb-12"
      >
        <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-normal text-[#0A0A0C] leading-[0.96] tracking-[-0.045em] mb-5">
          Every story starts
          <br />
          somewhere.
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 max-w-lg mx-auto leading-relaxed">
          Production web platforms, D2C boutiques, SaaS suites, and mobile apps
          shipped by Verve Nova Technologies (VNT).
        </p>
      </motion.div>

      {/* Infinite Auto-Looping Sliding Stage matching NiceCrate's wide card cadence */}
      <div
        className="relative w-full overflow-hidden py-4 select-none"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative w-full h-[250px] sm:h-[380px] md:h-[460px] flex items-center justify-center">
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
                  ? "92%"
                  : offset === -1
                  ? "-92%"
                  : offset > 1
                  ? "180%"
                  : "-180%";

              const targetScale = isCenter ? 1 : isAdjacent ? 0.86 : 0.72;
              const targetOpacity = isCenter ? 1 : isAdjacent ? 0.52 : 0;

              return (
                <motion.div
                  key={virtualIdx}
                  initial={{
                    x: offset >= 0 ? "180%" : "-180%",
                    scale: 0.72,
                    opacity: 0,
                  }}
                  animate={{
                    x: xOffset,
                    scale: targetScale,
                    opacity: targetOpacity,
                  }}
                  exit={{
                    x: offset <= 0 ? "-180%" : "180%",
                    scale: 0.72,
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
                  className={`absolute w-[90vw] sm:w-[78vw] md:w-[54vw] max-w-[740px] aspect-[16/10] rounded-[2rem] overflow-hidden ${
                    isCenter
                      ? "shadow-[0_32px_80px_-22px_rgba(10,10,12,0.28)] cursor-grab active:cursor-grabbing group"
                      : isAdjacent
                      ? "shadow-lg hover:opacity-80 transition-opacity cursor-pointer"
                      : "pointer-events-none"
                  }`}
                >
                  {isCenter ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block w-full h-full relative"
                    >
                      {renderPreview(project)}
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity px-3.5 py-1.5 rounded-full bg-white text-[#0A0A0C] font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                        <span>Case study</span>
                        <ArrowUpRight className="w-3 h-3" />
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
        </div>
      </div>

      {/* Minimal Centered Active Title (~18px) + Stack Pills + Sleek Bottom Prev/Next Switcher */}
      <div className="max-w-3xl mx-auto px-4 text-center mt-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
          >
            <Link
              href={`/projects/${active.slug}`}
              className="inline-block font-display text-[18px] font-medium text-[#0A0A0C] hover:text-[#0070F3] transition-colors mb-3"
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

        {/* Clean Minimal Prev / Index / Next Row (no clutter on the cards!) */}
        <div className="flex items-center justify-center gap-2.5 mt-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="w-9 h-9 rounded-full bg-white/85 border border-black/[0.1] hover:bg-[#0A0A0C] hover:text-white flex items-center justify-center text-[#0A0A0C] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-3 py-1 rounded-full bg-white/85 border border-black/[0.08] font-mono text-[10px] font-semibold tracking-wider text-zinc-700 tabular-nums">
            {String(activeIdx + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="w-9 h-9 rounded-full bg-white/85 border border-black/[0.1] hover:bg-[#0A0A0C] hover:text-white flex items-center justify-center text-[#0A0A0C] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

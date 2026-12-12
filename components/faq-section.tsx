"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = [
    {
      num: "01",
      question: "How much time does it take to complete a project?",
      answer:
        "Business websites and D2C storefronts (like COCOON) typically ship in 1–3 weeks. Full-stack SaaS platforms and cross-platform mobile apps take 4–8 weeks with clear weekly milestones.",
    },
    {
      num: "02",
      question: "What are your pricing models?",
      answer:
        "We offer fixed-milestone project packages for MVPs and websites as well as dedicated monthly engineering squads. Every quote is transparent upfront with zero hidden charges.",
    },
    {
      num: "03",
      question: "Do we get 100% source code and IP ownership?",
      answer:
        "Yes, 100%. Every project is backed by a mutual NDA and full intellectual property transfer upon milestone settlement. Your codebase, cloud, and data belong exclusively to you.",
    },
    {
      num: "04",
      question: "Can you build Agentic AI workflows and chatbots?",
      answer:
        "Yes. We engineer multi-agent AI workflows, private RAG knowledge assistants trained on your documents, and automated WhatsApp/CRM pipelines.",
    },
    {
      num: "05",
      question: "Do you provide support after the project goes live?",
      answer:
        "Yes, we provide 24/7 technical monitoring, cloud scaling, security patching, and ongoing feature iterations so your product stays fast and reliable.",
    },
    {
      num: "06",
      question: "Can I manage website content and blogs without coding?",
      answer:
        "Absolutely. You get an intuitive Admin dashboard plus automated SEO blogging and dynamic thumbnails so updating content takes zero code.",
    },
    {
      num: "07",
      question: "Do you build apps for both Android Play Store and iOS?",
      answer:
        "Yes. Using Flutter and React Native, we launch production-ready apps on both Google Play Store and Apple App Store—proven by live apps like ServiceHub.",
    },
    {
      num: "08",
      question: "Where is Verve Nova located and do you work globally?",
      answer:
        "Our main engineering hub is in Sector 62, Noida (Delhi NCR), serving startups and enterprises across India, the US, UK, and UAE.",
    },
    {
      num: "09",
      question: "How do you handle security, VAPT, and data privacy?",
      answer:
        "Every build ships with OWASP hardening, parameterized queries, encrypted secrets, role-based access control, and mutual NDAs before discovery begins.",
    },
    {
      num: "10",
      question: "Can you upgrade or scale an existing slow product?",
      answer:
        "Yes. We audit legacy React, Node.js, Next.js, or mobile apps, fix Core Web Vitals and database bottlenecks, and migrate infrastructure with zero downtime.",
    },
  ];

  return (
    <section className="py-24 sm:py-32 halftone-canvas">
      <div className="max-w-[1392px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* LEFT STICKY COLUMN: Flush-Left "GOOD QUESTIONS" (~5.25rem) */}
          <div className="lg:col-span-5 lg:sticky lg:top-[16vh]">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0070F3] text-white font-mono text-[11px] font-bold uppercase tracking-[0.2em] mb-6">
              FAQ
            </span>

            <h2 className="font-display text-5xl sm:text-6xl lg:text-[5.25rem] font-normal text-[#0A0A0C] uppercase leading-[0.92] tracking-[-0.045em] mb-6">
              GOOD
              <br />
              QUESTIONS
            </h2>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-[340px] mb-8">
              Everything founders ask before kicking off a software, mobile app,
              or Agentic AI build with Verve Nova Technologies (VNT).
            </p>

            {/* Black Pill with Inner White Circle Arrow */}
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#0A0A0C] hover:bg-[#7C3AED] text-white text-sm font-medium transition-colors"
            >
              <span className="nc-roll">
                <span className="nc-roll-inner">
                  <span>Ask a question</span>
                  <span>Contact team</span>
                </span>
              </span>
              <span className="w-8 h-8 rounded-full bg-white text-[#0A0A0C] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>

          {/* RIGHT ACCORDION: 01–10 items; Open = Borderless Verve Blue + Compact Indented Light Answer Pill; Inactive = Completely Transparent */}
          <div className="lg:col-span-7 flex flex-col gap-2">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={faq.num}
                  className={`relative overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "bg-[#0070F3] rounded-[26px] text-white my-2"
                      : "bg-transparent text-[#0A0A0C]"
                  }`}
                >
                  {/* Large Rotated Watermark on Open Card */}
                  {isOpen && (
                    <span
                      className="absolute right-7 top-3 font-display text-7xl sm:text-[5.25rem] font-bold leading-none text-white/15 -rotate-6 pointer-events-none select-none"
                      aria-hidden="true"
                    >
                      {faq.num}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="w-full px-5 py-3.5 pr-16 text-left flex items-center gap-4 relative z-10 cursor-pointer"
                  >
                    <span
                      className={`w-11 h-11 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#0A0A0C] text-white"
                          : "bg-[#0070F3] text-white"
                      }`}
                    >
                      {faq.num}
                    </span>
                    <span className="font-display text-base sm:text-lg font-medium tracking-tight">
                      {faq.question}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="relative z-10"
                      >
                        <div className="px-5 pb-6 pl-[76px] pr-12 sm:pr-20">
                          <div className="max-w-[44ch] rounded-[18px] bg-[#EDEDED] text-[#0A0A0C] px-5 py-4 text-sm leading-relaxed">
                            {faq.answer}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

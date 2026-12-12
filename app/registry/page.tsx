"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Award,
  Globe,
  CheckCircle2,
  Target,
  Users,
  Copy,
  Check,
  ExternalLink,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

export default function RegistryPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("UDYAM-UP-10-0047070");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const verifiedPartners = [
    {
      name: "COCOON",
      industry: "D2C Slow-Fashion Storefront",
      link: "https://www.gococoon.store/",
    },
    {
      name: "ServiceHub",
      industry: "Google Play Store Live App",
      link: "https://play.google.com/store/apps/details?id=com.sahil.servicehub&pcampaignid=web_share",
    },
    {
      name: "Advance Transcription",
      industry: "Speech-to-Text AI Platform",
      link: "https://www.advancetranscription.com/",
    },
    {
      name: "Siora Infra Design",
      industry: "3D Infrastructure Portal",
      link: "https://siorainfradesign.com/",
    },
    {
      name: "ChotU Commerce",
      industry: "Quick Commerce Logistics",
      link: "/projects/chotu",
    },
    {
      name: "Ministry of MSME",
      industry: "Govt. Reg UDYAM-UP-10-0047070",
      link: "https://udyamregistration.gov.in/SearchRegistration.aspx",
    },
  ];

  return (
    <main className="min-h-screen halftone-canvas text-[#0A0A0C] selection:bg-[#0070F3] selection:text-white font-sans">
      <Navbar />

      {/* Editorial Hero */}
      <section className="pt-36 sm:pt-44 pb-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1392px] mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0070F3] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-7">
            OFFICIAL REGISTRY · MSME GOVT OF INDIA
          </span>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-normal text-[#0A0A0C] leading-[0.96] tracking-[-0.04em] max-w-4xl mb-7">
            Trust is our{" "}
            <span className="inline-flex items-center justify-center px-6 sm:px-8 py-1 rounded-full bg-[#7C3AED] text-white font-medium align-middle">
              verified
            </span>
            <br />
            foundation.
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
            Verve Nova Technologies (VNT) operates with government-backed
            incorporation, live Udyam QR verification, and publicly verifiable
            production software deployments.
          </p>
        </div>
      </section>

      {/* MSME Udyam Verification Bento */}
      <section id="msme-udyam" className="pb-20 px-4 sm:px-6 lg:px-10 scroll-mt-24">
        <div className="max-w-[1392px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Sculpted Dark Certificate Details */}
          <div
            data-surface="dark"
            className="lg:col-span-7 bg-[#0A0A0C] text-white rounded-[32px] p-8 sm:p-10 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono text-[10px] font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Verified Active MSME
                </span>
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 text-zinc-200 font-mono text-[10px] uppercase tracking-wider">
                  Govt. of India
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight mb-4">
                MSME &amp; Udyam Registration
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed mb-7">
                Registered under the{" "}
                <strong className="text-white">
                  Ministry of Micro, Small and Medium Enterprises (MSME)
                </strong>
                , Government of India. Public compliance records can be verified
                live via official Udyam portal or barcode scan.
              </p>

              {/* 1-Click Copy URN Box */}
              <div className="p-5 rounded-2xl bg-[#131316] border border-white/10 mb-7">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Udyam Registration Number (URN)
                  </span>
                  <span className="font-mono text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                    Live Record
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 bg-[#070709] px-4 py-3 rounded-xl border border-white/10">
                  <code className="text-sm sm:text-base font-bold text-white tracking-wider select-all font-mono">
                    UDYAM-UP-10-0047070
                  </code>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#0070F3] text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY URN</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <span className="font-mono text-[9px] uppercase text-zinc-500 block">
                      Enterprise
                    </span>
                    <strong className="text-zinc-200 font-medium">
                      VERVE NOVA TECHNOLOGIES
                    </strong>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase text-zinc-500 block">
                      Activity
                    </span>
                    <strong className="text-zinc-200 font-medium">
                      Micro · NIC 6201
                    </strong>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase text-zinc-500 block">
                      Email
                    </span>
                    <strong className="text-zinc-200 font-medium truncate block">
                      contact@vervenovatech.com
                    </strong>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase text-zinc-500 block">
                      Main Hub
                    </span>
                    <strong className="text-zinc-200 font-medium">
                      Sector 62, Noida
                    </strong>
                  </div>
                </div>
              </div>

              {/* Action Pills */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
                <a
                  href="https://udyamregistration.gov.in/verifyudyambarcode.aspx?verifyudrn=f2Xa5oRA/xCXjiP+ATBygzdbluHkzKXBXinSGgFcOv0="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 rounded-full bg-[#0070F3] hover:bg-[#7C3AED] text-white font-medium text-sm px-6 flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Verify on Govt. Portal</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href="/Verve Nova Tech Udyam.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 rounded-full bg-white hover:bg-zinc-200 text-[#0A0A0C] font-medium text-sm px-6 flex items-center justify-center gap-2 transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#0070F3]" />
                  <span>View Certificate (PDF)</span>
                </a>
              </div>
            </div>

            {/* Governance Standards Footer */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-white block">
                    ISO 9001:2015
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    Quality Delivery
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#A78BFA] shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-white block">
                    ISO 27001:2022
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    InfoSec Aligned
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-white block">
                    100% Mutual NDA
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    Full IP Safeguard
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right White Card: Official Logos + Scannable QR */}
          <div className="lg:col-span-5 bg-white rounded-[32px] border border-black/[0.08] p-8 sm:p-10 flex flex-col justify-between shadow-[0_24px_60px_-20px_rgba(10,10,12,0.1)]">
            <div className="flex items-center justify-between pb-6 border-b border-black/10">
              <div className="w-24 h-16 bg-[#EDEDED]/70 rounded-2xl p-2 flex items-center justify-center">
                <img
                  src="/msme-udyam-registration.jpeg"
                  alt="MSME Logo"
                  className="max-h-full max-w-full object-contain rounded-lg"
                />
              </div>
              <div className="w-24 h-16 bg-[#EDEDED]/70 rounded-2xl p-2 flex items-center justify-center">
                <img
                  src="/udyam.png"
                  alt="Udyam Logo"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            <div className="py-8 flex flex-col items-center text-center">
              <div className="p-4 bg-[#EDEDED]/50 rounded-[24px] border-2 border-dashed border-zinc-300 mb-4">
                <img
                  src="/udyam-qr.jpg"
                  alt="Official Govt Udyam Verification QR"
                  className="w-40 h-40 object-contain rounded-xl"
                />
              </div>
              <span className="font-display text-lg font-medium text-[#0A0A0C]">
                Instant Smartphone Verification
              </span>
              <p className="text-xs text-zinc-600 mt-1.5 max-w-xs leading-relaxed">
                Scan this official QR code with any camera app to view our live
                verification record on{" "}
                <strong className="text-[#0A0A0C]">udyamregistration.gov.in</strong>.
              </p>
            </div>

            <div className="pt-5 border-t border-black/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              <span>MINISTRY OF MSME · INDIA</span>
              <span className="text-emerald-600 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 100% VERIFIED
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Bento */}
      <section className="pb-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1392px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { icon: Globe, label: "Global Delivery", val: "12+ Countries" },
            { icon: Award, label: "Client Rating", val: "4.9 / 5.0" },
            { icon: Users, label: "Engineering Hub", val: "Sector 62 Noida" },
            { icon: Target, label: "IP Guarantee", val: "100% Transfer" },
          ].map((item) => (
            <div
              key={item.label}
              className="p-6 sm:p-8 rounded-[28px] bg-white border border-black/[0.08] flex flex-col items-start justify-between gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EDEDED] text-[#0070F3] flex items-center justify-center">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display text-2xl font-medium text-[#0A0A0C] tracking-tight">
                  {item.val}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 mt-1">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dark Verified Deliveries Showcase -> Seamless into Footer */}
      <section
        data-surface="dark"
        className="bg-[#070709] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-10 rounded-t-[40px] sm:rounded-t-[56px]"
      >
        <div className="max-w-[1392px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#0070F3] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
                INDEPENDENTLY VERIFIABLE
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-normal tracking-[-0.03em]">
                Live Production Platforms
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
            >
              <span>Explore All Case Studies</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                tag: "AI SaaS Web Platform",
                title: "Advance Transcription",
                desc: "High-precision speech-to-text SaaS engineered for multi-speaker diarization and cloud transcript storage.",
                image: "/projects/transcription.png",
                url: "https://www.advancetranscription.com/",
                cta: "Open Live Web App",
                contain: false,
              },
              {
                tag: "Infrastructure & 3D Portal",
                title: "Siora Infra Design",
                desc: "Editorial architectural operations showcase, structural blueprints, and construction estimation portal.",
                image: "/projects/siora.png",
                url: "https://siorainfradesign.com/",
                cta: "Visit Live Portal",
                contain: false,
              },
              {
                tag: "Play Store Verified App",
                title: "ServiceHub",
                desc: "On-demand technician dispatch mobile app live on Google Play Store with OTP tracking and wallets.",
                image: "/projects/servicehub.png",
                url: "https://play.google.com/store/apps/details?id=com.sahil.servicehub&pcampaignid=web_share",
                cta: "View on Google Play",
                contain: true,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[28px] bg-[#131316] border border-white/[0.08] overflow-hidden flex flex-col justify-between group hover:border-[#0070F3]/60 transition-colors"
              >
                <div>
                  <div
                    className={`aspect-[16/10] overflow-hidden ${
                      item.contain
                        ? "bg-[#1A1A20] flex items-center justify-center p-8"
                        : "bg-zinc-900"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className={
                        item.contain
                          ? "h-28 w-28 object-contain rounded-2xl"
                          : "w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      }
                    />
                  </div>
                  <div className="p-7">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#60A5FA] block mb-2">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-xl font-medium text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 rounded-full bg-white/10 hover:bg-[#0070F3] text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{item.cta}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Ecosystem Partners Ticker */}
          <div className="mt-20 pt-10 border-t border-white/10 overflow-hidden">
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: "-50%" }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="flex gap-16 items-center whitespace-nowrap"
            >
              {[...verifiedPartners, ...verifiedPartners].map((client, i) => (
                <a
                  key={i}
                  href={client.link}
                  target={client.link.startsWith("http") ? "_blank" : undefined}
                  rel={
                    client.link.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="flex flex-col gap-0.5 opacity-75 hover:opacity-100 transition-opacity"
                >
                  <span className="font-display text-lg font-medium text-white">
                    {client.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {client.industry}
                  </span>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

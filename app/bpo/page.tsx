"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { submitContact } from "@/app/actions/contact";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  Headphones,
  LifeBuoy,
  Users,
  ShieldCheck,
  Clock,
  PhoneCall,
  MessageCircle,
  Mail,
} from "lucide-react";

const divisions = [
  {
    num: "01",
    title: "Omnichannel D2C & Clinic CX",
    badge: "WhatsApp, Voice & Social",
    desc: "Brand-trained support pods handling WhatsApp Business, live chat, Instagram DMs, inbound/outbound calls, D2C COD confirmations, NDR courier follow-ups, and clinic appointment bookings.",
    icon: Headphones,
    highlights: [
      "Cut D2C COD RTO losses by 25–40%",
      "Shopify / WooCommerce returns & tracking",
      "7-day bilingual (English & Hindi) desk",
    ],
    ctaSlug: "/services/customer-support-bpo",
  },
  {
    num: "02",
    title: "Tier-1 & Tier-2 Technical Support",
    badge: "Engineering-Backed",
    desc: "Tech-fluent agents who read JSON responses, inspect browser DevTools, debug Shopify themes & webhooks, and escalate clean reproducible Jira/Linear tickets—freeing your core developers.",
    icon: LifeBuoy,
    highlights: [
      "Zendesk, Intercom, Freshdesk & Crisp ops",
      "API, webhook & user onboarding handling",
      "80%+ independent Tier-1/Tier-2 resolution",
    ],
    ctaSlug: "/services/technical-support",
  },
  {
    num: "03",
    title: "White-Label & Overflow Pods",
    badge: "For Agencies & BPOs",
    desc: "Silent NDA-protected 1 to 5+ seat capacity that plugs straight into your client Slack, HubSpot, or dialer during ad-lead spikes, product launches, evenings, and international shifts.",
    icon: Users,
    highlights: [
      "Launch in 48 hrs with a 1-week pilot",
      "Zero long-term 25-seat lock-ins",
      "Dedicated SLA, FRT & daily CSAT reporting",
    ],
    ctaSlug: "/services/virtual-operations",
  },
];

const podTiers = [
  {
    name: "1-Week Pilot Pod",
    tag: "LOW-RISK TRIAL",
    seats: "1 Dedicated Agent",
    desc: "Ideal for D2C brands, clinics, or SaaS founders testing SOP fit before scaling.",
    features: [
      "48-hour brand & SOP training",
      "WhatsApp, Email, Chat or Voice",
      "Daily FRT & resolution logs",
      "Full mutual NDA protection",
    ],
    featured: false,
  },
  {
    name: "Growth CX Pod",
    tag: "MOST POPULAR",
    seats: "2 – 5 Dedicated Seats",
    desc: "Full 7-day coverage across orders, COD calling, retention nudges, or SaaS helpdesk.",
    features: [
      "7-day & extended shift coverage",
      "RTO reduction COD & NDR calling",
      "Tier-1 tech & CRM ticket tagging",
      "Dedicated QA & weekly CSAT audit",
    ],
    featured: true,
  },
  {
    name: "Enterprise 24/7 Desk",
    tag: "GLOBAL SHIFTS",
    seats: "5+ Managed Seats",
    desc: "Multi-timezone coverage (IST / US EST / UK GMT / UAE) with team lead oversight.",
    features: [
      "24/7 inbound/outbound & L2 queue",
      "White-label Slack & Jira workflows",
      "Backup bench for zero downtime",
      "Custom API/CRM integration support",
    ],
    featured: false,
  },
];

const toolsSupported = [
  "WhatsApp Business",
  "Zendesk",
  "Intercom",
  "Freshdesk",
  "Shopify",
  "HubSpot",
  "Zoho CRM",
  "Crisp Chat",
  "Exotel / Cloud Telephony",
  "Jira & Linear",
  "Google Workspace",
  "Slack",
];

export default function BpoPortalPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    seats: "1-Week Pilot (1 Seat)",
    channels: "WhatsApp + Voice + Email",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await submitContact({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: `BPO & CX Pod (${formData.seats})`,
        budget: formData.seats,
        timeline: "48-Hour Onboarding / 1-Week Pilot",
        message: `[BPO SUBDOMAIN PILOT] Channels: ${formData.channels}\nNotes: ${
          formData.message || "Interested in a 1-week BPO/CX support pilot."
        }`,
      });
      if (!res.success) throw new Error(res.error);
      setSubmitted(true);
      toast.success("Pilot brief received! Our CX lead will reach out in 2–4 hours.");
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to submit pilot brief.";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen halftone-canvas text-[#0A0A0C] selection:bg-[#0070F3] selection:text-white font-sans">
      <Navbar />

      {/* Dedicated BPO / CX Hero */}
      <section className="pt-36 sm:pt-44 pb-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1392px] mx-auto">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 mb-5">
            VERVE NOVA CX · MANAGED BPO &amp; TECH SUPPORT DIVISION
          </p>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-normal text-[#0A0A0C] leading-[0.96] tracking-[-0.04em] max-w-5xl mb-7">
            Dedicated{" "}
            <span className="inline-flex items-center justify-center px-6 sm:px-8 py-1 rounded-full bg-[#956AF8] text-white font-normal align-middle">
              support
            </span>{" "}
            pods built for <span className="text-[#0070F3]">scale.</span>
          </h1>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-2 mb-12">
            <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
              Launch 1–5+ seat omnichannel customer support (WhatsApp, Voice,
              Email, Social) and Tier-1/Tier-2 tech support pods under{" "}
              <strong className="text-[#0A0A0C]">
                Verve Nova Technologies (VNT)
              </strong>
              —with scoped 1-week paid pilots and zero rigid call-center lock-ins.
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://cx.vervenovatech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#0A0A0C] hover:bg-[#0070F3] text-white text-sm font-medium transition-colors"
              >
                <span className="nc-roll">
                  <span className="nc-roll-inner">
                    <span>Open CX Portal (vervenova.cx)</span>
                    <span>cx.vervenovatech.com</span>
                  </span>
                </span>
                <span className="w-8 h-8 rounded-full bg-white text-[#0A0A0C] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="#bpo-pilot"
                className="px-5 py-2.5 rounded-full bg-white border border-black/[0.1] hover:border-black/30 text-sm font-medium text-[#0A0A0C] transition-colors"
              >
                Scope Pilot Here
              </a>
            </div>
          </div>

          {/* Key Operational SLAs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { val: "1–5+ Seats", label: "Start Lean, Scale Anytime" },
              { val: "1-Week Pilot", label: "Scoped Trial Before Retainer" },
              { val: "Voice + Chat", label: "WhatsApp, Email & Tech L1/L2" },
              { val: "100% NDA", label: "MSME Verified (UDYAM)" },
            ].map((stat) => (
              <div
                key={stat.val}
                className="bg-white rounded-[24px] border border-black/[0.08] p-5 sm:p-6 shadow-xs"
              >
                <div className="font-display text-2xl sm:text-3xl font-medium text-[#0070F3] tracking-tight">
                  {stat.val}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 mt-1.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Core BPO & Tech Support Pillars */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 max-w-[1392px] mx-auto">
        <div className="mb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 mb-3">
            CORE POD CAPABILITIES
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-normal text-[#0A0A0C] tracking-[-0.03em]">
            What our CX &amp; support teams run.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {divisions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="bg-white rounded-[28px] border border-black/[0.08] p-7 sm:p-8 flex flex-col justify-between hover:border-[#0070F3]/40 hover:shadow-[0_24px_60px_-20px_rgba(10,10,12,0.12)] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-11 h-11 rounded-2xl bg-[#0A0A0C] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0070F3]/10 text-[#0070F3]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-medium text-[#0A0A0C] tracking-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-black/[0.06] mb-7">
                    {item.highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-start gap-2 text-xs text-zinc-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0070F3] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={item.ctaSlug}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0C] hover:text-[#0070F3] transition-colors pt-3 border-t border-black/[0.06]"
                >
                  <span>View full scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Seat & Pod Engagement Models */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-10 max-w-[1392px] mx-auto">
        <div className="mb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 mb-3">
            FLEXIBLE DEPLOYMENT MODELS
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-normal text-[#0A0A0C] tracking-[-0.03em]">
            Start with 1 seat. Scale without friction.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {podTiers.map((tier) => (
            <div
              key={tier.name}
              data-surface={tier.featured ? "dark" : undefined}
              className={`rounded-[32px] p-8 flex flex-col justify-between transition-all ${
                tier.featured
                  ? "bg-[#0A0A0C] text-white shadow-2xl"
                  : "bg-white border border-black/[0.08] text-[#0A0A0C]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${
                      tier.featured ? "text-[#60A5FA]" : "text-[#0070F3]"
                    }`}
                  >
                    {tier.tag}
                  </span>
                  <span
                    className={`font-mono text-[11px] px-3 py-1 rounded-full ${
                      tier.featured
                        ? "bg-white/10 text-zinc-200"
                        : "bg-zinc-100 text-zinc-700"
                    }`}
                  >
                    {tier.seats}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-medium tracking-tight mb-2">
                  {tier.name}
                </h3>
                <p
                  className={`text-sm leading-relaxed mb-6 ${
                    tier.featured ? "text-zinc-400" : "text-zinc-600"
                  }`}
                >
                  {tier.desc}
                </p>

                <div className="space-y-3 pt-5 border-t border-current/10 mb-8">
                  {tier.features.map((feat) => (
                    <div
                      key={feat}
                      className={`flex items-start gap-2.5 text-xs ${
                        tier.featured ? "text-zinc-200" : "text-zinc-700"
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          tier.featured ? "text-[#60A5FA]" : "text-[#0070F3]"
                        }`}
                      />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#bpo-pilot"
                className={`h-11 rounded-full text-xs font-medium flex items-center justify-center gap-2 transition-colors ${
                  tier.featured
                    ? "bg-white text-[#0A0A0C] hover:bg-[#0070F3] hover:text-white"
                    : "bg-[#0A0A0C] text-white hover:bg-[#0070F3]"
                }`}
              >
                <span>Request seat pricing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        {/* Supported Helpdesks & Channels */}
        <div className="mt-14 pt-10 border-t border-black/[0.08] text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 mb-5">
            Helpdesks, Dialers &amp; CRMs We Operate Daily
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {toolsSupported.map((tool) => (
              <span
                key={tool}
                className="px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] font-mono text-[10px] uppercase tracking-wider text-zinc-700"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Keyhole BPO Pilot Intake Band -> Seamless into Footer */}
      <section
        id="bpo-pilot"
        data-surface="dark"
        className="relative bg-[#070709] text-white mt-8"
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="hidden sm:block absolute -top-12 left-0 w-12 h-12 pointer-events-none z-30"
          aria-hidden="true"
        >
          <path d="M0,0 C0,26.51 21.49,48 48,48 H0 V0 Z" fill="#070709" />
        </svg>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="hidden sm:block absolute -top-12 right-0 w-12 h-12 pointer-events-none z-30"
          aria-hidden="true"
        >
          <path d="M48,0 C48,26.51 26.51,48 0,48 H48 V0 Z" fill="#070709" />
        </svg>

        <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-10 max-w-[1392px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                48-HOUR POD DEPLOYMENT
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.02]">
                Launch your{" "}
                <span className="text-[#0070F3]">1-week pilot</span> today.
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
                Share your seat count, channels, and shift timing. Operated by
                Verve Nova Technologies (Noida, MSME{" "}
                <span className="text-white font-mono">UDYAM-UP-10-0047070</span>
                ) under strict mutual NDA.
              </p>

              <div className="space-y-3 pt-2 text-xs text-zinc-300">
                <div className="flex items-center gap-3">
                  <PhoneCall className="w-4 h-4 text-[#0070F3]" />
                  <span>Direct Helpline: +91 7380663685</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Business &amp; Voice Onboarding</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#A78BFA]" />
                  <span>contact@vervenovatech.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Zero long-term lock-in contracts</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#60A5FA]" />
                  <span>2–4 Hour Response SLA</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-[32px] bg-[#161619] border border-white/10 p-10 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h3 className="font-display text-2xl font-medium">
                    BPO Pilot Brief Queued!
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto">
                    Our CX operations lead will reach out to{" "}
                    <strong className="text-white">{formData.email}</strong> within
                    2–4 hours with per-seat pricing and onboarding steps.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-white text-[#0A0A0C] text-xs font-medium hover:bg-[#0070F3] hover:text-white transition-colors cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-[32px] bg-[#161619] border border-white/10 p-7 sm:p-10 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5">
                        Name / Brand *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Founder / Brand Name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full h-12 px-4 rounded-2xl bg-[#070709] border border-white/15 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#0070F3]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@vervenovatech.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full h-12 px-4 rounded-2xl bg-[#070709] border border-white/15 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#0070F3]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXXXXXXX"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full h-12 px-4 rounded-2xl bg-[#070709] border border-white/15 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#0070F3]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5">
                        Seats Needed
                      </label>
                      <select
                        value={formData.seats}
                        onChange={(e) =>
                          setFormData({ ...formData, seats: e.target.value })
                        }
                        className="w-full h-12 px-4 rounded-2xl bg-[#070709] border border-white/15 text-sm text-white outline-none focus:border-[#0070F3]"
                      >
                        <option value="1-Week Pilot (1 Seat)">
                          1-Week Pilot (1 Seat)
                        </option>
                        <option value="Growth Pod (2–5 Seats)">
                          Growth Pod (2–5 Seats)
                        </option>
                        <option value="Enterprise Desk (5+ Seats)">
                          Enterprise Desk (5+ Seats)
                        </option>
                        <option value="White-Label Agency Overflow">
                          White-Label Agency Overflow
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5">
                      Primary Support Channels
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. WhatsApp + Inbound/Outbound Voice + Zendesk"
                      value={formData.channels}
                      onChange={(e) =>
                        setFormData({ ...formData, channels: e.target.value })
                      }
                      className="w-full h-12 px-4 rounded-2xl bg-[#070709] border border-white/15 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#0070F3]"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5">
                      Daily Volume &amp; Shift Timing
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us daily tickets/calls, language preference, or target shift hours..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full p-4 rounded-2xl bg-[#070709] border border-white/15 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-[#0070F3] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-13 rounded-full bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <span>
                      {isLoading
                        ? "Sending Pilot Request..."
                        : "Request 1-Week BPO Pilot"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ContactSection } from "@/components/contact-section";
import { submitContact } from "@/app/actions/contact";
import { toast } from "sonner";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

function ContactScopingForm() {
  const searchParams = useSearchParams();
  const initialService =
    searchParams.get("service") || "Custom Web / Mobile / AI Project";

  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: initialService,
    budget: "Flexible / Milestone",
    timeline: "2–4 Weeks",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await submitContact(formData);
      if (!res.success) throw new Error(res.error);
      setSubmitted(true);
      toast.success("Brief received! Our architect will reply in 2–4 hours.");
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to submit inquiry.";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-[#0A0A0C] text-white rounded-[32px] p-10 text-center flex flex-col items-center justify-center min-h-[420px] shadow-2xl">
        <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-5">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-medium mb-2">
          Project Brief Received
        </h3>
        <p className="text-sm text-zinc-400 max-w-md leading-relaxed mb-6">
          Thank you, {formData.name}. Our engineering team in Noida, Delhi NCR
          will respond to <strong className="text-white">{formData.email}</strong>{" "}
          within 2–4 business hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-6 py-2.5 rounded-full bg-white text-[#0A0A0C] text-xs font-medium hover:bg-[#0070F3] hover:text-white transition-colors cursor-pointer"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-[32px] border border-black/[0.08] shadow-[0_24px_60px_-20px_rgba(10,10,12,0.1)] p-7 sm:p-10 space-y-5"
    >
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/[0.06]">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0070F3]">
            PROJECT SCOPING BRIEF
          </span>
          <h2 className="font-display text-2xl font-medium text-[#0A0A0C] mt-1">
            Tell us what you&apos;re building
          </h2>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#EDEDED] font-mono text-[10px] font-bold uppercase tracking-wider text-[#0A0A0C]">
          2–4 Hr SLA
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1.5">
            Your Name *
          </label>
          <input
            type="text"
            required
            placeholder="Puneet / Founder Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full h-12 px-4 rounded-2xl bg-[#EDEDED]/60 border border-black/[0.08] text-sm text-[#0A0A0C] placeholder:text-zinc-400 focus:outline-none focus:border-[#0070F3]"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1.5">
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
            className="w-full h-12 px-4 rounded-2xl bg-[#EDEDED]/60 border border-black/[0.08] text-sm text-[#0A0A0C] placeholder:text-zinc-400 focus:outline-none focus:border-[#0070F3]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1.5">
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
            className="w-full h-12 px-4 rounded-2xl bg-[#EDEDED]/60 border border-black/[0.08] text-sm text-[#0A0A0C] placeholder:text-zinc-400 focus:outline-none focus:border-[#0070F3]"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1.5">
            Primary Service
          </label>
          <select
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
            className="w-full h-12 px-4 rounded-2xl bg-[#EDEDED]/60 border border-black/[0.08] text-sm text-[#0A0A0C] focus:outline-none focus:border-[#0070F3]"
          >
            <option value="Custom Web / Mobile / AI Project">
              Custom Web / Mobile / AI Project
            </option>
            <option value="web-applications">Web Application / SaaS</option>
            <option value="mobile-applications">
              Mobile App (Flutter / React Native)
            </option>
            <option value="ai-chatbots">Agentic AI &amp; RAG Systems</option>
            <option value="customer-support-bpo">
              Managed CX &amp; Support Pod (BPO)
            </option>
            <option value="enterprise-software">Custom CRM / ERP / POS</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1.5">
          Project Requirements *
        </label>
        <textarea
          rows={4}
          required
          placeholder="Share goals, target timeline, or reference product..."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full p-4 rounded-2xl bg-[#EDEDED]/60 border border-black/[0.08] text-sm text-[#0A0A0C] placeholder:text-zinc-400 focus:outline-none focus:border-[#0070F3] resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full h-13 rounded-full bg-[#0A0A0C] hover:bg-[#0070F3] text-white text-sm font-medium inline-flex items-center justify-center gap-3 transition-colors cursor-pointer disabled:opacity-60"
      >
        <span>
          {isLoading ? "Submitting Roadmap Brief..." : "Request Technical Roadmap"}
        </span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}

export default function ContactPage() {
  const contactDetails = [
    {
      label: "Official Email",
      val: "contact@vervenovatech.com",
      subtext: "Guaranteed executive response within 2–4 hours",
      icon: Mail,
      link: "mailto:contact@vervenovatech.com",
    },
    {
      label: "Direct Phone & WhatsApp",
      val: "+91 7380663685",
      subtext: "Mon – Sat (9:30 AM – 7:00 PM IST) · Instant Chat",
      icon: Phone,
      link: "https://wa.me/917380663685?text=Hi%20Verve%20Nova%20Team%2C%20I%20would%20like%20to%20discuss%20a%20new%20software%20project.",
    },
    {
      label: "Base Location",
      val: "Noida, Delhi NCR",
      subtext: "Remote-First India · MSME: UDYAM-UP-10-0047070",
      icon: MapPin,
      link: "https://maps.google.com/?q=Noida+Uttar+Pradesh+India",
    },
  ];

  return (
    <main className="min-h-screen halftone-canvas text-[#0A0A0C] selection:bg-[#0070F3] selection:text-white font-sans">
      <Navbar />

      {/* Editorial Halftone Hero + 12-Col Channels & Brief Form */}
      <section className="pt-36 sm:pt-44 pb-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1392px] mx-auto">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 mb-5">
            START YOUR ENGINEERING JOURNEY
          </p>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-normal text-[#0A0A0C] leading-[0.96] tracking-[-0.04em] max-w-5xl mb-7">
            Connect with our{" "}
            <span className="inline-flex items-center justify-center px-6 sm:px-8 py-1 rounded-full bg-[#7C3AED] text-white font-medium align-middle">
              architects
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed mb-14">
            Whether you have an early-stage product vision, an RFP for custom
            enterprise software, or a legacy platform to scale—let&apos;s map
            your roadmap.
          </p>

          {/* 12-Column Split: Left Channels & SLAs | Right Scoping Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              {contactDetails.map((item) => (
                <a
                  key={item.label}
                  href={item.link}
                  target={item.link.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="p-6 rounded-[28px] bg-white border border-black/[0.08] hover:border-[#0070F3]/50 hover:shadow-lg transition-all flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#0A0A0C] text-white group-hover:bg-[#0070F3] flex items-center justify-center shrink-0 transition-colors">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 block">
                      {item.label}
                    </span>
                    <div className="font-display text-base sm:text-lg font-medium text-[#0A0A0C] group-hover:text-[#0070F3] transition-colors mt-0.5 break-words">
                      {item.val}
                    </div>
                    <p className="text-xs text-zinc-500 mt-1">{item.subtext}</p>
                  </div>
                </a>
              ))}

              {/* Direct Department Desks */}
              <div className="p-6 rounded-[28px] bg-white border border-black/[0.08] space-y-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 block">
                  Direct Department Desks
                </span>
                <div className="divide-y divide-black/[0.06]">
                  {[
                    { role: "Project Sales", email: "sales@vervenovatech.com" },
                    { role: "CX & BPO Pods", email: "cx@vervenovatech.com" },
                    { role: "Client Support", email: "support@vervenovatech.com" },
                    { role: "Careers & Hiring", email: "careers@vervenovatech.com" },
                    { role: "Founder Office", email: "founder@vervenovatech.com" },
                  ].map((item) => (
                    <a
                      key={item.email}
                      href={`mailto:${item.email}`}
                      className="flex items-center justify-between gap-2 py-2.5 text-xs hover:text-[#0070F3] transition-colors"
                    >
                      <span className="text-zinc-500">{item.role}</span>
                      <span className="font-medium text-[#0A0A0C]">
                        {item.email}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* SLA Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-2">
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/80 border border-black/[0.06]">
                  <Clock className="w-4 h-4 text-[#0070F3] shrink-0" />
                  <span className="text-xs text-zinc-700">
                    <strong className="text-[#0A0A0C]">2–4 Hour SLA:</strong>{" "}
                    Direct engineering reply
                  </span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/80 border border-black/[0.06]">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs text-zinc-700">
                    <strong className="text-[#0A0A0C]">100% Mutual NDA:</strong>{" "}
                    Full IP safeguard before kickoff
                  </span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/80 border border-black/[0.06]">
                  <MessageSquare className="w-4 h-4 text-[#7C3AED] shrink-0" />
                  <span className="text-xs text-zinc-700">
                    <strong className="text-[#0A0A0C]">
                      30-Min Scoping Call:
                    </strong>{" "}
                    Architecture &amp; milestone estimate
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-white rounded-[32px] p-10 border border-black/[0.08] min-h-[420px]" />
                }
              >
                <ContactScopingForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Orbital Keyhole Quick-Drop Collage -> Seamless into Footer */}
      <ContactSection />

      <Footer />
    </main>
  );
}

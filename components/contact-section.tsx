"use client";

import { useState } from "react";
import { submitContact } from "@/app/actions/contact";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { toast } from "sonner";

interface OrbitTechItem {
  name: string;
  role: string;
  ring: "outer" | "inner";
  hoverAccent: string;
  icon: React.ReactNode;
}

const OUTER_RING_STACK: OrbitTechItem[] = [
  {
    name: "Next.js",
    role: "Web Platforms",
    ring: "outer",
    hoverAccent: "hover:border-white hover:shadow-[0_0_24px_rgba(255,255,255,0.28)]",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="12" fill="white" />
        <path
          d="M10 19V9L19.5 21.5M18 9V15.5"
          stroke="#0B0B0E"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    role: "Type-Safe Stack",
    ring: "outer",
    hoverAccent: "hover:border-[#3178C6] hover:shadow-[0_0_24px_rgba(49,120,198,0.45)]",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <path
          d="M6.5 11H12.5M9.5 11V18M18 11.5C16.8 10.8 14.5 11 14.5 12.6C14.5 14.2 18.2 14.2 18.2 16.2C18.2 18 15.5 18.2 14 17.4"
          stroke="white"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    role: "Design Systems",
    ring: "outer",
    hoverAccent: "hover:border-[#38BDF8] hover:shadow-[0_0_24px_rgba(56,189,248,0.4)]",
    icon: (
      <svg width="28" height="18" viewBox="0 0 24 16" fill="#38BDF8">
        <path d="M12 0C8.8 0 6.8 1.6 6 4.8C7.2 3.2 8.6 2.6 10.2 3C11.1 3.2 11.7 3.9 12.4 4.6C13.5 5.7 14.8 7 17.6 7C20.8 7 22.8 5.4 23.6 2.2C22.4 3.8 21 4.4 19.4 4C18.5 3.8 17.9 3.1 17.2 2.4C16.1 1.3 14.8 0 12 0ZM6 7C2.8 7 0.8 8.6 0 11.8C1.2 10.2 2.6 9.6 4.2 10C5.1 10.2 5.7 10.9 6.4 11.6C7.5 12.7 8.8 14 11.6 14C14.8 14 16.8 12.4 17.6 9.2C16.4 10.8 15 11.4 13.4 11C12.5 10.8 11.9 10.1 11.2 9.4C10.1 8.3 8.8 7 6 7Z" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    role: "Backend APIs",
    ring: "outer",
    hoverAccent: "hover:border-emerald-400 hover:shadow-[0_0_24px_rgba(52,211,153,0.4)]",
    icon: (
      <svg width="26" height="28" viewBox="0 0 24 26" fill="none">
        <polygon
          points="12,1.5 22,7.2 22,18.8 12,24.5 2,18.8 2,7.2"
          stroke="#34D399"
          strokeWidth="1.9"
          fill="#34D399"
          fillOpacity="0.12"
        />
        <circle cx="12" cy="13" r="4" fill="#34D399" />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    role: "Relational DB",
    ring: "outer",
    hoverAccent: "hover:border-[#60A5FA] hover:shadow-[0_0_24px_rgba(96,165,250,0.45)]",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="1.8">
        <ellipse cx="12" cy="6" rx="8" ry="3.5" fill="#60A5FA" fillOpacity="0.15" />
        <path d="M4 6v12c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V6" />
        <path d="M4 12c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5" />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    role: "Document DB",
    ring: "outer",
    hoverAccent: "hover:border-emerald-400 hover:shadow-[0_0_24px_rgba(16,185,129,0.4)]",
    icon: (
      <svg width="18" height="28" viewBox="0 0 16 24" fill="none">
        <path
          d="M8 1C8 1 2 7.5 2 13.5C2 18.2 5.5 21 8 23C10.5 21 14 18.2 14 13.5C14 7.5 8 1 8 1Z"
          fill="#10B981"
        />
        <line x1="8" y1="6.5" x2="8" y2="23" stroke="#ECFDF5" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    name: "Docker",
    role: "Containers",
    ring: "outer",
    hoverAccent: "hover:border-[#0070F3] hover:shadow-[0_0_24px_rgba(0,112,243,0.45)]",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="9" width="3.5" height="3" fill="#38BDF8" />
        <rect x="8.5" y="9" width="3.5" height="3" fill="#38BDF8" />
        <rect x="13" y="9" width="3.5" height="3" fill="#38BDF8" />
        <rect x="8.5" y="5" width="3.5" height="3" fill="#38BDF8" />
        <rect x="13" y="5" width="3.5" height="3" fill="#38BDF8" />
        <path
          d="M2 14C2.5 18.5 6.5 20.5 12 20.5C17.5 20.5 21.5 17 22 13.5C20 13.5 18.5 14 17.5 13H2V14Z"
          fill="#0070F3"
        />
      </svg>
    ),
  },
  {
    name: "Kubernetes",
    role: "Orchestration",
    ring: "outer",
    hoverAccent: "hover:border-[#3B82F6] hover:shadow-[0_0_24px_rgba(59,130,246,0.45)]",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="1.8">
        <polygon points="12,2 21,7.5 21,16.5 12,22 3,16.5 3,7.5" fill="#3B82F6" fillOpacity="0.12" />
        <circle cx="12" cy="12" r="3" />
        <line x1="12" y1="2" x2="12" y2="9" />
        <line x1="20" y1="16" x2="14.5" y2="13.5" />
        <line x1="4" y1="16" x2="9.5" y2="13.5" />
      </svg>
    ),
  },
  {
    name: "AWS Cloud",
    role: "Infrastructure",
    ring: "outer",
    hoverAccent: "hover:border-amber-400 hover:shadow-[0_0_24px_rgba(251,191,36,0.4)]",
    icon: (
      <svg width="30" height="22" viewBox="0 0 28 20" fill="none">
        <path
          d="M7.5 14C4.5 14 2.5 12 2.5 9.2C2.5 6.8 4.2 5 6.5 4.7C7.4 2.2 9.8 0.5 12.6 0.5C16.2 0.5 19.1 3.3 19.3 6.8C22 7.1 24 9.2 24 11.7C24 14.3 21.8 14 19 14"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M4 16.5C9.5 19.2 17.5 19.2 23 16.5" stroke="#FBBF24" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Cloudflare & VAPT",
    role: "Security",
    ring: "outer",
    hoverAccent: "hover:border-orange-400 hover:shadow-[0_0_24px_rgba(251,146,60,0.4)]",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L4 5.5V11.5C4 16.7 7.4 21.4 12 22.8C16.6 21.4 20 16.7 20 11.5V5.5L12 2Z"
          stroke="#FB923C"
          strokeWidth="1.8"
          fill="#FB923C"
          fillOpacity="0.12"
        />
        <path d="M9 12L11 14L15.5 9.5" stroke="white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Figma",
    role: "UI/UX Systems",
    ring: "outer",
    hoverAccent: "hover:border-[#A78BFA] hover:shadow-[0_0_24px_rgba(167,139,250,0.4)]",
    icon: (
      <svg width="20" height="28" viewBox="0 0 24 36" fill="none">
        <path d="M6 0H12V12H6C2.7 12 0 9.3 0 6C0 2.7 2.7 0 6 0Z" fill="#F24E1E" />
        <path d="M12 0H18C21.3 0 24 2.7 24 6C24 9.3 21.3 12 18 12H12V0Z" fill="#FF7262" />
        <path d="M6 12H12V24H6C2.7 24 0 21.3 0 18C0 14.7 2.7 12 6 12Z" fill="#A259FF" />
        <circle cx="18" cy="18" r="6" fill="#1ABCFE" />
        <path d="M6 24H12V30C12 33.3 9.3 36 6 36C2.7 36 0 33.3 0 30C0 26.7 2.7 24 6 24Z" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    name: "GraphQL",
    role: "Typed APIs",
    ring: "outer",
    hoverAccent: "hover:border-pink-400 hover:shadow-[0_0_24px_rgba(244,114,182,0.4)]",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F472B6" strokeWidth="1.6">
        <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
        <polygon points="12,3 20,16.5 4,16.5" />
        <circle cx="12" cy="3" r="1.4" fill="#F472B6" />
        <circle cx="20" cy="7.5" r="1.4" fill="#F472B6" />
        <circle cx="20" cy="16.5" r="1.4" fill="#F472B6" />
        <circle cx="12" cy="21" r="1.4" fill="#F472B6" />
        <circle cx="4" cy="16.5" r="1.4" fill="#F472B6" />
        <circle cx="4" cy="7.5" r="1.4" fill="#F472B6" />
      </svg>
    ),
  },
];

const INNER_RING_STACK: OrbitTechItem[] = [
  {
    name: "React & React Native",
    role: "Web & Mobile",
    ring: "inner",
    hoverAccent: "hover:border-[#38BDF8] hover:shadow-[0_0_24px_rgba(56,189,248,0.45)]",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="1.6">
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="2" fill="#38BDF8" />
      </svg>
    ),
  },
  {
    name: "Flutter",
    role: "iOS & Android",
    ring: "inner",
    hoverAccent: "hover:border-[#38BDF8] hover:shadow-[0_0_24px_rgba(56,189,248,0.45)]",
    icon: (
      <svg width="22" height="26" viewBox="0 0 24 28" fill="none">
        <path d="M14 2L3 13L6.5 16.5L21 2H14Z" fill="#38BDF8" />
        <path d="M14 14L8 20L14 26H21L15 20L21 14H14Z" fill="#0070F3" />
      </svg>
    ),
  },
  {
    name: "Python",
    role: "AI & Data",
    ring: "inner",
    hoverAccent: "hover:border-amber-400 hover:shadow-[0_0_24px_rgba(251,191,36,0.4)]",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C8.5 2 8.8 3.6 8.8 3.6V6.4H15.4V7.4H6.5C6.5 7.4 3 7 3 11.8C3 16.6 6 16.4 6 16.4H8V14C8 14 7.8 11 11 11H14.5C14.5 11 16.5 11 16.5 9V5.4C16.5 5.4 16.8 2 12 2Z"
          fill="#38BDF8"
        />
        <path
          d="M12 22C15.5 22 15.2 20.4 15.2 20.4V17.6H8.6V16.6H17.5C17.5 16.6 21 17 21 12.2C21 7.4 18 7.6 18 7.6H16V10C16 10 16.2 13 13 13H9.5C9.5 13 7.5 13 7.5 15V18.6C7.5 18.6 7.2 22 12 22Z"
          fill="#FBBF24"
        />
      </svg>
    ),
  },
  {
    name: "FastAPI",
    role: "High-Speed APIs",
    ring: "inner",
    hoverAccent: "hover:border-teal-400 hover:shadow-[0_0_24px_rgba(45,212,191,0.4)]",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#0D9488" />
        <path d="M13 4L7 13H12L11 20L17 11H12L13 4Z" fill="white" />
      </svg>
    ),
  },
  {
    name: "OpenAI & Agentic AI",
    role: "LLMs & RAG",
    ring: "inner",
    hoverAccent: "hover:border-[#A78BFA] hover:shadow-[0_0_24px_rgba(167,139,250,0.45)]",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a4.5 4.5 0 0 1 3.9 6.7L19 11.5A4.5 4.5 0 0 1 16 19.3l-1.9-1.1" />
        <path d="M12 21a4.5 4.5 0 0 1-3.9-6.7L5 12.5A4.5 4.5 0 0 1 8 4.7l1.9 1.1" />
        <circle cx="12" cy="12" r="2.6" stroke="#A78BFA" fill="#A78BFA" fillOpacity="0.25" />
      </svg>
    ),
  },
  {
    name: "Three.js & WebGL",
    role: "3D Experiences",
    ring: "inner",
    hoverAccent: "hover:border-white hover:shadow-[0_0_24px_rgba(255,255,255,0.28)]",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6">
        <polygon points="12,2 22,20 2,20" />
        <polygon points="12,8 17,17 7,17" />
        <polygon points="12,14 14.5,18.5 9.5,18.5" />
      </svg>
    ),
  },
  {
    name: "Redis",
    role: "Realtime Cache",
    ring: "inner",
    hoverAccent: "hover:border-rose-400 hover:shadow-[0_0_24px_rgba(251,113,133,0.4)]",
    icon: (
      <svg width="26" height="24" viewBox="0 0 24 22" fill="none">
        <polygon points="12,2 22,7 12,12 2,7" fill="#F43F5E" />
        <polyline points="2,11 12,16 22,11" stroke="#FB7185" strokeWidth="1.9" strokeLinecap="round" />
        <polyline points="2,15 12,20 22,15" stroke="#FDA4AF" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Swift & iOS",
    role: "Native Mobile",
    ring: "inner",
    hoverAccent: "hover:border-orange-400 hover:shadow-[0_0_24px_rgba(251,146,60,0.4)]",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#F97316" />
        <path
          d="M16.5 14.5C17.2 12.2 16 9.2 13.5 7C14.3 9 14.2 11 12.8 12.2C10.8 10.6 8.5 8.5 7 6.8C8.3 9.2 10 11.3 11.4 12.8C9.2 11.9 7.2 10.5 6 9C7.5 11.9 10.3 14.5 13.6 15.6C12.2 16.5 10.1 16.8 8 16C10.3 18.2 14.5 18.5 17 16.8C17.4 16.5 18 17 18.5 17.5C18.5 16.3 17.6 15.1 16.5 14.5Z"
          fill="white"
        />
      </svg>
    ),
  },
];

function polarPercent(index: number, total: number) {
  const rad = (index / total) * Math.PI * 2;
  const left = 50 + Math.cos(rad) * 50;
  const top = 50 + Math.sin(rad) * 50;
  return {
    left: `${left.toFixed(2)}%`,
    top: `${top.toFixed(2)}%`,
  };
}

export function ContactSection() {
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsLoading(true);

    try {
      const result = await submitContact({
        name: "Website Drop Inquiry",
        email,
        phone: "Not provided",
        service: "Custom Web / Mobile / AI Project",
        budget: "To be discussed",
        timeline: "ASAP",
        message: `Homepage project roadmap request submitted by ${email}`,
      });

      if (!result.success) throw new Error(result.error);
      setSubmitted(true);
      toast.success("Roadmap request received! We'll reply within 2–4 hours.");
    } catch (error: unknown) {
      const msg =
        error instanceof Error ? error.message : "Failed to send inquiry.";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-surface="dark"
      className="relative bg-[#070709] text-white"
    >
      {/* Left & Right Sculpted Bottom-Rounded Fillets curving cleanly out of light section above */}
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

      {/* Top-Center Hanging Halftone Keyhole Cutout + Circular Black Medallion (Exact NiceCrate) */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[236px] h-[116px] pointer-events-none select-none z-30 flex items-start justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 236 116" fill="none" className="w-full h-full">
          <defs>
            <pattern
              id="keyhole-halftone"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <rect width="8" height="8" fill="#EDEDEB" />
              <circle cx="2" cy="2" r="0.85" fill="#DCDCD9" />
            </pattern>
          </defs>
          <path
            d="M0,0 H236 C202,0 184,18 176,48 C168,78 148,108 118,108 C88,108 68,78 60,48 C52,18 34,0 0,0 Z"
            fill="url(#keyhole-halftone)"
          />
        </svg>
        <div className="absolute top-[14px] w-[84px] h-[84px] rounded-full bg-[#0A0A0C] flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.45)] border border-white/10">
          <img
            src="/vnt-logo.png"
            alt="Verve Nova Technologies"
            className="w-10 h-10 object-contain"
          />
        </div>
      </div>

      {/* Inner Orbital Wrapper */}
      <div className="relative overflow-hidden pt-44 sm:pt-48 pb-32 sm:pb-44">
      {/* Subtle Ambient Blue/Violet Core Glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full bg-[radial-gradient(circle,rgba(0,112,243,0.12)_0%,rgba(124,58,237,0.06)_45%,transparent_72%)] pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Orbital Canvas */}
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="orbit-pause-zone relative min-h-[760px] sm:min-h-[840px] flex flex-col justify-center">
          {/* ─── OUTER ROTATING PLANETARY RING (12 Core Service Tech Logos) ─── */}
          <div
            className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] h-[920px] lg:w-[1060px] lg:h-[1060px] z-10 pointer-events-none"
            aria-hidden="true"
          >
            <div className="orbit-ring-cw relative w-full h-full rounded-full border border-white/[0.11] shadow-[inset_0_0_80px_rgba(0,112,243,0.03)]">
              {/* Subtle orbital track dot accent */}
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#0070F3] shadow-[0_0_12px_#0070F3]" />
              {OUTER_RING_STACK.map((tile, idx) => {
                const pos = polarPercent(idx, OUTER_RING_STACK.length);
                return (
                  <div
                    key={tile.name}
                    style={{ left: pos.left, top: pos.top }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                  >
                    <div
                      title={`${tile.name} · ${tile.role}`}
                      aria-label={tile.name}
                      className={`orbit-counter group relative w-16 h-16 rounded-[18px] bg-gradient-to-b from-[#17171D] to-[#0B0B0E] border border-white/[0.14] shadow-[0_12px_32px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center justify-center transition-all duration-300 hover:scale-115 ${tile.hoverAccent}`}
                    >
                      {tile.icon}
                      <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-8 px-2.5 py-1 rounded-md bg-black/95 border border-white/15 font-mono text-[9px] text-white whitespace-nowrap shadow-xl z-50">
                        {tile.name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ─── INNER COUNTER-ROTATING ORBITAL RING (8 Mobile, AI & Realtime Logos) ─── */}
          <div
            className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] lg:w-[660px] lg:h-[660px] z-10 pointer-events-none"
            aria-hidden="true"
          >
            <div className="orbit-ring-ccw relative w-full h-full rounded-full border border-white/[0.12]">
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#7C3AED] shadow-[0_0_12px_#7C3AED]" />
              {INNER_RING_STACK.map((tile, idx) => {
                const pos = polarPercent(idx, INNER_RING_STACK.length);
                return (
                  <div
                    key={tile.name}
                    style={{ left: pos.left, top: pos.top }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                  >
                    <div
                      title={`${tile.name} · ${tile.role}`}
                      aria-label={tile.name}
                      className={`orbit-counter group relative w-14 h-14 lg:w-16 lg:h-16 rounded-[18px] bg-gradient-to-b from-[#17171D] to-[#0B0B0E] border border-white/[0.14] shadow-[0_12px_32px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center justify-center transition-all duration-300 hover:scale-115 ${tile.hoverAccent}`}
                    >
                      {tile.icon}
                      <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-8 px-2.5 py-1 rounded-md bg-black/95 border border-white/15 font-mono text-[9px] text-white whitespace-nowrap shadow-xl z-50">
                        {tile.name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Decorative Cubic Bezier Vector Handle SVG */}
          <svg
            width="135"
            height="95"
            viewBox="0 0 150 110"
            fill="none"
            className="hidden lg:block absolute right-[18%] bottom-[16%] pointer-events-none opacity-65 z-10"
            aria-hidden="true"
          >
            <path
              d="M18 92 C60 90, 92 40, 134 22"
              stroke="white"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <line
              x1="18"
              y1="92"
              x2="64"
              y2="92"
              stroke="white"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <line
              x1="94"
              y1="22"
              x2="134"
              y2="22"
              stroke="white"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <rect
              x="14"
              y="88"
              width="8"
              height="8"
              stroke="white"
              strokeWidth="1.4"
              fill="#070709"
            />
            <circle
              cx="66"
              cy="92"
              r="3"
              stroke="white"
              strokeOpacity="0.55"
              fill="#070709"
            />
            <circle
              cx="92"
              cy="22"
              r="3"
              stroke="white"
              strokeOpacity="0.55"
              fill="#070709"
            />
            <rect
              x="130"
              y="18"
              width="8"
              height="8"
              fill="#7C3AED"
              stroke="white"
              strokeWidth="1"
            />
          </svg>

          {/* ─── MAIN COLLAGE (Elevated at z-20 so glass cards smoothly refract orbiting tech logos) ─── */}
          <div className="relative z-20 pt-8 pointer-events-none">
            {/* Headline ("Fresh Builds & / Tech Stack") */}
            <div className="max-w-xl mb-10 sm:mb-12 lg:ml-[5%]">
              <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-normal text-white leading-[1.02] tracking-[-0.03em] [text-shadow:0_6px_30px_rgba(7,7,9,0.95)]">
                Fresh <span className="text-[#0070F3]">Builds</span>{" "}
                <span className="font-light">&amp;</span>
                <br />
                Tech Stack
              </h2>
            </div>

            {/* Mobile/Tablet Clean Logo Grid (all 20 logos neatly displayed on < md screens) */}
            <div className="grid grid-cols-5 gap-2.5 md:hidden mb-8 pointer-events-auto">
              {[...OUTER_RING_STACK, ...INNER_RING_STACK].map((tile) => (
                <div
                  key={tile.name}
                  title={`${tile.name} · ${tile.role}`}
                  className="aspect-square rounded-2xl bg-gradient-to-b from-[#17171D] to-[#0B0B0E] border border-white/[0.14] flex items-center justify-center shadow-lg"
                >
                  {tile.icon}
                </div>
              ))}
            </div>

            {/* Collage Cards Row */}
            <div className="relative flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
              {/* LEFT: Tilted Notched Verve Aura Card + Frosted Email-Only Pill Card + Aa Swatch */}
              <div className="relative w-full max-w-[490px] lg:ml-[4%] pt-2 pointer-events-auto">
                <div
                  className="hidden sm:block w-[320px] h-[360px] -rotate-6 drop-shadow-2xl"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 320 360" fill="none" className="w-full h-full">
                    <defs>
                      <linearGradient
                        id="verve-aura-grad"
                        x1="0"
                        y1="0"
                        x2="320"
                        y2="360"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#DDD6FE" />
                        <stop offset="45%" stopColor="#93C5FD" />
                        <stop offset="100%" stopColor="#3B82F6" />
                      </linearGradient>
                      <radialGradient
                        id="verve-aura-glow"
                        cx="52%"
                        cy="48%"
                        r="48%"
                      >
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                        <stop offset="45%" stopColor="#7C3AED" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#0070F3" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M28,0 H292 C307.46,0 320,12.54 320,28 V332 C320,347.46 307.46,360 292,360 H28 C12.54,360 0,347.46 0,332 V276 C0,264 14,256 26,250 C40,242 44,218 26,208 C14,202 0,194 0,180 V120 C0,108 14,102 26,96 C40,88 42,66 26,56 C14,48 0,40 0,28 C0,12.54 12.54,0 28,0 Z"
                      fill="url(#verve-aura-grad)"
                    />
                    <path
                      d="M28,0 H292 C307.46,0 320,12.54 320,28 V332 C320,347.46 307.46,360 292,360 H28 C12.54,360 0,347.46 0,332 V276 C0,264 14,256 26,250 C40,242 44,218 26,208 C14,202 0,194 0,180 V120 C0,108 14,102 26,96 C40,88 42,66 26,56 C14,48 0,40 0,28 C0,12.54 12.54,0 28,0 Z"
                      fill="url(#verve-aura-glow)"
                    />
                  </svg>
                </div>

                {/* Overlapping Frosted Glass Email-Only Pill Card */}
                <div className="sm:absolute sm:top-[16%] sm:left-[18%] w-full sm:w-[405px] rounded-[26px] bg-black/50 backdrop-blur-2xl border border-white/15 p-6 shadow-2xl z-20">
                  {submitted ? (
                    <div className="py-5 text-center space-y-2.5">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                      <div className="font-display text-lg font-medium text-white">
                        Roadmap queued for {email}
                      </div>
                      <p className="text-xs text-zinc-400">
                        Our Noida engineering team will reply within 2–4 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-2.5">
                      <div className="font-display text-[17px] font-medium text-white">
                        Start a project with us
                      </div>
                      <p className="text-[12px] text-white/75 leading-relaxed">
                        One short email to get a technical roadmap, stack
                        architecture, and milestone estimate. Zero fluff.
                      </p>

                      <div className="flex items-center gap-2 bg-black/35 border border-white/15 rounded-full p-1.5 pl-4 mt-4">
                        <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                        <input
                          type="email"
                          required
                          placeholder="name@vervenovatech.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-400 outline-none min-w-0"
                        />
                        <button
                          type="submit"
                          disabled={isLoading}
                          aria-label="Submit email"
                          className="w-9 h-9 rounded-full bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {/* Overlapping "Aa" Type & Color Swatch Card */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-10 sm:right-0 w-[225px] rounded-2xl bg-[#101014]/90 backdrop-blur-xl border border-white/12 p-4 shadow-2xl z-30">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-3xl font-medium text-white leading-none">
                      Aa
                    </span>
                    <div className="text-right font-mono text-[9px] text-zinc-400 leading-tight">
                      <div className="text-zinc-200">Geist Sans</div>
                      <div>medium · 64 / 72</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-[#0A0A0C] border border-white/30" />
                      <span className="w-3 h-3 rounded-full bg-zinc-600" />
                      <span className="w-3 h-3 rounded-full bg-white" />
                      <span className="w-3 h-3 rounded-full bg-[#0070F3]" />
                    </div>
                    <span className="font-mono text-[9px] text-zinc-400">
                      #0070F3
                    </span>
                  </div>
                </div>
              </div>

              {/* RIGHT: Huge Double-Notched Emerald-Teal Card with Bold White Organic Mark */}
              <div className="relative w-full max-w-[460px] lg:mr-[2%] lg:-mt-20">
                <div className="w-full h-[380px] sm:h-[430px] rotate-3 drop-shadow-2xl relative">
                  <svg
                    viewBox="0 0 440 420"
                    fill="none"
                    className="w-full h-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id="teal-card-grad"
                        x1="0"
                        y1="0"
                        x2="440"
                        y2="420"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#04554E" />
                        <stop offset="60%" stopColor="#075E57" />
                        <stop offset="100%" stopColor="#033F3A" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M70,0 H314 C330,0 342,12 342,28 V38 C342,50 352,60 364,60 H406 C424.78,60 440,75.22 440,94 V384 C440,403.88 423.88,420 404,420 H70 C50.12,420 34,403.88 34,384 V348 C34,332 16,324 16,304 C16,286 34,278 34,262 V36 C34,16.12 50.12,0 70,0 Z"
                      fill="url(#teal-card-grad)"
                    />
                    <g fill="white" transform="translate(232 215)">
                      <path d="M-8,-18 C-16,-78 -36,-116 -50,-116 C-62,-116 -46,-60 -18,-10 C-74,-52 -118,-74 -126,-62 C-134,-50 -80,-24 -22,4 C-78,2 -114,12 -114,24 C-114,36 -74,26 -16,18 C-62,68 -86,120 -72,128 C-58,136 -28,82 -2,26 C8,76 24,116 38,112 C52,108 30,58 14,18 C64,46 110,64 118,50 C126,36 74,10 20,-4 C74,-12 114,-24 112,-36 C110,-48 68,-34 16,-18 C48,-66 64,-114 48,-120 C32,-126 14,-74 -8,-18 Z" />
                      <circle cx="0" cy="0" r="32" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* Bottom-Left Tiny Mono Caption */}
            <div className="mt-16 lg:mt-20 lg:ml-[5%] font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 leading-relaxed">
              NO SPAM,
              <br />
              ONLY ROADMAPS
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

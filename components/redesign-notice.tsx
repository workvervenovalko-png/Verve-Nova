"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, Sparkles, X } from "lucide-react";

// Active for 1 week from redesign launch (2026-12-12 -> 2026-12-19 23:59:59 IST)
const LAUNCH_END_MS = new Date("2026-12-19T23:59:59+05:30").getTime();
const DISMISS_KEY = "vn_redesign_notice_dismissed_v1";

export function RedesignNotice() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const isExcluded =
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/ca-dashboard") ||
    pathname?.startsWith("/assessment");

  useEffect(() => {
    if (isExcluded || typeof window === "undefined") return;
    if (Date.now() > LAUNCH_END_MS) return;

    try {
      if (window.sessionStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      // Ignore storage access errors in restricted modes
    }

    const timer = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(timer);
  }, [isExcluded]);

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
  };

  if (!visible || isExcluded) return null;

  return (
    <aside
      role="status"
      aria-label="Website redesign announcement"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-5 sm:left-5 sm:w-[348px] z-[95] rounded-[22px] bg-[#0A0A0C]/95 text-white border border-white/15 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.45)] p-4 sm:p-5 animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Close notice"
        className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0070F3]/20 border border-[#0070F3]/40 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#60A5FA] mb-2.5">
        <Sparkles className="w-3 h-3" />
        <span>New Look · Verve Nova</span>
      </div>

      <h3 className="font-display text-base font-medium text-white tracking-tight pr-6">
        Yes, you&apos;re on Verve Nova!
      </h3>

      <p className="text-xs text-zinc-300 leading-relaxed mt-1.5">
        We&apos;ve redesigned our website with a fresh look and faster
        experience. Same Noida engineering team, MSME registered
        (<span className="text-white font-mono">UDYAM-UP-10-0047070</span>).
      </p>

      <div className="flex items-center gap-2.5 mt-4">
        <button
          type="button"
          onClick={dismiss}
          className="px-4 py-1.5 rounded-full bg-white hover:bg-[#0070F3] text-[#0A0A0C] hover:text-white text-xs font-medium transition-colors cursor-pointer"
        >
          Got it
        </button>
        <Link
          href="/registry"
          onClick={dismiss}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 hover:border-white/35 text-xs text-zinc-200 hover:text-white transition-colors"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Verify Registry</span>
        </Link>
      </div>
    </aside>
  );
}

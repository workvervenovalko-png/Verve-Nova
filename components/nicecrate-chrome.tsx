"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useAmbient } from "./ambient-context";

/**
 * NiceCrate-inspired global kinetic chrome:
 * Collaborative "You" cursor badge that adapts between Verve Blue (light) and Verve Violet (dark)
 */
export function NiceCrateChrome() {
  const { focusMode } = useAmbient();
  const pathname = usePathname();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(false);

  const isAdminRoute =
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/ca-dashboard") ||
    pathname?.startsWith("/assessment");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setIsPointerFine(true);

    let mouseX = -100;
    let mouseY = -100;
    let currX = -100;
    let currY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = document.elementFromPoint(e.clientX, e.clientY);
      const darkParent = target?.closest('[data-surface="dark"]');
      setOnDark(Boolean(darkParent));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const loop = () => {
      currX += (mouseX - currX) * 0.24;
      currY += (mouseY - currY) * 0.24;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currX + 12}px, ${currY + 14}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (isAdminRoute || !isPointerFine || focusMode || !visible) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[9999] pointer-events-none transition-opacity duration-200 will-change-transform"
      aria-hidden="true"
    >
      <div className="relative flex items-start">
        <svg
          width="16"
          height="16"
          viewBox="0 0 18 18"
          fill="none"
          className="-ml-3 -mt-3 drop-shadow-sm"
        >
          <path
            d="M2 2L7.5 16L10 10L16 7.5L2 2Z"
            fill={onDark ? "#7C3AED" : "#0070F3"}
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className={`ml-0.5 mt-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider text-white shadow-md transition-colors duration-200 ${
            onDark ? "bg-[#7C3AED]" : "bg-[#0070F3]"
          }`}
        >
          You
        </span>
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [showLogout, setShowLogout] = React.useState(false);
  const [hideOverFooter, setHideOverFooter] = React.useState(false);
  const [isCareersHost, setIsCareersHost] = React.useState(false);
  const { data: session, status } = useSession();
  const pathname = usePathname();

  React.useEffect(() => {
    setIsCareersHost(window.location.hostname.toLowerCase().startsWith("careers."));
  }, []);

  const isCareersPortal =
    isCareersHost ||
    pathname.startsWith("/careers") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/assessment") ||
    pathname.startsWith("/ca-dashboard") ||
    pathname.startsWith("/profile");

  React.useEffect(() => {
    const checkFooter = () => {
      const footer = document.getElementById("site-footer");
      if (!footer) {
        setHideOverFooter(false);
        return;
      }
      const rect = footer.getBoundingClientRect();
      setHideOverFooter(rect.top < 110);
    };
    checkFooter();
    window.addEventListener("scroll", checkFooter, { passive: true });
    return () => window.removeEventListener("scroll", checkFooter);
  }, [pathname]);

  const navLinks: { name: string; href: string; badge?: string; external?: boolean }[] = isCareersPortal
    ? [
        { name: "Careers", href: isCareersHost ? "/" : "/careers" },
        { name: "Ambassador", href: "/careers/apply/campus-ambassador" },
        { name: "Verify ID", href: "/verify" },
        { name: "Registry", href: "/registry" },
        {
          name: "Main Site",
          href: "https://vervenovatech.com",
          external: true,
        },
      ]
    : [
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Projects", href: "/projects" },
        { name: "Blogs", href: "/blog" },
        { name: "Registry", href: "/registry" },
        {
          name: "CX & BPO",
          href: "https://cx.vervenovatech.com",
          badge: "NEW",
          external: true,
        },
      ];

  const isAdminUser = session?.user?.role?.toUpperCase() === "ADMIN";
  const ctaConfig = isCareersPortal
    ? status === "authenticated"
      ? {
          href: isAdminUser ? "/admin" : "/profile",
          primaryLabel: isAdminUser ? "Admin Panel" : "Dashboard",
          hoverLabel: isAdminUser ? "Open Admin" : "My Profile",
        }
      : {
          href: "/careers/auth",
          primaryLabel: "Portal Login",
          hoverLabel: "Sign In",
        }
    : {
        href: "/contact",
        primaryLabel: "Get started",
        hoverLabel: "Start project",
      };

  React.useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        const targetId = hash.replace("#", "");
        const element = document.getElementById(targetId);
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: "smooth" });
          }, 300);
        }
      }
    };

    handleHashScroll();
    window.addEventListener("hashchange", handleHashScroll);
    return () => window.removeEventListener("hashchange", handleHashScroll);
  }, [pathname]);

  return (
    <>
      {/* SVG Gooey Filter (#nav-shape) fusing top 16px black bezel into both notches */}
      <svg className="sr-only" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id="nav-shape">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <header
        className={`fixed top-0 left-0 w-full z-[100] pointer-events-none transition-all duration-300 ease-out ${
          hideOverFooter ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        {/* Consistent Solid Black Gooey Chrome Layer (exact 68px NiceCrate geometry) */}
        <div
          className="fixed top-0 left-0 w-full pointer-events-none"
          style={{ filter: "url(#nav-shape)" }}
          aria-hidden="true"
        >
          {/* Continuous 16px-tall top black bezel */}
          <div className="absolute -inset-x-10 -top-6 h-10 bg-[#0A0A0C]" />

          <div className="w-full px-6 pt-3 flex items-start justify-between">
            {/* Left Logo-Only Tab Shape (68x56) */}
            <div className="w-[68px] h-[56px] bg-[#0A0A0C] rounded-b-3xl" />

            {/* Right Nav Tab Shape (68px total height) */}
            <div className="hidden lg:flex items-center bg-[#0A0A0C] rounded-b-3xl px-2 pt-3 pb-2">
              <div className="flex items-center">
                {navLinks.map((l) => (
                  <span
                    key={l.name}
                    className="px-4 py-2 text-sm font-medium invisible select-none flex items-center gap-2"
                  >
                    <span>{l.name}</span>
                    {l.badge && (
                      <span className="text-[9px] px-1.5 py-0.5">{l.badge}</span>
                    )}
                  </span>
                ))}
                {status === "authenticated" && (
                  <span className="w-8 h-8 mx-1 invisible" />
                )}
                <span className="ml-2 px-5 py-2 text-sm font-medium invisible select-none">
                  {ctaConfig.primaryLabel}
                </span>
              </div>
            </div>

            {/* Mobile Right Hamburger Shape */}
            <div className="lg:hidden w-[56px] h-[52px] bg-[#0A0A0C] rounded-b-3xl" />
          </div>
        </div>

        {/* Interactive Foreground Layer */}
        <div className="relative w-full px-6 pt-3 flex items-start justify-between">
          {/* LEFT TAB: Compact 68x56 Logo-Only Notch */}
          <Link
            href="/"
            aria-label="Verve Nova Home"
            className="pointer-events-auto w-[68px] h-[56px] py-2.5 px-4 flex items-center justify-center group"
          >
            <img
              src="/vnt-logo.png"
              alt="Verve Nova"
              className="w-9 h-9 object-contain group-hover:scale-110 transition-transform duration-300"
            />
          </Link>

          {/* RIGHT TAB: Sentence-Case Links + Text Roll + Flat Matte Violet Get Started Pill */}
          <nav
            className={`${
              hideOverFooter ? "pointer-events-none" : "pointer-events-auto"
            } hidden lg:flex items-center px-2 pt-3 pb-2 text-white`}
            aria-label="Primary Navigation"
          >
            {navLinks.map((link) => {
              const isActive = !link.external && pathname === link.href;
              const inner = (
                <>
                  <span className="nc-roll">
                    <span className="nc-roll-inner">
                      <span>{link.name}</span>
                      <span className="text-[#38BDF8]">{link.name}</span>
                    </span>
                  </span>
                  {link.badge && (
                    <span className="px-1.5 py-0.5 rounded bg-[#0070F3] text-white font-mono text-[9px] font-bold uppercase tracking-wider leading-none">
                      {link.badge}
                    </span>
                  )}
                </>
              );
              const classes = `group px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2 ${
                isActive ? "text-[#38BDF8]" : "text-zinc-200 hover:text-white"
              }`;

              return link.external ? (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classes}
                >
                  {inner}
                </a>
              ) : (
                <Link key={link.name} href={link.href} className={classes}>
                  {inner}
                </Link>
              );
            })}

            {status === "authenticated" && (
              <div
                className="relative flex items-center mx-1"
                onMouseEnter={() => setShowLogout(true)}
                onMouseLeave={() => setShowLogout(false)}
              >
                <Link
                  href={
                    session?.user?.role?.toUpperCase() === "ADMIN"
                      ? "/admin"
                      : "/profile"
                  }
                  className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:border-[#38BDF8] transition-all overflow-hidden"
                >
                  {session?.user?.image ? (
                    <img
                      src={session.user.image}
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[11px] font-bold text-[#38BDF8]">
                      {session?.user?.name?.[0]?.toUpperCase() || "U"}
                    </span>
                  )}
                </Link>

                <AnimatePresence>
                  {showLogout && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, x: "-50%" }}
                      animate={{ opacity: 1, y: 0, x: "-50%" }}
                      exit={{ opacity: 0, y: 8, x: "-50%" }}
                      className="absolute top-full left-1/2 mt-3 z-[120]"
                    >
                      <button
                        onClick={() => signOut()}
                        className="whitespace-nowrap flex items-center gap-2 px-4 py-2 bg-[#0A0A0C] border border-white/15 rounded-xl text-[11px] font-mono font-bold text-rose-400 uppercase tracking-wider hover:bg-zinc-900 shadow-xl cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <Link
              href={ctaConfig.href}
              className="group ml-2 px-5 py-2 rounded-full bg-[#8B5CF6] hover:bg-[#0070F3] text-white text-sm font-medium transition-colors flex items-center justify-center"
            >
              <span className="nc-roll">
                <span className="nc-roll-inner">
                  <span>{ctaConfig.primaryLabel}</span>
                  <span>{ctaConfig.hoverLabel}</span>
                </span>
              </span>
            </Link>
          </nav>

          {/* Mobile Hamburger Button inside Right Notch */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="pointer-events-auto lg:hidden w-[56px] h-[52px] flex items-center justify-center text-white cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Fullscreen Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="pointer-events-auto fixed inset-0 w-screen h-screen bg-[#0A0A0C]/98 backdrop-blur-3xl z-[200] lg:hidden flex flex-col items-center justify-between p-8 overflow-y-auto text-white"
              data-surface="dark"
            >
              <div className="w-full flex justify-between items-center pb-4 border-b border-white/10">
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3"
                >
                  <img
                    src="/vnt-logo.png"
                    alt="VNT Logo"
                    className="w-8 h-8 object-contain"
                  />
                  <span className="font-display text-base font-bold text-white">
                    Verve Nova
                  </span>
                </Link>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col items-center gap-6 my-auto py-8 w-full">
                {navLinks.map((link, idx) =>
                  link.external ? (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 text-2xl font-display font-bold text-white hover:text-[#38BDF8] transition-colors"
                    >
                      <span className="font-mono text-xs text-[#7C3AED]">
                        0{idx + 1}
                      </span>
                      <span>{link.name}</span>
                      {link.badge && (
                        <span className="px-2 py-0.5 rounded bg-[#0070F3] text-white font-mono text-[10px] font-bold uppercase tracking-wider leading-none">
                          {link.badge}
                        </span>
                      )}
                    </a>
                  ) : (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 text-2xl font-display font-bold text-white hover:text-[#38BDF8] transition-colors"
                    >
                      <span className="font-mono text-xs text-[#7C3AED]">
                        0{idx + 1}
                      </span>
                      <span>{link.name}</span>
                    </Link>
                  )
                )}

                <Link
                  href={ctaConfig.href}
                  onClick={() => setIsOpen(false)}
                  className="w-full max-w-xs h-12 bg-[#8B5CF6] hover:bg-[#0070F3] text-white font-medium text-sm rounded-full flex items-center justify-center mt-4"
                >
                  {ctaConfig.primaryLabel}
                </Link>
              </div>

              <div className="w-full pt-4 border-t border-white/10 text-center font-mono">
                <p className="text-[11px] text-zinc-400">
                  contact@vervenovatech.com • +91 7380663685
                </p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">
                  Noida, India • © {new Date().getFullYear()} Verve Nova
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, Briefcase, Zap, Globe, Cpu, CheckCircle2, ChevronRight, Target, Sparkles, Code2, Rocket, Layout, BrainCircuit, LineChart, Building2, Database, Cloud, ShieldCheck, User2, Layers, Smartphone } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";

export function CareersHero() {
  const [time, setTime] = useState<string>("");
  const { data: session, status } = useSession();

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[85vh] flex items-center px-6 bg-[#E5E5E3] text-[#0A0A0C] overflow-hidden border-b border-[#0A0A0C]/10">
      {/* Ambient glow */}
      <div className="absolute top-[20%] left-1/4 w-[600px] h-[600px] bg-[#8B5CF6]/[0.07] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 w-full pt-40 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0C] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                Careers at Verve Nova
              </div>

              <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-[#0A0A0C] tracking-tight uppercase leading-[0.9] mb-8">
                Architect <br /> <span className="text-[#0070F3]">the Future.</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-zinc-700 font-normal leading-relaxed mb-10 max-w-xl">
                Scouting visionaries to deploy the next generation of digital ecosystems. No templates. No shortcuts. Just pure engineering.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  className="h-13 px-8 bg-[#8B5CF6] hover:bg-[#0070F3] text-white font-semibold rounded-full transition-all text-sm group active:scale-95"
                >
                  <Link href="#internships">
                    <span>Open Roles</span>
                    <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </Button>

                <Button
                  asChild
                  className="h-13 px-8 bg-white hover:bg-[#0A0A0C] text-[#0A0A0C] hover:text-white border border-[#0A0A0C]/15 font-semibold rounded-full transition-all text-sm group"
                >
                  <Link href={status === 'authenticated' ? (session?.user?.role?.toUpperCase() === 'ADMIN' ? '/admin' : '/profile') : "/careers/auth"}>
                    <User2 className="mr-2 w-4 h-4 text-[#0070F3] group-hover:text-[#38BDF8]" />
                    {status === 'authenticated' ? (session?.user?.role?.toUpperCase() === 'ADMIN' ? "Admin Panel" : "My Profile") : "Candidate Portal"}
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Metadata Sidebar */}
          <div className="lg:col-span-4 flex flex-col justify-center gap-6">
            <div className="space-y-6 bg-[#0A0A0C] text-white p-8 rounded-3xl border border-white/10 shadow-2xl">
              {[
                { label: "Active Roles", val: "12 Tracks", status: "Open" },
                { label: "Work Model", val: "Hybrid / Remote", status: "Active" }
              ].map(item => (
                <div key={item.label} className="group pb-5 border-b border-white/10 last:border-b-0 last:pb-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <p className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{item.label}</p>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-2xl font-black text-white uppercase tracking-tight">{item.val}</p>
                    <span className="font-mono text-[10px] font-bold text-[#38BDF8] uppercase tracking-widest bg-white/10 px-2.5 py-0.5 rounded-full">{item.status}</span>
                  </div>
                </div>
              ))}

              <div className="pt-1 space-y-3">
                <a
                  href="mailto:careers@vervenovatech.com"
                  className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#38BDF8] transition-colors text-xs text-zinc-300 tracking-wide block"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-1">
                    Hiring &amp; Internship Desk
                  </span>
                  <span className="text-[#38BDF8] font-semibold">
                    careers@vervenovatech.com
                  </span>
                </a>
                <div className="px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10px] font-bold text-zinc-300 uppercase tracking-wider inline-block">
                  Recruitment System: Active
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyJoinUs() {
  const values = [
    {
      title: "Master Mentorship",
      desc: "Our senior engineers personally mentor you through complex architectural challenges.",
      icon: GraduationCap
    },
    {
      title: "Real-World Projects",
      desc: "No dummy work. You will contribute directly to active enterprise systems and production software.",
      icon: Target
    },
    {
      title: "Modern Tech Stack",
      desc: "Deep dive into Next.js, AI/ML models, Cloud Architecture, and advanced Security protocols.",
      icon: Cpu
    },
    {
      title: "The PPO Path",
      desc: "High-performing interns are fast-tracked for a Pre-Placement Offer (PPO) to join us permanently.",
      icon: Rocket
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#0A0A0C] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="font-mono text-[11px] font-bold text-[#38BDF8] uppercase tracking-[0.35em] mb-4">The Culture</h2>
          <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase leading-none">
            Beyond Just <span className="text-[#8B5CF6]">Work</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 transition-all duration-300 group hover:border-[#38BDF8]/50 hover:bg-white/[0.06]"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-[#38BDF8]">
                <v.icon className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-black text-white uppercase tracking-tight mb-3">
                {v.title}
              </h4>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InternshipProgram() {
  const roles = [
    { slug: "web-development", title: "Web Development", icon: Code2, desc: "Engineer websites, high-converting landing pages, and fullstack systems.", tasks: ["Frontend & Backend", "Core Infrastructure"] },
    { slug: "uiux-design", title: "UI/UX & Design", icon: Sparkles, desc: "Creating the visual soul. UI design, branding, and high-impact assets.", tasks: ["Interface Design", "Branding"] },
    { slug: "business-development", title: "Business Development", icon: Building2, desc: "Strategizing growth and architecting enterprise partnerships.", tasks: ["Strategy & Growth", "Partnership Logic"] },
    { slug: "upwork-bidder", title: "Upwork Bidder", icon: Target, desc: "Direct client acquisition. Mastering the art of the perfect proposal.", tasks: ["Bid Strategy", "Client Acquisition"] },
    { slug: "app-development", title: "App Development", icon: Layout, desc: "Developing mobile experiences using React Native or Flutter.", tasks: ["Mobile Screen Logic", "Cross-platform"] },
    { slug: "ai-automation", title: "AI & Automation", icon: BrainCircuit, desc: "Implementing intelligent chatbots and automation for enterprise.", tasks: ["AI Tuning", "Workflow Logic"] },
    { slug: "digital-marketing", title: "Digital Marketing", icon: LineChart, desc: "Attracting clients through SEO and strategic brand positioning.", tasks: ["SEO Optimization", "Lead Gen"] },
    { slug: "qa-testing", title: "QA / Testing", icon: CheckCircle2, desc: "Ensuring a mirror-finish. Bug hunting and automated testing.", tasks: ["Bug Hunting", "UX Testing"] },
    { slug: "cybersecurity", title: "Cybersecurity", icon: ShieldCheck, desc: "Securing systems and conducting strategic risk assessments.", tasks: ["Risk Analysis", "Security Audits"] },
    { slug: "data-analytics", title: "Data Analytics", icon: Database, desc: "Transform raw data into strategic insights and business intelligence.", tasks: ["Data Modeling", "Pipelines"] },
    { slug: "social-media-management", title: "Social Media Mngt", icon: Smartphone, desc: "Architect brand growth through viral content, reels, and community engagement.", tasks: ["Reels & Content", "Community"] },
    { slug: "campus-ambassador", title: "Campus Ambassador", icon: Layers, desc: "Represent Verve Nova at your campus. Build network & gain leadership experience.", tasks: ["Campus Outreach", "Networking"] }
  ];

  return (
    <section id="internships" className="py-24 px-6 bg-[#E5E5E3] border-b border-[#0A0A0C]/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-16">
          <div className="lg:max-w-2xl">
            <div className="inline-block px-3.5 py-1.5 rounded-full bg-[#0A0A0C] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
              Internship Tracks
            </div>
            <h3 className="text-3xl sm:text-5xl font-black text-[#0A0A0C] tracking-tight uppercase leading-tight">
              Practical <br /> <span className="text-[#0070F3]">Opportunity.</span>
            </h3>
          </div>
          <div className="lg:max-w-md p-6 rounded-3xl bg-[#0A0A0C] text-white border border-white/10 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-mono text-[10px] font-bold text-[#38BDF8] uppercase tracking-widest">Internship Framework</h4>
              <span className="font-mono text-[10px] font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-400/30">100% Free • Zero Fees</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-zinc-300">
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-zinc-400 block">Duration</span>
                <span className="font-extrabold text-white">3 – 6 Months</span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-zinc-400 block">Commitment</span>
                <span className="font-extrabold text-white">20–25 hrs / week</span>
              </div>
            </div>
            <div className="pt-2 border-t border-white/10 text-xs text-zinc-400 leading-relaxed font-normal">
              <strong className="text-white font-bold block mb-1">Stipend &amp; PPO Structure:</strong>
              Performance-driven milestone stipends (₹8,000 – ₹15,000/mo upon milestone assessment). Stellar performers receive immediate full-time Junior Software Engineer Pre-Placement Offers (PPO).
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role) => (
            <Link key={role.slug} href={role.slug === "campus-ambassador" ? "/careers/apply/campus-ambassador" : `/careers/internships/${role.slug}`}>
              <div
                className="p-7 h-full rounded-3xl bg-white border border-[#0A0A0C]/10 transition-all duration-300 flex flex-col gap-6 group hover:border-[#0070F3] hover:shadow-xl cursor-pointer"
              >
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#E5E5E3] border border-[#0A0A0C]/10 flex items-center justify-center group-hover:bg-[#0A0A0C] group-hover:text-[#38BDF8] transition-colors text-[#0A0A0C]">
                  <role.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-black text-[#0A0A0C] uppercase tracking-tight group-hover:text-[#0070F3] transition-colors mb-2">
                    {role.title}
                  </h4>
                  <p className="text-sm text-zinc-600 font-normal leading-relaxed mb-6">
                    {role.desc}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#0A0A0C]/10">
                    <div className="space-y-1.5">
                      {role.tasks.map(task => (
                        <div key={task} className="flex items-center gap-2 font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
                          {task}
                        </div>
                      ))}
                    </div>

                    <div
                      className="flex items-center gap-1.5 text-[10px] font-bold text-white uppercase tracking-widest bg-[#8B5CF6] group-hover:bg-[#0070F3] px-3.5 py-2 rounded-full transition-colors"
                    >
                      Apply <ArrowUpRight className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ApplicationProcess() {
  const steps = [
    { title: "Select Track", desc: "Find the internship role that matches your skills and ambitions." },
    { title: "Submit Credentials", desc: "Submit your narrative and portfolio through our dedicated portal." },
    { title: "Studio Audit", desc: "Our senior software architects evaluate your potential and assignments." },
    { title: "Direct Entry", desc: "Join the engineering team and begin building production systems." }
  ];

  return (
    <section className="py-24 px-6 bg-[#0A0A0C] text-white relative overflow-hidden border-b border-white/10">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-mono text-[11px] font-bold text-[#38BDF8] uppercase tracking-[0.35em] mb-3">The Journey</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">
            Studio <span className="text-[#8B5CF6]">Onboarding.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col items-center text-center group hover:border-[#38BDF8]/50 hover:bg-white/[0.06] transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center mb-6 text-[#38BDF8] font-mono font-bold text-lg">
                0{i + 1}
              </div>
              <h4 className="text-lg font-black text-white uppercase tracking-tight mb-2 group-hover:text-[#38BDF8] transition-colors">
                {step.title}
              </h4>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

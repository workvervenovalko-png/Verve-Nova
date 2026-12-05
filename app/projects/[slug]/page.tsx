import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Layers,
  Quote,
  Sparkles,
  Star,
  AlertTriangle,
  Wrench,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getProjectBySlug, projectsData } from "@/lib/projects-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found | Verve Nova Technologies",
      description: "Explore our portfolio of custom software, mobile apps, and AI systems.",
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${project.title} — ${project.subtitle} Case Study | Verve Nova`,
    description: `${project.desc} Built for ${project.client} in ${project.timeline}. Explore the challenges, architecture, and client review.`,
    path: `/projects/${project.slug}`,
    keywords: [
      project.title,
      project.subtitle,
      ...project.techStack,
      `${project.title} Case Study`,
      "Verve Nova Technologies Portfolio",
    ],
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isExternalLive = project.liveUrl.startsWith("http");
  const relatedProjects = projectsData
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.title} — ${project.subtitle}`,
    description: project.desc,
    url: `https://vervenovatech.com/projects/${project.slug}`,
    creator: {
      "@type": "Organization",
      name: "Verve Nova Technologies",
      url: "https://vervenovatech.com",
    },
    datePublished: project.year,
    keywords: project.techStack.join(", "),
    review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: project.review.rating,
        bestRating: 5,
      },
      author: {
        "@type": "Person",
        name: project.review.author,
      },
      reviewBody: project.review.quote,
    },
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-500/20">
      <Navbar />

      {/* Top Hero Banner */}
      <section className="pt-32 pb-16 px-4 sm:px-6 bg-gradient-to-b from-blue-50/60 via-slate-50/40 to-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-[#1b67b2] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#1b67b2] text-xs font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{project.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950 mb-3">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg font-bold text-[#1b67b2] uppercase tracking-wider mb-5">
                {project.subtitle}
              </p>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
                {project.desc}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {isExternalLive ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#1b67b2] hover:bg-[#15538e] text-white text-xs font-extrabold uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all"
                  >
                    <span>{project.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href={project.liveUrl}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#1b67b2] hover:bg-[#15538e] text-white text-xs font-extrabold uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all"
                  >
                    <span>{project.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold uppercase tracking-widest transition-all"
                >
                  <span>Build Similar Project</span>
                </Link>
              </div>
            </div>

            {/* Project Visual Showcase Card */}
            <div className="lg:col-span-5">
              <div
                className={`w-full aspect-[4/3] rounded-3xl bg-gradient-to-br ${project.bgGradient} p-6 flex items-center justify-center relative overflow-hidden shadow-xl border border-slate-200`}
              >
                <div
                  className="absolute inset-0 opacity-45 blur-2xl pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${project.glowColor} 0%, transparent 70%)`,
                  }}
                />

                {project.logo ? (
                  <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                    <div
                      className={
                        project.logoBg ||
                        "bg-black/40 backdrop-blur-xl p-5 rounded-3xl border border-white/10 shadow-2xl"
                      }
                    >
                      <img
                        src={project.logo}
                        alt={project.title}
                        className="h-20 max-w-[220px] object-contain rounded-2xl"
                      />
                    </div>
                    <span className="text-xs font-bold text-white/80 uppercase tracking-[0.25em] font-mono">
                      {project.subtitle}
                    </span>
                  </div>
                ) : project.image ? (
                  <div
                    className={`w-full h-full relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl ${
                      project.imageContain ? "bg-[#F7F1EA] flex items-center justify-center p-2" : ""
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full h-full ${
                        project.imageContain ? "object-contain" : "object-cover object-top"
                      }`}
                    />
                  </div>
                ) : (
                  <div className="relative z-10 flex flex-col items-center text-center px-6">
                    <div className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-200 text-[11px] font-mono uppercase tracking-[0.25em] mb-4">
                      Handcrafted Boutique
                    </div>
                    <div className="text-4xl sm:text-5xl font-black tracking-[0.18em] text-white uppercase mb-2">
                      {project.title}
                    </div>
                    <div className="text-xs font-mono text-amber-200/80 tracking-widest uppercase">
                      {project.liveUrl.replace("https://", "")}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Card Project Fact Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1b67b2] uppercase tracking-wider mb-1.5">
                <Building2 className="w-4 h-4" />
                <span>Commissioned By</span>
              </div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900">
                {project.client}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{project.clientLocation}</div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1b67b2] uppercase tracking-wider mb-1.5">
                <Clock className="w-4 h-4" />
                <span>Delivery Timeline</span>
              </div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900">
                {project.timeline}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Concept to Production</div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1b67b2] uppercase tracking-wider mb-1.5">
                <Layers className="w-4 h-4" />
                <span>Category</span>
              </div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900">
                {project.category}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{project.badge}</div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1b67b2] uppercase tracking-wider mb-1.5">
                <Calendar className="w-4 h-4" />
                <span>Shipped Year</span>
              </div>
              <div className="text-sm sm:text-base font-extrabold text-slate-900">
                {project.year}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Full IP Transferred</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Body */}
      <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-16">
        {/* About & Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 uppercase tracking-tight mb-4">
              About the Project
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-6">
              {project.about}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.features.map((feat) => (
                <span
                  key={feat}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-50 text-[#1b67b2] border border-blue-200 text-xs font-bold uppercase tracking-wider"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {feat}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-3xl p-7">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">
              Architecture &amp; Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Challenges vs Solutions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-rose-50/40 border border-rose-200/80 p-7 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                Key Challenges Faced
              </h2>
            </div>
            <ul className="space-y-4">
              {project.challenges.map((ch, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="font-mono text-xs font-bold text-rose-600 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-emerald-50/40 border border-emerald-200/80 p-7 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                Solutions Engineered
              </h2>
            </div>
            <ul className="space-y-4">
              {project.solutions.map((sol, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{sol}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Case Study Impact Metrics */}
        <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400 mb-2">
              Case Study Outcomes
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-8">
              Measurable Business Impact
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {project.caseStudyMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-white/5 border border-white/10 p-5"
                >
                  <div className="text-2xl sm:text-3xl font-black text-white mb-1">
                    {m.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Founder / Client Review */}
        <div className="rounded-3xl bg-gradient-to-br from-blue-50 via-white to-slate-50 border border-blue-200/80 p-8 sm:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#1b67b2] text-white flex items-center justify-center">
                <Quote className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#1b67b2] uppercase tracking-widest">
                  Verified Client Review
                </div>
                <h2 className="text-xl font-black text-slate-900">
                  What the Founder Says
                </h2>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {Array.from({ length: project.review.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
          </div>

          <blockquote className="text-lg sm:text-xl font-medium text-slate-800 leading-relaxed mb-6">
            &ldquo;{project.review.quote}&rdquo;
          </blockquote>

          <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
            <div className="w-10 h-10 rounded-full bg-[#1b67b2] text-white font-black text-sm flex items-center justify-center">
              {project.review.author[0]}
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900">
                {project.review.author}
              </div>
              <div className="text-xs font-semibold text-slate-500">
                {project.review.role}
              </div>
            </div>
          </div>
        </div>

        {/* Explore More Projects */}
        <div className="pt-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-black text-slate-950 uppercase tracking-tight">
              More Case Studies
            </h2>
            <Link
              href="/projects"
              className="text-xs font-bold uppercase tracking-widest text-[#1b67b2] hover:underline"
            >
              View All Projects →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/projects/${rel.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-[#1b67b2] hover:shadow-lg transition-all"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#1b67b2] mb-1">
                  {rel.category} · {rel.timeline}
                </div>
                <div className="text-lg font-black text-slate-900 group-hover:text-[#1b67b2] transition-colors mb-2">
                  {rel.title}
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 mb-4">
                  {rel.desc}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 group-hover:text-[#1b67b2]">
                  Read Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Script
        id="project-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Script
        id="project-case-study-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />

      <Footer />
    </main>
  );
}

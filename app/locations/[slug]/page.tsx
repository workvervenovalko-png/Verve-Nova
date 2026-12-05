import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getLocalSeoPage, localSeoPages } from "@/lib/local-seo-data";
import { projectsData } from "@/lib/projects-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return localSeoPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getLocalSeoPage(slug);
  if (!page) {
    return buildPageMetadata({
      title: "Locations | Verve Nova Technologies",
      description: "Software development across Noida and Delhi NCR.",
      path: `/locations/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: page.title,
    description: page.metaDescription,
    path: `/locations/${page.slug}`,
    keywords: page.keywords,
  });
}

export default async function LocalSeoPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getLocalSeoPage(slug);
  if (!page) notFound();

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: page.city, path: `/locations/${page.slug}` },
  ]);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `Verve Nova Technologies — ${page.primaryKeyword}`,
    url: `https://vervenovatech.com/locations/${page.slug}`,
    telephone: "+91-7380663685",
    email: "contact@vervenovatech.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sector 62, Electronic City",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201301",
      addressCountry: "IN",
    },
    areaServed: [page.city, page.region, "Noida", "Delhi NCR", "India"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "52",
      bestRating: "5",
      worstRating: "1",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const featuredProjects = projectsData.slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans">
      <Navbar />

      {/* Hero */}
      <section className="pt-36 pb-16 px-4 sm:px-6 bg-gradient-to-b from-blue-50/70 via-slate-50/40 to-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#1b67b2] text-xs font-bold uppercase tracking-widest mb-6">
            <MapPin className="w-3.5 h-3.5" />
            <span>{page.city} · {page.region}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 leading-tight mb-6 max-w-4xl">
            {page.heroHeadline}
          </h1>
          <p className="text-slate-600 text-base sm:text-xl leading-relaxed max-w-3xl mb-8">
            {page.heroSubheadline}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#1b67b2] hover:bg-[#15538e] text-white text-xs font-extrabold uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+917380663685"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold uppercase tracking-widest transition-all"
            >
              <Phone className="w-4 h-4 text-[#1b67b2]" />
              <span>Call +91 7380663685</span>
            </a>
          </div>

          {/* Local Corridors */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-2">
              Serving Areas:
            </span>
            {page.corridors.map((area) => (
              <span
                key={area}
                className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1b67b2] mb-2">
            Engineering Capabilities
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
            What We Build for {page.city} Businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {page.deliverables.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-7 hover:bg-white hover:border-[#1b67b2] hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-2.5 text-[#1b67b2] font-bold text-lg mb-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <h3 className="text-slate-950 font-extrabold">{item.title}</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Proof / Live Case Studies */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Verified Production Work
            </h2>
            <Link
              href="/projects"
              className="text-xs font-bold uppercase tracking-widest text-[#1b67b2] hover:underline"
            >
              All Case Studies →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="rounded-2xl border border-slate-200 bg-white p-6 hover:border-[#1b67b2] hover:shadow-lg transition-all group"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#1b67b2] mb-1">
                  {p.badge} · {p.timeline}
                </div>
                <div className="text-lg font-black text-slate-900 group-hover:text-[#1b67b2] mb-2">
                  {p.title}
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 mb-4">{p.desc}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 group-hover:text-[#1b67b2]">
                  Read Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-10 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#1b67b2] uppercase tracking-widest mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl font-black text-slate-950 mb-6">
            {page.primaryKeyword} — FAQs
          </h2>
          <div className="space-y-6">
            {page.faqs.map((faq) => (
              <div key={faq.q} className="border-b border-slate-200 pb-5 last:border-none last:pb-0">
                <h3 className="text-base font-extrabold text-slate-900 mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Banner */}
        <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>MSME Registered · UDYAM-UP-10-0047070</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black mb-2">
              Ready to Launch Your Project from {page.city}?
            </h2>
            <p className="text-sm text-slate-300">
              Main Office: Sector 62, Electronic City, Noida, UP 201301 · +91 7380663685
            </p>
          </div>
          <Link
            href="/contact"
            className="px-8 py-4 rounded-xl bg-[#1b67b2] hover:bg-blue-600 text-white text-xs font-extrabold uppercase tracking-widest shrink-0 transition-colors"
          >
            Get Custom Quote →
          </Link>
        </div>
      </section>

      <Script
        id="local-breadcrumb-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Script
        id="local-business-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Script
        id="local-faq-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Footer />
    </main>
  );
}

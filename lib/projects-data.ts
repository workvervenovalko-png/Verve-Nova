export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: "Mobile Apps" | "SaaS Products" | "Enterprise & Portals";
  badge: string;
  desc: string;
  logo?: string;
  logoBg?: string;
  image?: string;
  imageContain?: boolean;
  bgGradient: string;
  glowColor: string;
  badgeColor: string;
  liveUrl: string;
  ctaText: string;
  isApp: boolean;
  features: string[];
  // Deep-dive case study fields
  client: string;
  clientLocation: string;
  timeline: string;
  year: string;
  techStack: string[];
  about: string;
  challenges: string[];
  solutions: string[];
  caseStudyMetrics: { label: string; value: string }[];
  review: {
    quote: string;
    author: string;
    role: string;
    rating: number;
  };
}

export const projectsData: ProjectCaseStudy[] = [
  {
    slug: "cocoon",
    title: "COCOON",
    subtitle: "Slow-Fashion Crochet E-Commerce Studio",
    category: "Enterprise & Portals",
    badge: "D2C E-Commerce Boutique",
    desc: "Bespoke slow-fashion e-commerce storefront for handcrafted crochet bags, floral bandanas, waist wraps, and artisanal accessories crafted from organic milk cotton.",
    image: "/projects/cocoon.jpg",
    imageContain: true,
    bgGradient: "from-[#2B1D16] via-[#4A3226] to-[#1A110C]",
    glowColor: "rgba(217, 119, 6, 0.35)",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200 font-bold",
    liveUrl: "https://gococoon.store",
    ctaText: "Visit Live Store",
    isApp: false,
    features: ["Custom Product Catalog", "Seamless Checkout", "Mobile-First Boutique"],
    client: "Shikha Agarwal (Founder, COCOON)",
    clientLocation: "Agra, Uttar Pradesh, India",
    timeline: "3 Weeks",
    year: "2026",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Razorpay / UPI", "Cloud CDN", "SEO Schema"],
    about:
      "COCOON (gococoon.store) is an independent slow-fashion crochet studio founded by artisan Shikha Agarwal in Agra, India. They needed a warm, editorial online boutique that reflects the tactile, handcrafted luxury of organic milk-cotton and chenille pieces while delivering instant mobile load speeds and frictionless Indian & international checkout.",
    challenges: [
      "Translating the warmth and intricate yarn texture of handmade crochet pieces onto a fast-loading digital storefront without heavy image bloat.",
      "Managing made-to-order lead times, custom color variants, and limited-drop inventory cleanly for a solo-founder studio.",
      "Optimizing mobile checkout conversion for Instagram-driven D2C shoppers across India."
    ],
    solutions: [
      "Engineered an editorial, mobile-first storefront with next-gen responsive image optimization and sub-second page transitions.",
      "Built a structured variant & made-to-order catalog workflow so customers can pick yarn shades, sizes, and gift notes effortlessly.",
      "Integrated fast UPI/card checkout, automated order confirmation emails, and rich Product JSON-LD SEO metadata for organic discovery."
    ],
    caseStudyMetrics: [
      { label: "Delivery Timeline", value: "3 Weeks" },
      { label: "Mobile Page Speed", value: "98 / 100" },
      { label: "Checkout Flow", value: "< 45 Sec" },
      { label: "Client Satisfaction", value: "5.0 / 5.0" }
    ],
    review: {
      quote:
        "Verve Nova understood the soul of COCOON from day one. They turned my vision for a warm, handcrafted slow-fashion boutique into a super-fast, effortless online store. My customers constantly compliment how clean and easy it is to browse and order!",
      author: "Shikha Agarwal",
      role: "Founder, COCOON (gococoon.store)",
      rating: 5
    }
  },
  {
    slug: "chotu",
    title: "ChotU (छोटू)",
    subtitle: "Hyperlocal Quick Commerce",
    category: "Mobile Apps",
    badge: "Mobile App Ecosystem",
    desc: "Zero-commission hyperlocal kirana marketplace and instant delivery mobile app empowering neighborhood grocery stores with 1-5km delivery logistics.",
    logo: "/projects/chotu.png",
    logoBg: "bg-black/40 backdrop-blur-xl p-4 rounded-3xl border border-white/10 shadow-2xl",
    bgGradient: "from-[#042111] via-[#0A4D27] to-[#02140A]",
    glowColor: "rgba(16, 185, 129, 0.35)",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200 font-bold",
    liveUrl: "/case-studies",
    ctaText: "View App Details",
    isApp: true,
    features: ["Zero Commission", "Barcode Catalog", "Geofenced Delivery"],
    client: "ChotU Retail & Kirana Network",
    clientLocation: "Noida & Uttar Pradesh, India",
    timeline: "8 Weeks",
    year: "2025",
    techStack: ["Flutter", "Node.js", "MongoDB", "Google Maps Geofencing", "Firebase FCM", "Redis"],
    about:
      "ChotU was commissioned to empower local kirana stores to compete with 10-minute dark-store apps without paying 20-30% marketplace commissions. Verve Nova architected a three-app ecosystem—Customer App, Merchant POS/Inventory App, and Rider Dispatch App—synchronized in real time.",
    challenges: [
      "Local kirana owners had thousands of unstandardized SKUs and needed a 30-second onboarding & barcode-scan listing flow.",
      "Real-time 1–5km geofenced store discovery and live rider location tracking on low-bandwidth 4G connections.",
      "Coordinating instant order acceptance alerts so merchants never miss an incoming delivery."
    ],
    solutions: [
      "Built an instant barcode-scanning catalog engine pre-loaded with 15,000+ FMCG products for one-tap merchant onboarding.",
      "Implemented lightweight WebSocket + GeoJSON radius queries for sub-200ms nearby store matching and live rider telemetry.",
      "Added high-priority FCM push & audio alerts for merchants with automated fallback dispatch."
    ],
    caseStudyMetrics: [
      { label: "Delivery Timeline", value: "8 Weeks" },
      { label: "Merchant Onboarding", value: "< 5 Mins" },
      { label: "Delivery Radius", value: "1–5 km" },
      { label: "Commission Saved", value: "100%" }
    ],
    review: {
      quote:
        "Verve Nova delivered a complete three-app quick-commerce ecosystem in just 8 weeks. Their barcode catalog and real-time rider tracking made it effortless for neighborhood stores to go digital.",
      author: "Raghavendra Singh",
      role: "Product Lead, ChotU Hyperlocal",
      rating: 5
    }
  },
  {
    slug: "servicehub",
    title: "ServiceHub",
    subtitle: "On-Demand Home Repairs",
    category: "Mobile Apps",
    badge: "Play Store Live App",
    desc: "Enterprise handyman and home-repair mobile application with automated stock alerts, Supabase realtime engine, FCM siren alerts, and customer-technician wallets.",
    logo: "/projects/servicehub.png",
    logoBg: "bg-white p-3 rounded-2xl shadow-2xl",
    bgGradient: "from-[#08152D] via-[#102958] to-[#050C1A]",
    glowColor: "rgba(59, 130, 246, 0.35)",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200 font-bold",
    liveUrl: "https://play.google.com/store/apps/details?id=com.sahil.servicehub&pcampaignid=web_share",
    ctaText: "View On Play Store",
    isApp: true,
    features: ["Live Tracking", "Stock Deduction", "FCM Siren Alerts"],
    client: "ServiceHub Home Services (Sahil & Team)",
    clientLocation: "Delhi NCR, India",
    timeline: "6 Weeks",
    year: "2025",
    techStack: ["Flutter", "Supabase Realtime", "PostgreSQL", "Firebase Cloud Messaging", "Razorpay"],
    about:
      "ServiceHub is a production-live Play Store marketplace connecting homeowners with verified electricians, plumbers, and appliance technicians. Verve Nova engineered the end-to-end booking engine, technician wallet settlement, and spare-parts inventory deduction system.",
    challenges: [
      "Technicians on field jobs frequently missed standard silent notifications for urgent repair requests.",
      "Tracking spare-part consumption per job and settling technician wallet payouts accurately without manual spreadsheets.",
      "Passing Google Play Store production review with strict location and foreground-service compliance."
    ],
    solutions: [
      "Engineered custom high-priority FCM siren alerts with instant accept/decline job cards.",
      "Built automated spare-parts stock deduction linked directly to job completion and dual customer-technician ledger wallets.",
      "Handled full Play Store compliance, privacy disclosures, and production release."
    ],
    caseStudyMetrics: [
      { label: "Delivery Timeline", value: "6 Weeks" },
      { label: "Job Response Time", value: "< 90 Sec" },
      { label: "Play Store Status", value: "Live" },
      { label: "Booking Sync", value: "Real-Time" }
    ],
    review: {
      quote:
        "From architecture to Play Store launch in 6 weeks—Verve Nova nailed every detail. The siren alert system and automated technician wallet cut our dispatch overhead by more than half.",
      author: "Sahil",
      role: "Founder & Operations Lead, ServiceHub Technologies",
      rating: 5
    }
  },
  {
    slug: "vnt-billzer",
    title: "VNT Billzer",
    subtitle: "Retail POS & Inventory Suite",
    category: "SaaS Products",
    badge: "Flagship SaaS Suite",
    desc: "Institutional-grade SaaS billing and inventory management platform for retail leaders and business owners.",
    image: "/projects/billzer.png",
    bgGradient: "from-[#0B1528] via-[#152B52] to-[#080E1C]",
    glowColor: "rgba(99, 102, 241, 0.35)",
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200 font-bold",
    liveUrl: "https://ledger.vervenovatech.com/",
    ctaText: "Visit Live Project",
    isApp: false,
    features: ["Neural Analytics", "Unified POS", "Stock Management"],
    client: "Verve Nova SaaS Division & Retail Partners",
    clientLocation: "Pan-India Retail",
    timeline: "10 Weeks",
    year: "2025",
    techStack: ["Next.js", "TypeScript", "Prisma", "MongoDB", "Tailwind CSS", "Recharts"],
    about:
      "VNT Billzer (Verve Ledger) was built for multi-branch retail stores, pharmacies, and wholesalers tired of legacy desktop billing software. It brings instant GST invoicing, barcode POS, and multi-warehouse analytics to any browser.",
    challenges: [
      "Legacy retail software locked store owners to a single Windows PC with zero real-time branch visibility.",
      "Handling rapid barcode billing queues (100+ items/minute) in a web browser without UI lag.",
      "Ensuring accurate GST tax slabs, return notes, and role-based cashier permissions."
    ],
    solutions: [
      "Architected a keyboard-first POS interface with instant barcode-scanner hooks and optimistic UI updates.",
      "Designed a multi-tenant MongoDB/Prisma schema supporting unlimited branches and real-time stock sync.",
      "Built automated GST-ready invoice PDFs and daily profit/margin analytics dashboards."
    ],
    caseStudyMetrics: [
      { label: "Delivery Timeline", value: "10 Weeks" },
      { label: "Operational Overhead", value: "-40%" },
      { label: "Invoice Speed", value: "< 2 Sec" },
      { label: "Architecture", value: "Multi-Tenant" }
    ],
    review: {
      quote:
        "Switching from offline billing software to VNT Billzer gave us live visibility across all counters. GST filing and stock audits now take minutes instead of days.",
      author: "Ankit Agrawal",
      role: "Retail Operations Partner",
      rating: 5
    }
  },
  {
    slug: "verve-crm",
    title: "Verve CRM",
    subtitle: "Intelligent Client Retain Engine",
    category: "SaaS Products",
    badge: "Sales Automation",
    desc: "Intelligent client relationship management system designed to automate sales pipeline and maximize lead retention.",
    image: "/projects/crm.png",
    bgGradient: "from-[#1B0B2E] via-[#331358] to-[#11071F]",
    glowColor: "rgba(139, 92, 246, 0.35)",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200 font-bold",
    liveUrl: "https://www.vervenovatechcrm.online/login",
    ctaText: "Visit Live Project",
    isApp: false,
    features: ["Sales Automation", "Lead Tracking", "Team Insights"],
    client: "Verve Nova Enterprise Suite & B2B Sales Teams",
    clientLocation: "Noida & Global B2B",
    timeline: "6 Weeks",
    year: "2025",
    techStack: ["Next.js", "Node.js", "MongoDB", "Resend Email", "Role-Based Auth", "Analytics"],
    about:
      "Verve CRM was engineered to eliminate lead leakage in fast-moving B2B sales teams. It centralizes inbound inquiries, automated follow-up reminders, deal stages, and team performance metrics in a single fast workspace.",
    challenges: [
      "Sales reps were losing high-intent leads across WhatsApp, email, and scattered spreadsheets.",
      "Managers lacked real-time visibility into pipeline bottlenecks and follow-up SLAs."
    ],
    solutions: [
      "Built a unified Kanban + tabular lead pipeline with automated stage-change triggers and follow-up reminders.",
      "Added role-based team dashboards tracking conversion velocity, response time, and deal value."
    ],
    caseStudyMetrics: [
      { label: "Delivery Timeline", value: "6 Weeks" },
      { label: "Lead Response", value: "3x Faster" },
      { label: "Follow-up Leakage", value: "0%" },
      { label: "Status", value: "Live SaaS" }
    ],
    review: {
      quote:
        "Having our entire sales pipeline and automated reminders in one clean dashboard transformed how our team closes deals. Zero leads slip through the cracks now.",
      author: "Puneet Kushwaha",
      role: "Principal Systems Architect, Verve Nova",
      rating: 5
    }
  },
  {
    slug: "advance-transcription",
    title: "Advance Transcription",
    subtitle: "Audio Speech-to-Text AI",
    category: "Enterprise & Portals",
    badge: "Utility Software",
    desc: "An easy-to-use software that converts audio files into text quickly. Perfect for meetings, lectures, and corporate interviews.",
    image: "/projects/transcription.png",
    bgGradient: "from-[#190C2C] via-[#2D1650] to-[#0F071C]",
    glowColor: "rgba(168, 85, 247, 0.35)",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200 font-bold",
    liveUrl: "https://www.advancetranscription.com/",
    ctaText: "Visit Live Project",
    isApp: false,
    features: ["Fast Conversion", "Simple Interface", "Secure Storage"],
    client: "Advance Transcription Media Solutions",
    clientLocation: "Global (US / UK / India)",
    timeline: "5 Weeks",
    year: "2025",
    techStack: ["Next.js", "AI Speech Models", "Cloud Storage", "Stripe / Payments", "Tailwind CSS"],
    about:
      "Advance Transcription needed a high-speed, intuitive web SaaS platform where journalists, legal teams, and podcasters could upload long-form audio/video files and receive accurate, editable transcripts in minutes.",
    challenges: [
      "Handling large multi-hour audio file uploads reliably without browser timeouts.",
      "Maintaining high transcription accuracy across diverse accents and noisy meeting recordings."
    ],
    solutions: [
      "Implemented chunked cloud upload pipelines with asynchronous background AI processing and live progress status.",
      "Integrated multi-speaker diarization and an instant in-browser transcript editor with export to DOCX/TXT/SRT."
    ],
    caseStudyMetrics: [
      { label: "Delivery Timeline", value: "5 Weeks" },
      { label: "Turnaround Speed", value: "10x Faster" },
      { label: "Export Formats", value: "DOCX / SRT" },
      { label: "Uptime", value: "99.9%" }
    ],
    review: {
      quote:
        "Working with Verve Nova felt like having an in-house senior engineering squad. Their chunked upload pipeline and cloud optimization cut our monthly AWS bill by 40%.",
      author: "Vivek Mishra",
      role: "Engineering Lead, Advance Transcription",
      rating: 5
    }
  },
  {
    slug: "siora-infra-design",
    title: "Siora Infra Design",
    subtitle: "3D Construction Architecture Portal",
    category: "Enterprise & Portals",
    badge: "Industry Portal",
    desc: "A complete professional portal for construction and design companies to manage projects with interactive 3D web experience.",
    image: "/projects/siora.png",
    bgGradient: "from-[#22160C] via-[#422B18] to-[#140D07]",
    glowColor: "rgba(245, 158, 11, 0.35)",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200 font-bold",
    liveUrl: "https://siorainfradesign.com/",
    ctaText: "Visit Live Project",
    isApp: false,
    features: ["Project Tracking", "3D Architecture", "Client Dashboard"],
    client: "Siora Infra Design Pvt. Ltd.",
    clientLocation: "Delhi NCR, India",
    timeline: "4 Weeks",
    year: "2025",
    techStack: ["Next.js", "Three.js / WebGL", "Framer Motion", "Tailwind CSS", "SEO"],
    about:
      "Siora Infra Design wanted an architectural web presence that stood apart from static construction brochures—combining interactive 3D visuals with a structured project showcase and client inquiry portal.",
    challenges: [
      "Rendering rich architectural visuals and interactive 3D elements smoothly across desktop and mobile devices.",
      "Structuring complex infrastructure services so enterprise clients can evaluate capabilities in seconds."
    ],
    solutions: [
      "Built lightweight Three.js interactive scenes paired with GPU-accelerated Framer Motion transitions.",
      "Designed a clean project showcase and instant consultation funnel tailored for B2B infrastructure clients."
    ],
    caseStudyMetrics: [
      { label: "Delivery Timeline", value: "4 Weeks" },
      { label: "Client Inquiries", value: "+180%" },
      { label: "Visual Experience", value: "Interactive 3D" },
      { label: "Performance", value: "95+ Score" }
    ],
    review: {
      quote:
        "The web portal Verve Nova built for our architectural firm is unmatched in visual clarity and speed. It immediately elevated how enterprise clients view our work.",
      author: "Ar. S. Agnihotri",
      role: "Principal Partner, Siora Infra Design",
      rating: 5
    }
  }
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projectsData.find((p) => p.slug === slug);
}

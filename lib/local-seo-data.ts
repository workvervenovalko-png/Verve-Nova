export interface LocalSeoPage {
  slug: string;
  city: string;
  region: string;
  primaryKeyword: string;
  title: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  corridors: string[];
  deliverables: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  keywords: string[];
}

export const localSeoPages: LocalSeoPage[] = [
  {
    slug: "software-development-company-noida",
    city: "Noida",
    region: "Sector 62 & Delhi NCR",
    primaryKeyword: "Software Development Company in Noida",
    title: "Best Software Development Company in Noida (Sector 62) | Verve Nova",
    metaDescription:
      "Looking for a trusted software development company in Noida? Verve Nova Technologies (Sector 62, Noida) builds custom SaaS, web platforms, mobile apps & AI systems with 100% IP ownership.",
    heroHeadline: "Custom Software Development Company in Noida",
    heroSubheadline:
      "Based in Sector 62, Electronic City, Noida — we partner with startups and enterprises across Noida & Delhi NCR to engineer scalable web apps, SaaS platforms, and AI automation.",
    corridors: ["Sector 62", "Sector 63", "Noida Expressway", "Sector 18", "Film City", "Greater Noida West"],
    deliverables: [
      { title: "Custom SaaS & Web Platforms", desc: "Next.js, React, Node.js, and Python platforms engineered for sub-second speed and enterprise scale." },
      { title: "Enterprise CRM & ERP", desc: "Bespoke internal dashboards, billing POS (VNT Billzer), and automated workflow engines." },
      { title: "Dedicated Noida Engineering Squads", desc: "In-person & hybrid sprint reviews from our Sector 62 Noida hub with transparent weekly milestones." },
      { title: "100% NDA & IP Ownership", desc: "MSME-registered (UDYAM-UP-10-0047070) with complete source code transfer on delivery." }
    ],
    faqs: [
      {
        q: "Where is Verve Nova Technologies located in Noida?",
        a: "Our main office and engineering hub is located at Sector 62, Electronic City, Noida, Uttar Pradesh 201301. Clients across Noida, Delhi NCR, and Gurgaon can book in-person or virtual consultations."
      },
      {
        q: "How much does custom software development cost in Noida?",
        a: "Startup MVPs and business platforms typically start with competitive milestone packages, while full-scale enterprise SaaS and multi-app ecosystems are scoped transparently with zero hidden fees."
      },
      {
        q: "Do you sign an NDA and transfer 100% source code IP?",
        a: "Yes. Every client engagement is backed by a mutual NDA and 100% intellectual property transfer upon milestone completion."
      }
    ],
    keywords: [
      "Software Development Company in Noida",
      "Best Software Company in Sector 62 Noida",
      "Custom Software Development Noida",
      "IT Company in Noida",
      "Hire Software Developers Noida"
    ]
  },
  {
    slug: "mobile-app-development-company-noida",
    city: "Noida",
    region: "Delhi NCR",
    primaryKeyword: "Mobile App Development Company in Noida",
    title: "Mobile App Development Company in Noida — iOS, Android & Flutter",
    metaDescription:
      "Top mobile app development company in Noida & Delhi NCR. We build Play Store & App Store apps using Flutter & React Native—proven by ChotU & ServiceHub.",
    heroHeadline: "Mobile App Development Company in Noida",
    heroSubheadline:
      "From hyperlocal quick-commerce apps (ChotU) to Play Store-live on-demand marketplaces (ServiceHub), we engineer fast, crash-free Android and iOS apps from Sector 62, Noida.",
    corridors: ["Sector 62 Noida", "Sector 63", "Noida Expressway", "Indirapuram", "Delhi NCR", "Gurgaon"],
    deliverables: [
      { title: "Flutter & React Native Apps", desc: "Single-codebase iOS & Android apps with native 60fps performance and 40% faster launch." },
      { title: "Real-Time Tracking & Dispatch", desc: "Geofenced delivery, live socket tracking, OTP verification, and FCM siren push notifications." },
      { title: "Play Store & App Store Launch", desc: "End-to-end compliance, store listing optimization, and production release management." },
      { title: "Payment & Wallet Integration", desc: "Seamless Razorpay, UPI, and dual customer-partner wallet ledgers." }
    ],
    faqs: [
      {
        q: "How long does it take to build a mobile app in Noida?",
        a: "Standard MVP mobile apps take 4 to 6 weeks, while multi-app ecosystems (Customer, Merchant & Rider apps like ChotU) take 6 to 8 weeks."
      },
      {
        q: "Have you launched live apps on Google Play Store?",
        a: "Yes, apps engineered by Verve Nova—including ServiceHub—are live in production on the Google Play Store."
      }
    ],
    keywords: [
      "Mobile App Development Company in Noida",
      "Android App Development Noida",
      "Flutter App Development Company Delhi NCR",
      "iOS App Developers Noida"
    ]
  },
  {
    slug: "website-development-company-noida",
    city: "Noida",
    region: "Delhi NCR",
    primaryKeyword: "Website Development Company in Noida",
    title: "Website Development Company in Noida — SEO-First Next.js & E-Commerce",
    metaDescription:
      "High-converting website development company in Noida. Verve Nova builds ultra-fast Next.js business websites, D2C e-commerce stores (COCOON), and 3D enterprise portals.",
    heroHeadline: "Website Development Company in Noida",
    heroSubheadline:
      "We build SEO-engineered Next.js websites, D2C e-commerce boutiques (like COCOON), and 3D corporate portals (like Siora Infra Design) designed to rank and convert.",
    corridors: ["Sector 62 Noida", "Sector 18", "Noida Expressway", "South Delhi", "Connaught Place", "Faridabad"],
    deliverables: [
      { title: "SEO-First Next.js Websites", desc: "95+ Core Web Vitals, clean Schema.org JSON-LD, and server-side rendering built for Google Page 1." },
      { title: "D2C E-Commerce Storefronts", desc: "Custom online stores with fast UPI/card checkout, variant management, and automated order flows." },
      { title: "3D & Interactive Brand Portals", desc: "WebGL and smooth motion experiences that elevate B2B enterprise credibility." },
      { title: "Conversion & Lead Funnels", desc: "WhatsApp, CRM, and automated email inquiry routing so zero leads are missed." }
    ],
    faqs: [
      {
        q: "Why choose Next.js over basic WordPress templates?",
        a: "Custom Next.js websites load 3–5x faster, score 95+ on Google Core Web Vitals, have zero plugin vulnerabilities, and rank significantly better for competitive Noida/NCR keywords."
      },
      {
        q: "How quickly can you launch a business or e-commerce website?",
        a: "Custom business websites and D2C e-commerce stores typically launch in 1 to 3 weeks."
      }
    ],
    keywords: [
      "Website Development Company in Noida",
      "Web Design Agency Sector 62 Noida",
      "Next.js Development Company Noida",
      "E-commerce Website Development Delhi NCR"
    ]
  },
  {
    slug: "ai-automation-company-delhi-ncr",
    city: "Delhi NCR",
    region: "Noida, Delhi & Gurgaon",
    primaryKeyword: "AI Automation & Agentic AI Company in Delhi NCR",
    title: "Agentic AI & AI Automation Company in Delhi NCR & Noida | Verve Nova",
    metaDescription:
      "Leading AI development & Agentic AI automation agency in Delhi NCR & Noida. Custom LLM workflows, AI chatbots, RAG knowledge bases, and speech-to-text SaaS.",
    heroHeadline: "Agentic AI & Automation Agency in Delhi NCR",
    heroSubheadline:
      "Automate customer support, sales qualification, and internal operations with custom LLM agents and RAG pipelines built by our Noida engineering team.",
    corridors: ["Noida Sector 62", "New Delhi", "Gurgaon Cyber City", "Okhla", "Nehru Place", "Greater Noida"],
    deliverables: [
      { title: "Autonomous Multi-Agent Workflows", desc: "AI agents that connect to your CRM, WhatsApp, email, and databases to execute tasks end-to-end." },
      { title: "Custom RAG & Enterprise Chatbots", desc: "Private AI assistants trained securely on your company PDFs, SOPs, and product catalogs." },
      { title: "AI SaaS Product Engineering", desc: "Production AI platforms like Advance Transcription with chunked pipelines and low-latency APIs." },
      { title: "Data Privacy & Guardrails", desc: "Strict PII redaction, role-based access, and zero training on your private business data." }
    ],
    faqs: [
      {
        q: "What business processes can Agentic AI automate?",
        a: "Lead qualification, WhatsApp/web customer support, automated invoicing, document extraction, and internal reporting—often cutting manual ops work by 60%+."
      }
    ],
    keywords: [
      "AI Development Company in Delhi NCR",
      "Agentic AI Agency Noida",
      "AI Automation Company India",
      "Custom AI Chatbot Development Noida"
    ]
  },
  {
    slug: "software-development-company-greater-noida",
    city: "Greater Noida",
    region: "Knowledge Park & Yamuna Expressway",
    primaryKeyword: "Software Development Company in Greater Noida",
    title: "Software & Web Development Company in Greater Noida | Verve Nova",
    metaDescription:
      "Trusted software, mobile app & ERP development company serving Greater Noida, Knowledge Park, and Noida Extension. MSME registered with full IP ownership.",
    heroHeadline: "Software Development Partner for Greater Noida",
    heroSubheadline:
      "Serving universities, manufacturing units, real-estate developers, and startups across Greater Noida, Pari Chowk, and Noida Extension from our nearby Sector 62 hub.",
    corridors: ["Knowledge Park", "Pari Chowk", "Greater Noida West", "Techzone IV", "Yamuna Expressway"],
    deliverables: [
      { title: "EdTech & Campus Portals", desc: "Learning management, attendance, assessment, and automated certificate verification systems." },
      { title: "Manufacturing & Inventory ERP", desc: "Custom Verve ERP and VNT Billzer deployments for multi-warehouse operations." },
      { title: "Real Estate & Infra Portals", desc: "Interactive 3D property showcases and CRM lead-tracking portals." }
    ],
    faqs: [
      {
        q: "Do you provide on-site meetings in Greater Noida?",
        a: "Yes, our Sector 62 Noida engineering hub is 20–25 minutes from Greater Noida, making on-site discovery and sprint reviews seamless."
      }
    ],
    keywords: [
      "Software Development Company in Greater Noida",
      "Web Development Greater Noida West",
      "ERP Software Company Greater Noida"
    ]
  },
  {
    slug: "software-development-company-gurgaon",
    city: "Gurgaon",
    region: "Cyber City, Golf Course Road & Delhi NCR",
    primaryKeyword: "Software Development Company in Gurgaon",
    title: "Software & SaaS Development Company in Gurgaon | Verve Nova",
    metaDescription:
      "Enterprise SaaS, FinTech, mobile app, and Agentic AI development for Gurgaon startups and enterprises. Fast milestone delivery from Verve Nova Technologies.",
    heroHeadline: "Enterprise Software & AI Engineering for Gurgaon",
    heroSubheadline:
      "Helping Gurgaon startups, D2C brands, and Cyber City enterprises ship high-scale SaaS platforms, mobile apps, and AI automation 2x faster.",
    corridors: ["DLF Cyber City", "Golf Course Road", "Udyog Vihar", "Sohna Road", "MG Road"],
    deliverables: [
      { title: "FinTech & SaaS MVP Sprints", desc: "Rapid 3–6 week MVP engineering built to pass investor technical due diligence." },
      { title: "Cloud FinOps & Kubernetes", desc: "AWS & GCP architecture optimization cutting monthly cloud spend by up to 40%." },
      { title: "VAPT & Security Compliance", desc: "Comprehensive vulnerability audits and zero-trust API hardening." }
    ],
    faqs: [
      {
        q: "Why do Gurgaon startups partner with Verve Nova?",
        a: "You get senior full-stack, mobile, and AI architects from our Delhi NCR hub at transparent milestone pricing—without big-agency bloat."
      }
    ],
    keywords: [
      "Software Development Company in Gurgaon",
      "SaaS Development Agency Gurgaon",
      "AI Development Company Cyber City Gurgaon"
    ]
  }
];

export function getLocalSeoPage(slug: string): LocalSeoPage | undefined {
  return localSeoPages.find((p) => p.slug === slug);
}

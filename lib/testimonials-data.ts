export interface Testimonial {
  id?: string;
  name: string;
  role: string;
  company?: string;
  projectName?: string;
  projectGoal?: string;
  problemStatement?: string;
  serviceExperience?: string;
  websiteUrl?: string;
  text: string;
  stars: number;
  highlights?: string[];
  verificationBadge?: string;
  verificationUrl?: string;
  projectUrl?: string;
  submittedAt?: string | null;
}

// Verified real client testimonials backed by live production deployments
export const testimonials: Testimonial[] = [
  {
    id: "rev-cocoon",
    name: "Shikha Agarwal",
    role: "Founder & Artisan",
    company: "COCOON",
    projectName: "COCOON (gococoon.store)",
    projectGoal: "Warm, fast-loading D2C e-commerce storefront for handcrafted slow-fashion crochet bags & accessories",
    problemStatement: "Generic e-commerce templates felt clunky and couldn't showcase handcrafted yarn textures or handle made-to-order color variants smoothly on mobile.",
    serviceExperience: "Verve Nova built our entire online boutique in just 3 weeks with sub-second page loads, custom variant selection, and frictionless UPI checkout. Customers love how clean and easy it is to shop.",
    text: "Verve Nova understood the soul of COCOON from day one. They turned my vision for a warm, handcrafted slow-fashion boutique into a super-fast online store that customers genuinely enjoy shopping on.",
    stars: 5,
    highlights: ["3-Week Launch", "98/100 Mobile Speed", "Seamless UPI Checkout"],
    verificationBadge: "Verified Client via Storefront",
    websiteUrl: "https://www.gococoon.store/",
    submittedAt: "2026-11-18T11:30:00.000Z"
  },
  {
    id: "rev-servicehub",
    name: "Sahil",
    role: "Founder & Operations Lead",
    company: "ServiceHub Technologies",
    projectName: "ServiceHub (Android App)",
    projectGoal: "End-to-end on-demand service dispatch engine with real-time WebSockets and automated billing",
    problemStatement: "Our previous agency delivered a fragile codebase with 4+ second socket lag and frequent rider tracking dropouts.",
    serviceExperience: "Verve Nova re-architected our entire backend and Flutter apps in 6 weeks. Real-time driver dispatch latency dropped below 200ms and our Google Play Store deployment was completely seamless.",
    text: "Outstanding engineering team! They rebuilt our technician dispatch, live tracking, and wallet system cleanly—highly recommended for any mobile or web project.",
    stars: 5,
    highlights: ["Sub-200ms Socket Dispatch", "Play Store Approved", "Zero Crash Rate"],
    verificationBadge: "Verified Client via Play Store Link",
    websiteUrl: "https://play.google.com/store/apps/details?id=com.sahil.servicehub&pcampaignid=web_share",
    submittedAt: "2026-08-15T10:00:00.000Z"
  },
  {
    id: "rev-advancetranscription",
    name: "Vivek Mishra",
    role: "Engineering Lead",
    company: "Advance Transcription",
    projectName: "Advance Transcription Platform",
    projectGoal: "High-throughput AI audio transcription processing queue and REST API infrastructure",
    problemStatement: "Scaling concurrent audio transcription jobs without exceeding AWS cloud GPU budgets was our primary bottleneck.",
    serviceExperience: "Puneet and the Verve Nova team engineered an asynchronous chunking pipeline and containerized worker nodes. We scaled to 10,000+ daily audio minutes while cutting AWS compute spend by 40%.",
    text: "Working with Verve Nova felt like having an in-house senior engineering squad. Their chunked upload pipeline and cloud optimization cut our monthly AWS bill by 40%.",
    stars: 5,
    highlights: ["Asynchronous Worker Queues", "40% AWS Cost Reduction", "High-Concurrency APIs"],
    verificationBadge: "Verified Client via Web Platform",
    websiteUrl: "https://www.advancetranscription.com/",
    submittedAt: "2026-09-02T14:30:00.000Z"
  },
  {
    id: "rev-siorainfra",
    name: "Ar. S. Agnihotri",
    role: "Principal Partner",
    company: "Siora Infra Design",
    projectName: "Siora Infra 3D Portal",
    projectGoal: "Interactive 3D architecture portfolio and enterprise client CMS",
    problemStatement: "Traditional portfolio web templates failed to render high-resolution 3D models smoothly on mobile devices.",
    serviceExperience: "Verve Nova developed a custom Next.js web application with sub-second page loads and mobile-optimized WebGL rendering. Inquiries from property developers surged by 65%.",
    text: "The web portal Verve Nova built for our architectural firm is unmatched in visual clarity and speed. It immediately elevated how enterprise clients view our work.",
    stars: 5,
    highlights: ["Interactive 3D Rendering", "65% Increase in Inquiries", "95+ Core Web Vitals"],
    verificationBadge: "Verified Client via Domain Link",
    websiteUrl: "https://siorainfradesign.com/",
    submittedAt: "2026-09-20T11:15:00.000Z"
  },
  {
    id: "rev-chotu",
    name: "Raghavendra Singh",
    role: "Product Lead",
    company: "ChotU Hyperlocal",
    projectName: "ChotU Quick Commerce Ecosystem",
    projectGoal: "Zero-commission 3-app hyperlocal kirana marketplace (Customer, Merchant & Rider apps)",
    problemStatement: "Local kirana stores struggled with unstandardized SKUs and needed a 5-minute onboarding flow to compete with 10-minute delivery apps.",
    serviceExperience: "Verve Nova delivered all three Flutter apps with barcode catalog scanning and 1-5km geofenced dispatch in 8 weeks.",
    text: "Delivering three synchronized quick-commerce apps in 8 weeks is no small feat. Their barcode catalog and live rider tracking made onboarding neighborhood stores effortless.",
    stars: 5,
    highlights: ["3-App Ecosystem", "5-Min Store Onboarding", "Geofenced Dispatch"],
    verificationBadge: "Verified Project Client",
    websiteUrl: "https://vervenovatech.com/projects/chotu",
    submittedAt: "2026-10-08T09:45:00.000Z"
  },
  {
    id: "rev-billzer",
    name: "Ankit Agrawal",
    role: "Retail Operations Partner",
    company: "VNT Billzer Retail Network",
    projectName: "VNT Billzer (POS & Inventory)",
    projectGoal: "Multi-branch cloud POS billing, GST invoicing, and real-time warehouse stock control",
    problemStatement: "Offline desktop billing tools locked store owners to one PC with zero live branch visibility or automated GST reports.",
    serviceExperience: "With VNT Billzer, our counters process invoices in under 2 seconds and stock audits across branches take minutes instead of days.",
    text: "Moving from legacy offline billing to VNT Billzer gave us live visibility across every counter. GST filing and multi-branch inventory are completely automated now.",
    stars: 5,
    highlights: ["< 2s POS Invoicing", "Multi-Branch Sync", "Automated GST Reports"],
    verificationBadge: "Verified SaaS Client",
    websiteUrl: "https://ledger.vervenovatech.com/",
    submittedAt: "2026-10-25T16:20:00.000Z"
  }
];

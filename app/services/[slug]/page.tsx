import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceTemplate } from "@/components/service-template";
import { servicesData } from "@/lib/services-data";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for better performance (SSG)
export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

import Script from "next/script";

const specializedServiceMetadata: Record<string, { title: string; desc: string; keywords: string[] }> = {
  "web-applications": {
    title: "Website Development Company | Next.js & React JS Development Services",
    desc: "Top-rated website development company in Noida & Delhi NCR. Full-stack custom web development services using React JS, Next.js, and Node.js for startups and enterprises.",
    keywords: [
      "Website Development Company",
      "Web Development Agency",
      "Custom Website Development Services",
      "Full Stack Development Company",
      "E-commerce Website Development Company",
      "Business Website Development",
      "React JS Development Company",
      "Next.js Development Company",
      "MERN Stack Development Company",
      "Web Development Company in Noida",
      "Looking for a company to develop my business website"
    ]
  },
  "mobile-applications": {
    title: "Mobile App Development Company in Noida | Android, iOS & Flutter Apps",
    desc: "Leading mobile app development company in Noida & Delhi NCR. Custom iOS, Android, Flutter, and React Native mobile applications engineered for high performance.",
    keywords: [
      "Mobile App Development Company",
      "Android App Development Company",
      "iOS App Development Company",
      "Custom Mobile App Development",
      "Cross Platform App Development",
      "Flutter App Development Company",
      "React Native Development Company",
      "App Development Company in Noida",
      "Mobile app development company near me",
      "Mobile App Development Services"
    ]
  },
  "ai-chatbots": {
    title: "AI Chatbot Development Company | Conversational AI & Agentic Bots",
    desc: "Premier AI chatbot development company in Noida. We build intelligent conversational agents, customer support bots, and LLM-powered enterprise chatbots.",
    keywords: [
      "AI Chatbot Development Company",
      "AI Development Company",
      "Conversational AI",
      "AI Automation Agency",
      "Generative AI Development Company",
      "Hire an AI development agency",
      "AI Integration Services"
    ]
  },
  "workflow-automation": {
    title: "AI Automation Agency & Business Workflow Automation Services",
    desc: "Enterprise AI automation agency in Noida & Delhi NCR. Automate business workflows, repetitive operations, and enterprise tasks with intelligent automation.",
    keywords: [
      "AI Automation Agency",
      "Artificial Intelligence Development Services",
      "Agentic AI Development Company",
      "Business Automation",
      "Workflow Automation",
      "AI Development Company in Delhi NCR"
    ]
  },
  "intelligent-systems": {
    title: "Agentic AI Development Company & Machine Learning Systems",
    desc: "Agentic AI development company in Noida & Delhi NCR. Autonomous AI agents, custom machine learning models, and predictive data intelligence systems.",
    keywords: [
      "Agentic AI Development Company",
      "Agentic AI Development Agency",
      "AI Development Company",
      "Machine Learning Development Company",
      "Data Science Consulting Company",
      "AI Integration Services",
      "Generative AI Development Company"
    ]
  },
  "enterprise-software": {
    title: "Custom Software Development Company | Enterprise Software Architecture",
    desc: "High-concurrency custom software development company in Noida & Delhi NCR. Scalable microservices, distributed systems, and enterprise architecture.",
    keywords: [
      "Software Development Company",
      "Custom Software Development Company",
      "Software Development Agency",
      "Software Development Services",
      "Software Development Firm",
      "Software Development Company in Noida",
      "Outsource Software Development",
      "IT Solutions Company"
    ]
  },
  "custom-platforms": {
    title: "Custom Software Developers for Hire & SaaS Product Engineering",
    desc: "Need a team to build SaaS products? Hire expert custom software developers in Noida. Scalable cloud architectures, multi-tenant SaaS, and API systems.",
    keywords: [
      "Need a team to build SaaS product",
      "Custom Software Developers for Hire",
      "Hire Software Development Company",
      "Software Development Company for Startups",
      "Affordable custom software development services",
      "Software Development Partner"
    ]
  },
  "crm-development": {
    title: "Custom CRM Development Company | Enterprise CRM Solutions",
    desc: "Custom CRM development company in Noida. Tailored client relationship management platforms, pipeline automation, and enterprise integrations.",
    keywords: [
      "Custom CRM Development Company",
      "CRM Development Services",
      "Enterprise CRM",
      "IT Company in Noida",
      "Business Automation"
    ]
  },
  "erp-solutions": {
    title: "Custom ERP Development Company | Business Management Solutions",
    desc: "Custom ERP development company in Noida & Delhi NCR. Unified inventory, billing, multi-branch operations, and institutional reporting platforms.",
    keywords: [
      "Custom ERP Development Company",
      "ERP Solutions",
      "Enterprise Software Development",
      "IT Solutions Company in Noida",
      "Business Process Automation"
    ]
  },
  "seo": {
    title: "Enterprise SEO Agency & Organic Growth Consulting in Noida",
    desc: "Data-driven SEO agency in Noida & Delhi NCR. Technical SEO audits, programmatic SEO, Core Web Vitals optimization, and high-intent organic rankings.",
    keywords: [
      "SEO Company in Noida",
      "Enterprise SEO Services",
      "Web Development and SEO Company",
      "Digital Marketing Agency",
      "Performance Marketing"
    ]
  },
  "customer-support-bpo": {
    title: "Managed Customer Support & CX Operations (BPO) | Verve Nova",
    desc: "Dedicated remote customer support & BPO pods in Noida & Delhi NCR. WhatsApp, Email, Live Chat, D2C order/COD support, and voice operations with 7-day coverage.",
    keywords: [
      "Customer Support Outsourcing India",
      "Managed CX Services Noida",
      "D2C WhatsApp Support Team",
      "BPO Customer Support Partner",
      "Omnichannel Support Outsourcing"
    ]
  },
  "technical-support": {
    title: "Tier-1 & Tier-2 Technical Support Pods for SaaS | Verve Nova",
    desc: "Engineering-backed Tier-1 and Tier-2 technical support teams for SaaS startups and app makers. Helpdesk ops (Zendesk/Intercom), API/log debugging, and onboarding.",
    keywords: [
      "SaaS Technical Support Outsourcing India",
      "Tier 1 Tier 2 Tech Support Team",
      "Outsourced Helpdesk Support",
      "Customer Onboarding Support Pod",
      "Application Maintenance Support"
    ]
  },
  "virtual-operations": {
    title: "Managed Support Pods & White-Label BPO Overflow | Verve Nova",
    desc: "Flexible 1–5+ seat remote customer support and virtual operations pods for startups, D2C brands, and agencies. NDA-protected with a 1-week pilot option.",
    keywords: [
      "Dedicated Support Pod India",
      "White Label BPO Overflow Partner",
      "Remote Customer Operations Team",
      "Startup Support Outsourcing"
    ]
  }
};

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    return {
      title: "Service Not Found | Verve Nova Technologies",
    };
  }

  const specialized = specializedServiceMetadata[slug];
  const pageTitle = specialized ? specialized.title : `${service.title} | Software Development Services | Verve Nova`;
  const pageDesc = specialized ? specialized.desc : (service.overview.length > 160 ? `${service.overview.slice(0, 157)}...` : service.overview);
  const pageKeywords = specialized ? specialized.keywords : [
    service.title,
    `${service.title} services`,
    ...service.capabilities,
    "Software Development Company in Noida",
    "Custom Software Development Company",
    "Verve Nova Technologies"
  ];

  const canonicalUrl = `https://vervenovatech.com/services/${slug}`;

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: pageKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${pageTitle} | Verve Nova Technologies`,
      description: pageDesc,
      url: canonicalUrl,
      siteName: "Verve Nova Technologies",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${service.title} - Verve Nova Technologies`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDesc,
      creator: "@vervenova",
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  const specialized = specializedServiceMetadata[slug];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": specialized ? specialized.title : service.title,
    "description": service.overview,
    "provider": {
      "@type": "ProfessionalService",
      "name": "Verve Nova Technologies",
      "telephone": "+91-7380663685",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Sector 62",
        "addressLocality": "Noida",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "201301",
        "addressCountry": "IN"
      }
    },
    "areaServed": [
      "Noida",
      "Delhi NCR",
      "Greater Noida",
      "Gurgaon",
      "Ghaziabad",
      "Lucknow",
      "India",
      "Global"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": service.deliverableLabel,
      "itemListElement": service.deliverables.map((d) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": d.title,
          "description": d.description
        }
      }))
    }
  };

  const faqSchema = service.faqs && service.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": service.faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  } : null;

  return (
    <>
      <Script
        id={`service-ld-${slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <Script
          id={`service-faq-ld-${slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ServiceTemplate
        title={service.title}
        subtitle={service.subtitle}
        overview={service.overview}
        deliverables={service.deliverables}
        capabilities={service.capabilities}
        ctaText={service.ctaText}
        deliverableLabel={service.deliverableLabel}
        detailedSections={service.detailedSections}
        tools={service.tools}
        pricingSummary={service.pricingSummary}
        faqs={service.faqs}
      />
    </>
  );
}

import { Metadata } from "next";

const productMetadata: Record<string, { title: string; desc: string; keywords: string[] }> = {
  "verve-ledger": {
    title: "VNT Billzer - Cloud POS & Retail Inventory Management SaaS | Verve Nova",
    desc: "Institutional-grade SaaS billing, POS, and inventory management software engineered for retail chains, wholesalers, and multi-warehouse operations.",
    keywords: [
      "VNT Billzer",
      "Verve Ledger",
      "Retail Billing Software",
      "Cloud POS System",
      "Inventory Management Software",
      "Multi-tenant SaaS Platform",
      "Software Development Company in Noida"
    ]
  },
  "verve-crm": {
    title: "Verve CRM - Intelligent Client Pipeline & Sales Automation | Verve Nova",
    desc: "Enterprise client relationship management platform with omnichannel communication, automated lead pipelines, and AI performance intelligence.",
    keywords: [
      "Verve CRM",
      "Custom CRM Development Company",
      "Enterprise CRM Platform",
      "Sales Pipeline Automation",
      "Lead Generation Software",
      "Custom Software Development Services"
    ]
  },
  "verve-erp": {
    title: "Verve ERP - Enterprise Resource Planning & Operations Core | Verve Nova",
    desc: "Unified ERP software suite coordinating procurement, human resources, accounting, and automated cross-departmental operations at scale.",
    keywords: [
      "Verve ERP",
      "Custom ERP Development Company",
      "Enterprise ERP Software",
      "Business Management Platform",
      "Operations Automation Software",
      "IT Solutions Company in Noida"
    ]
  }
};

interface ProductLayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const prod = productMetadata[slug];

  if (!prod) {
    return {
      title: "Product Suite | Verve Nova Technologies",
      description: "Proprietary enterprise SaaS products engineered by Verve Nova Technologies."
    };
  }

  const canonicalUrl = `https://vervenovatech.com/products/${slug}`;

  return {
    title: prod.title,
    description: prod.desc,
    keywords: prod.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${prod.title} | Verve Nova Technologies`,
      description: prod.desc,
      url: canonicalUrl,
      siteName: "Verve Nova Technologies",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${prod.title} - Verve Nova Technologies`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: prod.title,
      description: prod.desc,
      creator: "@vervenova",
    },
  };
}

export default function ProductSlugLayout({ children }: { children: React.ReactNode }) {
  return children;
}


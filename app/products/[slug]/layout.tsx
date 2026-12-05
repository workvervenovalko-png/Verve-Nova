import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

const productMeta: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  "verve-ledger": {
    title: "VNT Billzer — Smart POS, Billing & Inventory SaaS Platform",
    description:
      "VNT Billzer by Verve Nova Technologies is an institutional-grade SaaS billing, GST compliance, and multi-warehouse inventory platform with neural analytics.",
    keywords: [
      "VNT Billzer",
      "Smart POS Billing Software India",
      "GST Billing Inventory SaaS",
      "Retail Management Software Noida",
    ],
  },
  "verve-crm": {
    title: "Verve CRM — Intelligent Sales Pipeline & Client Management SaaS",
    description:
      "Verve CRM automates lead tracking, follow-ups, and sales pipelines so high-growth teams close more deals faster.",
    keywords: [
      "Verve CRM",
      "Custom CRM Software India",
      "Sales Pipeline Automation SaaS",
      "B2B Client Management Platform",
    ],
  },
  "verve-erp": {
    title: "Verve ERP — Enterprise Resource Planning & Operations Suite",
    description:
      "Verve ERP integrates logistics, HR, finance, and production into one unified enterprise orchestration platform.",
    keywords: [
      "Verve ERP",
      "Enterprise Resource Planning Software India",
      "Custom ERP Development Noida",
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = productMeta[slug] ?? {
    title: "Enterprise SaaS Product Suite",
    description:
      "Standardized, high-authority SaaS products engineered by Verve Nova Technologies.",
    keywords: ["Verve Nova SaaS", "Enterprise Software India"],
  };

  return buildPageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/products/${slug}`,
    keywords: meta.keywords,
  });
}

export default function ProductSlugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

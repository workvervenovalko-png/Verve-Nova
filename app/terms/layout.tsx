import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Service | Verve Nova Technologies",
  description:
    "Terms of Service governing software development, SaaS products, and consulting engagements with Verve Nova Technologies.",
  path: "/terms",
});

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

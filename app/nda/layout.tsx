import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "NDA & Intellectual Property Confidentiality | Verve Nova Technologies",
  description:
    "Learn how Verve Nova Technologies protects client source code, trade secrets, and 100% IP ownership under strict Non-Disclosure Agreements.",
  path: "/nda",
});

export default function NdaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

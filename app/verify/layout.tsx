import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Verify Certificate & Credential ID | Verve Nova Technologies",
  description:
    "Instantly verify internship certificates, employee credentials, and official documents issued by Verve Nova Technologies.",
  path: "/verify",
  keywords: [
    "Verify Verve Nova Certificate",
    "Internship Certificate Verification",
  ],
});

export default function VerifyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

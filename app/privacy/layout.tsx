import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Verve Nova Technologies",
  description:
    "Privacy Policy for Verve Nova Technologies detailing how we collect, process, and safeguard user and client data.",
  path: "/privacy",
});

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

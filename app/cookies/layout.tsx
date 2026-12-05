import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Cookie Policy | Verve Nova Technologies",
  description:
    "Cookie Policy explaining how Verve Nova Technologies uses essential and analytics cookies to improve website performance.",
  path: "/cookies",
});

export default function CookiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

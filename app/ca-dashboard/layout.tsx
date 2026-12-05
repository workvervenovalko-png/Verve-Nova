import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Campus Ambassador Dashboard | Verve Nova Technologies",
  description: "Internal Campus Ambassador dashboard.",
  path: "/ca-dashboard",
  noIndex: true,
});

export default function CaDashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

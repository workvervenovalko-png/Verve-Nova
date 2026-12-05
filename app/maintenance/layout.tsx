import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Scheduled Maintenance | Verve Nova Technologies",
  description: "System maintenance notice.",
  path: "/maintenance",
  noIndex: true,
});

export default function MaintenanceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

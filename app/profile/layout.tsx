import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "User Profile | Verve Nova Technologies",
  description: "User account profile.",
  path: "/profile",
  noIndex: true,
});

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

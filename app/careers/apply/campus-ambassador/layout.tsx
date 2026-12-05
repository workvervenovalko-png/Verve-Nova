import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Campus Ambassador Program | Verve Nova Technologies",
  description:
    "Join the Verve Nova Technologies Campus Ambassador Program. Lead tech communities, organize workshops, and unlock exclusive mentorship and rewards.",
  path: "/careers/apply/campus-ambassador",
  keywords: [
    "Campus Ambassador Program India",
    "Tech Student Ambassador",
    "Verve Nova Campus Ambassador",
  ],
});

export default function CampusAmbassadorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

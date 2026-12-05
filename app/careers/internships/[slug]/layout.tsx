import type { Metadata } from "next";
import { internshipRoles } from "@/lib/internship-data";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = internshipRoles[slug];

  if (!role) {
    return buildPageMetadata({
      title: "Engineering Internship Program | Verve Nova Careers",
      description:
        "Apply for hands-on software engineering, AI, and UI/UX internships at Verve Nova Technologies.",
      path: `/careers/internships/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${role.title} Internship (${role.duration}) | Verve Nova Careers`,
    description: `${role.shortDesc} Tech stack: ${role.techStack.join(", ")}. Apply now for mentorship and PPO opportunities at Verve Nova Technologies.`,
    path: `/careers/internships/${slug}`,
    keywords: [
      `${role.title} Internship`,
      `${role.title} Internship Noida`,
      ...role.techStack.map((t) => `${t} Internship`),
      "Verve Nova Technologies Careers",
    ],
  });
}

export default function InternshipSlugLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

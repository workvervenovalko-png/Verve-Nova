import { NextRequest, NextResponse } from "next/server";

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|feed\\.xml|manifest\\.webmanifest|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|pdf|txt|xml|json)).*)",
  ],
};

const CAREERS_PORTAL_PREFIXES = [
  "/careers",
  "/admin",
  "/assessment",
  "/ca-dashboard",
  "/profile",
];

const CORPORATE_ONLY_PREFIXES = [
  "/about",
  "/services",
  "/projects",
  "/blog",
  "/contact",
  "/pricing",
  "/case-studies",
  "/testimonials",
  "/reviews",
  "/industries",
  "/locations",
  "/products",
  "/software-engineering",
  "/ai-automation",
  "/cloud-infrastructure",
  "/cybersecurity",
  "/digital-experience",
  "/enterprise-solutions",
  "/bpo",
];

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") || "").toLowerCase();
  const { pathname, search } = req.nextUrl;

  // Serve dedicated BPO & CX portal when accessed via bpo.* or cx.* subdomain
  if ((host.startsWith("bpo.") || host.startsWith("cx.")) && pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/bpo";
    return NextResponse.rewrite(url);
  }

  // Dedicated Careers, Candidate Portal & Admin subdomain (careers.vervenovatech.com)
  if (host.startsWith("careers.")) {
    if (pathname === "/") {
      const url = req.nextUrl.clone();
      url.pathname = "/careers";
      return NextResponse.rewrite(url);
    }

    if (
      pathname === "/auth" ||
      pathname.startsWith("/apply/") ||
      pathname.startsWith("/internships/") ||
      pathname.startsWith("/audit/")
    ) {
      const url = req.nextUrl.clone();
      url.pathname = `/careers${pathname}`;
      return NextResponse.rewrite(url);
    }

    // Send corporate marketing routes back to main domain
    if (
      host.endsWith("vervenovatech.com") &&
      CORPORATE_ONLY_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
      )
    ) {
      return NextResponse.redirect(
        `https://vervenovatech.com${pathname}${search}`,
        308
      );
    }

    return NextResponse.next();
  }

  // In production on main domain, redirect careers/admin/portal routes to careers.vervenovatech.com
  const isMainProdDomain =
    host === "vervenovatech.com" || host === "www.vervenovatech.com";

  if (
    isMainProdDomain &&
    CAREERS_PORTAL_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    )
  ) {
    const targetPath = pathname === "/careers" ? "/" : pathname;
    return NextResponse.redirect(
      `https://careers.vervenovatech.com${targetPath}${search}`,
      308
    );
  }

  return NextResponse.next();
}

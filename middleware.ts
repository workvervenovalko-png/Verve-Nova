import { NextRequest, NextResponse } from "next/server";

export const config = {
  matcher: ["/"],
};

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") || "").toLowerCase();

  // Serve dedicated BPO & CX portal when accessed via bpo.* or cx.* subdomain
  if (host.startsWith("bpo.") || host.startsWith("cx.")) {
    const url = req.nextUrl.clone();
    url.pathname = "/bpo";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

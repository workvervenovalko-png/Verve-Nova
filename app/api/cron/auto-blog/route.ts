import { NextRequest, NextResponse } from "next/server";
import { generateAndPublishAutoBlog } from "@/lib/auto-blog";

function isAuthorized(req: NextRequest): boolean {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    // If CRON_SECRET is not set, allow local development or Vercel cron header
    return (
      process.env.NODE_ENV !== "production" ||
      req.headers.get("x-vercel-cron") === "1"
    );
  }

  const authHeader = req.headers.get("authorization");
  const querySecret = new URL(req.url).searchParams.get("secret");
  return authHeader === `Bearer ${cronSecret}` || querySecret === cronSecret;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const customTopic =
      new URL(req.url).searchParams.get("topic") || undefined;
    const result = await generateAndPublishAutoBlog(customTopic);
    return NextResponse.json({
      success: true,
      message: "Auto SEO blog published and sitemap revalidated.",
      blog: result,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Failed to generate auto blog.",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const result = await generateAndPublishAutoBlog(body?.topic);
    return NextResponse.json({
      success: true,
      message: "Auto SEO blog published and sitemap revalidated.",
      blog: result,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Failed to generate auto blog.",
      },
      { status: 500 }
    );
  }
}

import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawTitle =
    searchParams.get("title") || "Engineering Scalable Software & AI Systems";
  const tag = searchParams.get("tag") || "Engineering";

  const title = rawTitle.length > 90 ? `${rawTitle.slice(0, 87)}...` : rawTitle;
  const normalizedTag = tag.toLowerCase();

  let accent = "#1B67B2";
  let secondaryAccent = "#2563EB";
  let badgeBg = "#EFF6FF";
  let badgeText = "#1B67B2";

  if (normalizedTag.includes("ai") || normalizedTag.includes("agent")) {
    accent = "#4F46E5";
    secondaryAccent = "#06B6D4";
    badgeBg = "#EEF2FF";
    badgeText = "#4338CA";
  } else if (
    normalizedTag.includes("cloud") ||
    normalizedTag.includes("devops") ||
    normalizedTag.includes("security")
  ) {
    accent = "#0284C7";
    secondaryAccent = "#059669";
    badgeBg = "#ECFEFF";
    badgeText = "#0369A1";
  } else if (
    normalizedTag.includes("commerce") ||
    normalizedTag.includes("retail") ||
    normalizedTag.includes("erp")
  ) {
    accent = "#D97706";
    secondaryAccent = "#EA580C";
    badgeBg = "#FFFBEB";
    badgeText = "#B45309";
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#FAFBFC",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(27,103,178,0.12) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(6,182,212,0.10) 0%, transparent 45%)",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: `linear-gradient(135deg, ${accent}, ${secondaryAccent})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "20px",
                fontWeight: 900,
              }}
            >
              VN
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#0F172A",
                  letterSpacing: "0.06em",
                }}
              >
                VERVE NOVA TECHNOLOGIES
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#64748B",
                  letterSpacing: "0.14em",
                }}
              >
                ENGINEERING DISPATCH
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: badgeBg,
              color: badgeText,
              fontSize: "16px",
              fontWeight: 700,
              border: `1px solid ${accent}33`,
            }}
          >
            {tag.toUpperCase()}
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "1020px",
          }}
        >
          <div
            style={{
              width: "72px",
              height: "6px",
              borderRadius: "999px",
              background: `linear-gradient(90deg, ${accent}, ${secondaryAccent})`,
            }}
          />
          <div
            style={{
              fontSize: title.length > 60 ? "44px" : "52px",
              fontWeight: 900,
              color: "#0A0F1C",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </div>
        </div>

        {/* Bottom Metadata Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid #E2E8F0",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: accent,
            }}
          >
            vervenovatech.com/blog
          </div>
          <div
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#475569",
            }}
          >
            Custom Software · Agentic AI · Cloud Architecture
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}

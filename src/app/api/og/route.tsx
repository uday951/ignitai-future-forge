import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const title = searchParams.get("title") || "Websites for businesses that depend on being found and called.";
    const category = searchParams.get("category") || "Ignivance Technology";

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#F5F2EC",
            padding: "80px",
            fontFamily: "serif",
            color: "#1B1915",
            border: "1px solid #D9D2C4",
          }}
        >
          {/* Top Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "28px",
                  height: "3px",
                  backgroundColor: "#B4380F",
                }}
              />
              <span
                style={{
                  fontSize: "24px",
                  letterSpacing: "-0.5px",
                  fontWeight: "bold",
                }}
              >
                Ignivance
              </span>
            </div>

            <span
              style={{
                fontSize: "16px",
                fontFamily: "monospace",
                color: "#57534B",
                letterSpacing: "2px",
              }}
            >
              {category}
            </span>
          </div>

          {/* Center Title */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              maxWidth: "1000px",
            }}
          >
            <h1
              style={{
                fontSize: "56px",
                fontWeight: "normal",
                lineHeight: "1.15",
                letterSpacing: "-1px",
                margin: 0,
                color: "#1B1915",
              }}
            >
              {title}
            </h1>
          </div>

          {/* Bottom Footer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid #D9D2C4",
              paddingTop: "24px",
              fontSize: "16px",
              fontFamily: "monospace",
              color: "#67625A",
            }}
          >
            <span>ignivance.in · Hyderabad, India</span>
            <span>Web design and development</span>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (e: unknown) {
    console.error("OG Image generation failed:", e);
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}

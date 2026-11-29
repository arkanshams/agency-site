import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";

const FONT_URL =
  "https://cdn.jsdelivr.net/npm/vazirmatn@33.0.3/fonts/ttf/Vazirmatn-Bold.ttf";

async function loadFont(): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(FONT_URL, { cache: "force-cache" });
    if (!res.ok) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const rawTitle = searchParams.get("title") || siteConfig.seo.defaultTitle;
  const title = rawTitle.length > 90 ? rawTitle.slice(0, 90) + "…" : rawTitle;

  const font = await loadFont();

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "linear-gradient(135deg, #0b1220 0%, #101a2c 55%, #16243d 100%)",
          fontFamily: font ? "Vazirmatn" : "sans-serif",
          direction: "rtl",
        }}
      >
        {/* glow */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -80,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: "rgba(124,118,255,0.35)",
            filter: "blur(120px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -140,
            left: -80,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: "rgba(217,70,239,0.28)",
            filter: "blur(120px)",
          }}
        />

        {/* header */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg,#f0b75a,#d98a2b)",
              color: "white",
              fontSize: 52,
              fontWeight: 900,
            }}
          >
            آ
          </div>
          <div style={{ color: "white", fontSize: 40, fontWeight: 800 }}>
            {siteConfig.brand}
          </div>
        </div>

        {/* title */}
        <div
          style={{
            display: "flex",
            color: "white",
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.3,
            maxWidth: 1040,
          }}
        >
          {title}
        </div>

        {/* footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "rgba(255,255,255,0.7)",
            fontSize: 30,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 9999,
              background: "#22c55e",
            }}
          />
          طراحی وب‌سایت · نرم‌افزار سفارشی · اتوماسیون کسب‌وکار
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: font
        ? [{ name: "Vazirmatn", data: font, weight: 700, style: "normal" }]
        : [],
    }
  );
}

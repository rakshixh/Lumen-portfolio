import { ImageResponse } from "next/og";
import { getData } from "@/lib/getData";

export const dynamic = "force-static";

/** Link-preview image, used unless site.socialImage is set in data.json. */
export function GET() {
  const { owner, site, theme } = getData();
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", flexDirection: "column", justifyContent: "space-between", padding: 72, background: theme.ink, color: theme.paper, fontFamily: "sans-serif" }}>
      <div style={{ color: theme.accent, fontSize: 28, letterSpacing: 12 }}>{site.name}</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -8 }}>{owner.name}</div>
        <div style={{ marginTop: 16, fontSize: 32 }}>{site.tagline}</div>
      </div>
      <div style={{ fontSize: 22 }}>{owner.role}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}

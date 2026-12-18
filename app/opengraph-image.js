import { ImageResponse } from "next/og";
import { getData } from "@/lib/getData";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const data = getData();
  const site = data.site ?? {};
  const owner = data.owner ?? {};
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", flexDirection: "column", justifyContent: "space-between", padding: 72, background: site.themeColor ?? "black", color: site.iconColor ?? "white", fontFamily: "sans-serif" }}>
      <div style={{ color: site.iconColor, fontSize: 28, letterSpacing: 12 }}>{site.name}</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -8 }}>{owner.name}</div>
        <div style={{ marginTop: 16, fontSize: 32 }}>{site.tagline}</div>
      </div>
      <div style={{ fontSize: 22 }}>{owner.role}</div>
    </div>,
    size,
  );
}

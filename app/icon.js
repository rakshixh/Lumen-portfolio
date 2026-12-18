import { ImageResponse } from "next/og";
import { getData } from "@/lib/getData";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const site = getData().site ?? {};
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", background: site.iconColor ?? site.themeColor ?? "black", color: site.themeColor ?? "white", fontFamily: "sans-serif", fontSize: 44, fontWeight: 700 }}>
      {site.name?.[0]}
    </div>,
    size,
  );
}

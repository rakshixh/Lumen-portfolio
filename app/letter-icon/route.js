import { ImageResponse } from "next/og";
import { getData } from "@/lib/getData";

export const dynamic = "force-static";

/** Browser-tab icon with the first letter of the site name, used unless site.icon is set in data.json. */
export function GET() {
  const { site, theme } = getData();
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", background: theme.accent, color: theme.ink, fontFamily: "sans-serif", fontSize: 44, fontWeight: 700 }}>
      {site.name[0]}
    </div>,
    { width: 64, height: 64 },
  );
}

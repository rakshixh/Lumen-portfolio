import localFont from "next/font/local";
import Cursor from "@/components/Cursor/Cursor";
import { getData } from "@/lib/getData";
import { themeVariables } from "@/lib/theme";
import "./globals.scss";

const inter = localFont({ src: "../public/fonts/inter-latin-variable.woff2", variable: "--font-inter", display: "swap", weight: "100 900" });
const space = localFont({ src: "../public/fonts/space-grotesk-latin-variable.woff2", variable: "--font-space", display: "swap", weight: "300 700" });

export function generateMetadata() {
  const { site } = getData();
  const images = [site.socialImage ?? "/social-card"];
  return {
    metadataBase: new URL(site.url),
    title: site.title,
    description: site.description,
    openGraph: { title: site.title, description: site.description, siteName: site.name, locale: site.language, type: "website", images },
    twitter: { card: "summary_large_image", title: site.title, description: site.description, images },
  };
}

export function generateViewport() {
  return { themeColor: getData().theme.ink, viewportFit: "cover" };
}

export default function RootLayout({ children }) {
  const { site, theme } = getData();
  return (
    <html lang={site.language} className={`${inter.variable} ${space.variable}`} style={themeVariables(theme)}>
      <body>{children}<Cursor /></body>
    </html>
  );
}

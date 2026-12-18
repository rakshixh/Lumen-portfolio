import localFont from "next/font/local";
import { getData } from "@/lib/getData";
import "./globals.scss";

const inter = localFont({ src: "../public/fonts/inter-latin-variable.woff2", variable: "--font-inter", display: "swap", weight: "100 900" });
const space = localFont({ src: "../public/fonts/space-grotesk-latin-variable.woff2", variable: "--font-space", display: "swap", weight: "300 700" });

export async function generateMetadata() {
  const site = getData().site ?? {};
  const image = site.ogImage ? (site.ogImage.startsWith("http") ? site.ogImage : site.url ? `${site.url}${site.ogImage}` : null) : null;
  return {
    ...(site.url ? { metadataBase: new URL(site.url) } : {}),
    title: site.title,
    description: site.description,
    openGraph: {
      title: site.title,
      description: site.description,
      url: site.url,
      siteName: site.name,
      locale: site.language,
      type: "website",
      images: image ? [{ url: image }] : [],
    },
    twitter: { card: "summary_large_image", title: site.title, description: site.description, images: image ? [image] : [] },
  };
}

export function generateViewport() {
  return { themeColor: getData().site?.themeColor, viewportFit: "cover" };
}

export default function RootLayout({ children }) {
  const site = getData().site ?? {};
  return <html lang={site.language} className={`${inter.variable} ${space.variable}`}><body>{children}</body></html>;
}

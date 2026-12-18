import { getData } from "@/lib/getData";

export default function sitemap() {
  const site = getData().site ?? {};
  return site.url ? [{ url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }] : [];
}

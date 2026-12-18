import { getData } from "@/lib/getData";

export default function robots() {
  const site = getData().site ?? {};
  return { rules: [{ userAgent: "*", allow: "/" }], ...(site.url ? { sitemap: `${site.url}/sitemap.xml` } : {}) };
}

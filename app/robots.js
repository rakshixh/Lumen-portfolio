import { getData } from "@/lib/getData";

export default function robots() {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${getData().site.url}/sitemap.xml` };
}

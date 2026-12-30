import { getData } from "@/lib/getData";

export default function sitemap() {
  const { url } = getData().site;
  return [{ url, priority: 1 }, { url: `${url}/gallery`, priority: 0.8 }];
}

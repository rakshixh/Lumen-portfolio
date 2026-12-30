import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { listImages, listModels, parseContent } from "./lib/content-schema.mjs";
import { remoteImagePatterns, securityHeaders } from "./lib/security.mjs";

const root = import.meta.dirname;
const content = parseContent(
  JSON.parse(readFileSync(path.join(root, "data/data.json"), "utf8")),
);
const images = listImages(content);

const missing = [...images, ...listModels(content)].filter(
  (src) => src.startsWith("/") && !existsSync(path.join(root, "public", src)),
);
if (missing.length) {
  throw new Error(
    `These files are in data/data.json but not in the public folder:\n${missing.map((src) => `  • ${src}`).join("\n")}`,
  );
}

const isDev = process.env.NODE_ENV === "development";
// Set in the Dockerfile, where nginx serves the site as plain files and adds the headers itself.
const isStatic = Boolean(process.env.STATIC_EXPORT);

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isStatic && { output: "export" }),
  poweredByHeader: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    unoptimized: isStatic,
    formats: ["image/avif", "image/webp"],
    // While editing, a replaced picture shows up at once instead of hours later.
    ...(isDev && { minimumCacheTTL: 0 }),
    remotePatterns: remoteImagePatterns(images, isDev),
  },
  headers: isStatic ? undefined : async () => {
    return [
      {
        source: "/:path*",
        headers: securityHeaders(isDev),
      },
      {
        source: "/models/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { listImages, listModels, parseContent } from "./lib/content-schema.mjs";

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

const imageHosts = [
  ...new Set(
    images
      .filter((src) => src.startsWith("https:"))
      .map((src) => new URL(src).hostname),
  ),
];
const isDev = process.env.NODE_ENV === "development";

// Pages are prerendered, so Next.js inline scripts cannot carry a per-request nonce.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  // blob: lets the 3D loader read the textures packed inside a model.
  `connect-src 'self' blob:${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: imageHosts.map((hostname) => ({
      protocol: "https",
      hostname,
    })),
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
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

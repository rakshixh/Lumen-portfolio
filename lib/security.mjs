/** Next.js treats image paths as patterns, so characters with a special meaning are escaped. */
const escapePattern = (value) => value.replace(/[\\*?()[\]{}!+@|]/g, "\\$&");

/**
 * Which outside images the image optimiser may fetch. The published site allows only the exact
 * addresses in data.json; development allows their whole host, so edits work without a restart.
 */
export function remoteImagePatterns(images, isDev) {
  const urls = images.filter((src) => src.startsWith("https:")).map((src) => new URL(src));
  return urls.map(({ hostname, port, pathname, search }) => ({
    protocol: "https",
    hostname,
    port,
    ...(!isDev && { pathname: escapePattern(pathname), search }),
  }));
}

/**
 * Pages are prerendered, so Next.js inline scripts cannot carry a per-request nonce.
 * Outside images normally come through the image optimiser; `imageOrigins` is for hosting without it.
 */
export function contentSecurityPolicy(isDev, imageOrigins = []) {
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'",
    ["img-src 'self' data: blob:", ...imageOrigins].join(" "),
    "font-src 'self'",
    // blob: lets the 3D loader read the textures packed inside a model.
    `connect-src 'self' blob:${isDev ? " ws:" : ""}`,
    "frame-src 'none'",
    "worker-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

export function securityHeaders(isDev, imageOrigins) {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy(isDev, imageOrigins) },
    // Browsers ignore this over plain http, so local use is unaffected.
    { key: "Strict-Transport-Security", value: "max-age=63072000" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  ];
}

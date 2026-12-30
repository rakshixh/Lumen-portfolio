// Prints the site's security headers in nginx's format, so both always use the same rules.
import { readFileSync } from "node:fs";
import { listImages } from "../lib/content-schema.mjs";
import { securityHeaders } from "../lib/security.mjs";

const content = JSON.parse(readFileSync(new URL("../data/data.json", import.meta.url), "utf8"));
const outsideImages = listImages(content).filter((src) => src.startsWith("https:"));
const imageOrigins = [...new Set(outsideImages.map((src) => new URL(src).origin))];

for (const { key, value } of securityHeaders(false, imageOrigins)) {
  console.log(`add_header ${key} "${value}" always;`);
}

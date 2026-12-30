import "server-only";
import content from "@/data/data.json";
import { parseContent } from "@/lib/content-schema.mjs";

const data = parseContent(content);

export function getData() {
  return data;
}

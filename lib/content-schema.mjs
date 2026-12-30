import { z } from "zod";

const text = z.string().trim().min(1, "must not be empty");
const color = z.string().regex(/^#[0-9a-f]{6}$/i, 'must be a six-digit hex colour such as "#171612"');

// Browsers drop hidden characters and read a backslash as "/", which can turn a safe-looking path into another site.
const hasUnsafeCharacters = (value) => /[\\\p{Cc}]/u.test(value);
const isHttps = (value) => {
  if (hasUnsafeCharacters(value) || !URL.canParse(value)) return false;
  const { protocol, username, password } = new URL(value);
  return protocol === "https:" && !username && !password;
};
const isLocalPath = (value) => /^\/(?!\/)/.test(value) && !value.includes("..") && !hasUnsafeCharacters(value);

const imageSource = z.string().refine(
  (value) => isLocalPath(value) || isHttps(value),
  'must be a file in public, such as "/images/photo.jpg", or an https:// address',
);
// Restricting schemes keeps javascript: and data: links out of the published page.
const link = z.string().refine(
  (value) => value.startsWith("#") || isLocalPath(value) || isHttps(value) || /^(mailto|tel):\S+$/.test(value),
  'must start with "/", "#", "https://", "mailto:" or "tel:"',
);

const httpsLink = z.string().refine(isHttps, "must start with https://");
const file = z.string().refine(isLocalPath, 'must be a file in public, such as "/models/camera.glb"');
const image = z.strictObject({ src: imageSource, alt: text });
const sizedImage = image.extend({
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const contentSchema = z.strictObject({
  site: z.strictObject({
    name: text,
    tagline: text,
    title: text,
    description: text,
    url: z.url({ protocol: /^https?$/ }).transform((value) => value.replace(/\/+$/, "")),
    language: text,
    socialImage: imageSource.nullable(),
  }),
  theme: z.strictObject({
    ink: color, paper: color, surface: color, line: color, muted: color,
    accent: color, accentText: color, contactBackground: color,
  }),
  owner: z.strictObject({ name: text, role: text, location: text }),
  nav: z.strictObject({
    links: z.array(z.strictObject({ label: text, href: link })).min(1),
    navigationLabel: text, homeLabel: text, backToTopLabel: text,
    skipLinkLabel: text, menuOpenLabel: text, menuCloseLabel: text,
  }),
  hero: z.strictObject({
    title: text, subtitle: text, scrollCueLabel: text,
    object: z.strictObject({
      model: file, lighting: file, poster: image,
      scrollScreens: z.number().min(0.5).max(8),
    }).nullable(),
    image: image.nullable(),
  }),
  intro: z.strictObject({ text }).nullable(),
  projects: z.array(z.strictObject({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'must use lowercase letters, numbers and dashes, such as "blue-hour"'),
    title: text,
    category: text,
    caption: text,
    featured: z.boolean(),
    image: sizedImage,
  })).min(1),
  selectedWork: z.strictObject({ title: text, linkLabel: text }),
  gallery: z.strictObject({
    title: text, description: text, allLabel: text, filterLabel: text, listLabel: text,
  }),
  about: z.strictObject({
    title: text, portrait: image.nullable(), bio: text,
    button: z.strictObject({ label: text, href: link }).nullable(),
    stats: z.array(z.strictObject({ value: z.number(), suffix: z.string(), label: text })),
  }),
  contact: z.strictObject({
    title: text, email: z.email("must be an email address").nullable(),
    link: z.strictObject({ label: text, url: httpsLink }).nullable(),
    socials: z.array(z.strictObject({ name: text, url: httpsLink })),
  }),
  footer: z.strictObject({ text }),
  lightbox: z.strictObject({ closeLabel: text, prevLabel: text, nextLabel: text }),
}).superRefine((content, context) => {
  const seen = new Set();
  content.projects.forEach((project, index) => {
    if (seen.has(project.id)) {
      context.addIssue({ code: "custom", path: ["projects", index, "id"], message: `"${project.id}" is used by more than one project` });
    }
    seen.add(project.id);
  });
});

function describePath(path, content) {
  if (path[0] === "projects" && typeof path[1] === "number") {
    const title = content?.projects?.[path[1]]?.title;
    const name = `Project ${path[1] + 1}${title ? ` (${title})` : ""}`;
    return [name, path.slice(2).join(".")].filter(Boolean).join(" → ");
  }
  return path.join(".") || "data.json";
}

/** Returns checked content, or throws one readable error that lists every mistake. */
export function parseContent(content) {
  const result = contentSchema.safeParse(content, {
    error: (issue) => (issue.input === undefined ? "is missing" : undefined),
  });
  if (result.success) return result.data;
  const problems = result.error.issues.map((issue) => `  • ${describePath(issue.path, content)}: ${issue.message}`);
  throw new Error(`Please fix data/data.json:\n${problems.join("\n")}`);
}

/** Every 3D file in the content. */
export function listModels(content) {
  const { object } = content.hero;
  return object ? [object.model, object.lighting] : [];
}

/** Every image address in the content. */
export function listImages(content) {
  return [
    content.site.socialImage,
    content.hero.object?.poster.src,
    content.hero.image?.src,
    content.about.portrait?.src,
    ...content.projects.map((project) => project.image.src),
  ].filter(Boolean);
}

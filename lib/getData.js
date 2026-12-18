import content from "@/data/data.json";

const requiredPaths = [
  "site.name", "site.tagline", "site.title", "site.description", "site.url", "site.themeColor", "site.ogImage", "site.language",
  "owner.name", "owner.role", "owner.location",
  "nav.links", "nav.skipLinkLabel", "nav.menuOpenLabel", "nav.menuCloseLabel",
  "hero.title", "hero.subtitle", "hero.image.src", "hero.image.alt", "hero.scrollCueLabel",
  "work.sectionTitle", "work.filters", "work.projects",
  "featured.sectionTitle", "featured.items",
  "gallery.sectionTitle", "gallery.description",
  "about.sectionTitle", "about.portrait.src", "about.portrait.alt", "about.bio", "about.stats",
  "contact.sectionTitle", "contact.email", "contact.socials",
  "footer.text", "lightbox.closeLabel", "lightbox.prevLabel", "lightbox.nextLabel",
];

export function getData() {
  for (const path of requiredPaths) {
    const value = path.split(".").reduce((object, key) => object?.[key], content);
    if (value === undefined || value === null || value === "") {
      console.warn(`[LUMEN] Missing required data field: ${path}`);
    }
  }
  return content;
}

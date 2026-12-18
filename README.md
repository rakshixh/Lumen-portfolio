# LUMEN

A visual-first creative portfolio built with Next.js 15, plain JavaScript, and SCSS Modules. The work leads; the copy stays brief.

## Run locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. Use `npm run lint` and `npm run build` before deployment.

## Content source

Edit [`/data/data.json`](./data/data.json) to change site content. It is the only content source; `lib/getData.js` imports it and reports missing required fields in the server console. Colors, typography, spacing, and other visual design tokens live in `styles/_tokens.scss` and are intentionally separate from content.

| Field | What it controls |
| --- | --- |
| `site` | Site name and home link, metadata title and description, canonical URL, theme and icon colors, social image path, and language. |
| `owner` | Portfolio owner name, role, and location, including generated social-card details. |
| `nav` | Navigation labels and anchor links, skip link, mobile menu labels, and accessible navigation text. |
| `hero` | Main heading, tagline, full-bleed image and alt text, and scroll cue. |
| `work` | Section heading, category filters, and project records (unique `id`, title, category, image source/alt/dimensions, and caption). |
| `featured` | Horizontal feature cards with their image, display number, title, and matching `projectId`. |
| `about` | Section heading, portrait, short bio, and statistic values, suffixes, and labels. |
| `contact` | Section heading, email address, and social links. Social `icon` names map to the inline icon set (`instagram`, `behance`, `linkedin`, `github`, `x`, `youtube`, `dribbble`, and `email`); unknown names use a generic link icon. |
| `footer` | Copyright or other short footer text. |
| `lightbox` | Accessible labels for closing and navigating the image viewer. |

### Projects and images

Add a project object to `work.projects` to add a gallery tile, or remove that object to remove it. Give every project a unique ID, category matching one of the filter names, a concise caption, meaningful image alt text, and source dimensions. Update `featured.items` separately when you want a project in the feature strip; its `projectId` must match an existing project.

For local images, place files in `public/images` and use a root-relative source such as `/images/project-name.jpg`. For remote images, set the source to an HTTPS URL and add its hostname to `images.remotePatterns` in `next.config.js`; the default placeholder images use `picsum.photos`. Keep image dimensions in the data to reserve layout space. The bundled Inter and Space Grotesk variable fonts are loaded locally through `next/font`, so production pages make no external font requests. Replace the sample portfolio content, email, and social URLs with your own before publishing.

### Visual design and deployment

Change the palette and design scales in `styles/_tokens.scss`; shared responsive, focus, and motion helpers are in `styles/_mixins.scss`. Component styles are colocated SCSS Modules.

Deploy the repository to Vercel and use the default Next.js build settings. No additional Vercel configuration is required. Set `site.url` in `data.json` to the final canonical domain. The local Open Graph image route is generated from site and owner data.

# LUMEN

A free, open-source portfolio template built with Next.js, plain JavaScript and SCSS Modules. All content lives in one file.

## Start

You need Node.js 20.11 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Make it yours

Edit [`data/data.json`](./data/data.json). It holds every word, image, link and colour on the site. If something is wrong, the site stops with a message that says what to fix, for example:

```text
Please fix data/data.json:
  • Project 3 (Blue hour) → image.alt: is missing
```

| Section | What it controls |
| --- | --- |
| `site` | Site name, page title, description, web address and language. `socialImage` is the link-preview picture; `null` generates one for you. |
| `theme` | Colours, as six-digit hex values. `accentText` is used for small text, so keep it dark enough to read on `paper`. |
| `owner` | Your name, role and location. |
| `nav` | Menu links and labels. |
| `hero` | Opening title, subtitle and image. Set `image` to `null` for a text-only opening. |
| `projects` | All your work. Projects with `featured: true` also appear on the home page. |
| `selectedWork`, `gallery` | Headings and labels around your projects. Gallery filters are made from the project categories. |
| `about` | Bio, portrait, button and stats. `portrait` and `button` can be `null`; `stats` can be `[]`. |
| `contact` | Email and social links. Icons: `instagram`, `behance`, `linkedin`, `github`, `x`, `youtube`, `dribbble`, `email`. Other names show a link icon. |
| `footer`, `lightbox` | Footer text and image-viewer labels. |

### Images

Put files in `public/images` and refer to them as `/images/my-photo.jpg`. You can also use an `https://` address. Every image needs `alt` text that describes it, and project images need their `width` and `height` in pixels. Images are resized and compressed automatically.

Restart `npm run dev` after using an image from a new website.

## Check and publish

```bash
npm run check
```

This runs the linter, tests and production build. Then set `site.url` to your real address and deploy to any host that runs Next.js, such as Vercel. No extra settings are needed.

Security headers are set in `next.config.mjs`. If you add an outside script, video or font, allow its address in the Content Security Policy there.

## Licence

The code is under the [MIT licence](./LICENSE). The Inter and Space Grotesk fonts are under the SIL Open Font License; their licence files are in `public/fonts`.

# LUMEN

[![Checks](https://github.com/rakshixh/Lumen-portfolio/actions/workflows/checks.yml/badge.svg)](https://github.com/rakshixh/Lumen-portfolio/actions/workflows/checks.yml)

A free, open-source portfolio template with an interactive 3D opening and full-width photography. Built with Next.js, Three.js, plain JavaScript and SCSS Modules. All content lives in one file.

**[See it live](https://lumen-creative-portfolio.vercel.app)**

## Start

Click **Use this template** on GitHub to make your own copy, then download it. You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Or run it with Docker

No Node.js needed, only [Docker](https://docs.docker.com/get-started/get-docker/):

```bash
docker compose up --build
```

Open `http://localhost:3000`, and press `Ctrl + C` to stop. This runs the finished site, so run the command again after changing anything. If port 3000 is taken, set another one with `PORT=8080` in a file called `.env`.

The image is about 10 MB: nginx and the finished files, nothing else. Photos are not resized for each device here, so keep them small.

## Make it yours

Edit [`data/data.json`](./data/data.json). It holds every word, image, link and colour on the site. If something is wrong, the site stops with a message that says what to fix, for example:

```text
Please fix data/data.json:
  • Project 3 (Blue hour) → image.alt: is missing
```

| Section | What it controls |
| --- | --- |
| `site` | Site name, page title, description, web address and language. `icon` is the small browser-tab picture, a square PNG; `null` uses the first letter of your site name. `customCursor` turns the camera-style mouse pointer on or off. `socialImage` is the link-preview picture; `null` generates one for you. |
| `theme` | Colours, as six-digit hex values. `accentText` is used for small text, so keep it dark enough to read on `paper`. |
| `owner` | Your name, role and location. |
| `nav` | Menu links and labels. |
| `hero` | Opening title, subtitle, 3D `object` and background `image`. Set either to `null` to leave it out. |
| `intro` | The large statement after the opening, or `null`. |
| `projects` | All your work. Projects with `featured: true` also appear on the home page. |
| `selectedWork`, `gallery` | Headings and labels around your projects. Gallery filters are made from the project categories. |
| `about` | Bio, portrait, button and stats. `portrait` and `button` can be `null`; `stats` can be `[]`. |
| `contact` | Email, which can be `null`, and social links. Any site works. |
| `footer`, `lightbox` | Footer text and image-viewer labels. |

### Images

Put files in `public/images` and refer to them as `/images/my-photo.jpg`. You can also use an `https://` address. Every image needs `alt` text that describes it, and project images need their `width` and `height` in pixels. Images are resized and compressed automatically.

WebP files keep the project small.

When you replace a picture on a published site, give the new file a new name. Otherwise visitors may see the old one for a few hours.

Restart `npm run dev` after using an image from a new website. The published site only loads the exact outside images listed in `data/data.json`.

### The 3D object

Use any `.glb` model:

1. Put it in `public/models` and set `hero.object.model` to its path. It is centred and scaled for you. Keep it to about 1 MB, and avoid Draco or Meshopt compression.
2. Set `hero.object.poster` to an image of it with a transparent background. Visitors see this first, and it stays in place for people who prefer reduced motion or whose device cannot show 3D.

If the model has an animation, its first one plays as visitors scroll, like the camera coming apart here. Any other model turns and moves closer instead. `hero.object.scrollScreens` sets how long that takes: `3.5` means three and a half screens of scrolling, and `1` suits a model without animation.

`hero.object.lighting` is a small `.hdr` file that provides reflections. The included one suits most objects.

## Check and publish

```bash
npm run check
```

This runs the linter, tests and production build. Then set `site.url` to your real address and deploy to any host that runs Next.js, such as Vercel. No extra settings are needed.

Security headers are set in [`lib/security.mjs`](./lib/security.mjs). If you add an outside script, video or font, allow its address in the Content Security Policy there.

The `.github` folder, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md` and `SECURITY.md` are for this project. You can delete them from your own portfolio.

## Where things are

| Folder | What is in it |
| --- | --- |
| `data` | All content, in one file |
| `public` | Images, 3D files and the font |
| `app` | Pages, link-preview image, icon and sitemap |
| `components` | Page sections, each with its own styles |
| `lib` | Content checks, security rules and the 3D scene |
| `tests` | Automatic tests |
| `docker` | Settings for the Docker image |

## Contribute

Bug reports, ideas and pull requests are welcome. Start with [CONTRIBUTING.md](./CONTRIBUTING.md). Report security problems privately, as described in [SECURITY.md](./SECURITY.md).

## Licence

The code is under the [MIT licence](./LICENSE). All sample photos and 3D files are public domain (CC0); [CREDITS.md](./CREDITS.md) lists every source. The Inter font is under the SIL Open Font License, included in `public/fonts`.

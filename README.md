# Personal site

Personal site of Konstantin Zaremba, front-end developer, built with Astro 7 and SCSS.

The site ships zero client-side JavaScript: navigation, scroll-driven effects, the lamp flicker, mobile popover menu, and back-to-top button are all HTML and CSS only. It adapts to the device color scheme (`light` / `dark`) and includes a desktop lantern layout (`1024px+`) and a compact mobile/tablet layout.

## Stack

- [Astro](https://astro.build) 7 (static output)
- SCSS (Sass modules)
- Two dependencies only: `astro` and `sass`
- Self-hosted fonts (`VT323`, `Press Start 2P`) via the Astro Fonts API

## Getting started

Requires Node `>= 22.23.4`.

```bash
npm install
npm run dev
```

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start dev server at localhost:4321 |
| `npm run build`   | Build static site into `dist/`     |
| `npm run preview` | Preview built site locally         |

## Project structure

```text
astro.config.mjs        Site URL, CSP, fonts, image and SCSS settings
public/                 Static assets (_headers, robots.txt, sitemap.xml, favicons, og-image.png)
src/
  assets/
    fonts/              Self-hosted woff2 fonts
    images/             Pixel-art lantern/lamp, icons, and project screenshots
  components/           Astro UI components (Hero, ProjectsPreview, ProjectsList, Scene, etc.)
  data/
    common/nav.ts       Navigation items
    demos/*/index.md    Project entries for the work showcase
    kinds.ts            Project kind labels
    links.ts            Email and profile links
  content.config.ts     Content collection schema for projects
  layouts/Layout.astro  Base HTML shell, metadata, JSON-LD, and lantern layout
  pages/                Routes (/, /work/, /404)
  styles/               Global SCSS partials and entry point
```

## Deploy

Configured for Cloudflare Pages (`npm run build`, output directory `dist/`), with security and cache headers defined in `public/_headers`.

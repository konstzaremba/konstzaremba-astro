---
title: Roud Studio
url: https://roudstudio.com/
icon: studio
order: 4
kind: studio
year: since 2023
topic: Bilingual Agency Site
stack: [SvelteKit, TypeScript, Headless WordPress, Cloudflare Pages]
summary: >-
  Bilingual (EN/SV) studio site with scroll animations — SvelteKit & WordPress.
# Up to three screenshots for the project page, kept next to this file.
screenshots:
  - src: /src/assets/images/screenshots/studio.jpg
    alt: Roudstudio homepage screenshot
---

The website of Roud Studio, the design and development studio I worked at: services, case studies, team, blog and contacts. The design leans on motion, layered backgrounds and parallax, so the work was as much about how pages feel as about what they show. I worked on it from its start in 2023, as one of four developers.

SvelteKit 2 (Svelte 5) and TypeScript, prerendered into two static sites from one codebase: English for roudstudio.com and Swedish for roud.se, each with its own routes, navigation and sitemap, deployed to Cloudflare Pages by GitHub Actions. The blog comes from headless WordPress over GraphQL; images go through vite-imagetools. I built the two-language routing and language switch, the scroll and appearance animations, image parallax and background layers, the main and mobile navigation, the hero and video sliders, and an llms.txt for AI crawlers.

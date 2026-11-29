---
title: Ecowindows
url: https://www.ecowindows.co.nz/
icon: window
order: 2
kind: work
org: Roud Studio
year: "2025"
topic: Product Catalogue
stack: [SvelteKit, Headless WordPress, WPGraphQL, ACF, Cloudflare Pages]
summary: >-
  Passive House catalogue with Gravity Forms & GraphQL SEO — SvelteKit, WP.
# Up to three screenshots for the project page, kept next to this file.
screenshots:
  - src: /src/assets/images/screenshots/ecowindows.jpg
    alt: Ecowindows homepage screenshot
---

The website of Ecowindows, a Hamilton company that brings German-engineered windows and doors to New Zealand and champions Passive House building. Built at Roud Studio in 2025 together with the company's rebrand: a product catalogue, completed projects, resources, a blog and enquiry forms, all edited by the client in WordPress.

SvelteKit 2 (Svelte 5) and TypeScript, prerendered from WPGraphQL and ACF content and deployed to Cloudflare Pages by GitHub Actions, with a separate SPA build for previews. I built the product pages (variations, image tabs, the specification table), the project, blog and resources templates, enquiry forms rendered from Gravity Forms with file uploads, SEO meta and the deploy workflows. On the WordPress side I set up the product types, ACF options and the GraphQL schema for forms and SEO.

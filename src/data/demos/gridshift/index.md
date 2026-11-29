---
title: Gridshift v0.6
url: https://gridshift.konstzaremba.dev/
icon: flag
order: 3
kind: demo
topic: Data Visualisation
stack: [SvelteKit, TypeScript, Cloudflare Pages]
summary: >-
  Interactive F1 lineup chart (2017–2026) — SvelteKit, TypeScript & Zod ETL.
# Up to three screenshots for the project page, kept next to this file.
screenshots:
  - src: /src/assets/images/screenshots/gridshift.jpg
    alt: Grid Shift homepage screenshot
---

Who drove where in Formula 1, 2017 to 2026: every team, every seat and every driver move on one chart that reads at a glance. An unofficial fan project.

SvelteKit 2 (Svelte 5 runes) and TypeScript: prerendered pages plus a client-rendered lineup view, on Cloudflare Pages. A Node ETL validates the F1 data with Zod; svelte-check and Vitest gate every deploy in GitHub Actions, and Playwright covers the flows end to end.

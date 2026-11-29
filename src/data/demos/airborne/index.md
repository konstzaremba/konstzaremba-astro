---
title: Airborne Group
url: https://airbornegroup.com/
icon: plane
order: 1
kind: work
org: Roud Studio
year: "2025"
topic: Aviation Platform
stack: [SvelteKit, Headless WordPress, WPGraphQL, ACF, Cloudflare Pages]
summary: >-
  Aviation site with 29k-airport charter search — SvelteKit & headless WordPress.
# Up to three screenshots for the project page, kept next to this file.
screenshots:
  - src: /src/assets/images/screenshots/airborne.jpg
    alt: The charter request form with airport search and travel dates
---

The website of Airborne Group, an aviation company that sells and finances aircraft, runs charters, maintenance and pilot training across Europe and Central Asia. Built at Roud Studio in 2025 together with the company's new brand: aircraft for sale, inventory, services and a charter request, all managed by the client in WordPress.

SvelteKit 2 (Svelte 5) and TypeScript, prerendered from WPGraphQL and ACF content and deployed to Cloudflare Pages by GitHub Actions. I wrote most of the charter request form: a search over some 29,000 airports worldwide, grouped by city and loaded only when the form opens, plus the date and passenger fields. I also built the product and inventory templates, the menu and navigation transitions, image parallax and the stat counters.

# Recipe Docs Site — production-ready V recipe manager starter

**Recipe Docs Site** is a free, open-source recipe manager built with V. A Next.js (app router) documentation site for recipes. Run it locally, deploy it as a self-hosted recipe manager, or [remix it on cenius.ai](https://cenius.ai/marketplace/p/recipe-docs-site?ref=gh&utm_campaign=recipe-docs-site-vlang) to make it your own — the whole application (code, design, seeded demo data) ships in this repository under the Apache-2.0 license.

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE) ![Stack](https://img.shields.io/badge/Stack-V-3b82f6) [![Built with cenius.ai](https://img.shields.io/badge/Built%20with-cenius.ai-8b5cf6)](https://cenius.ai)

[![Open in cenius.ai](https://img.shields.io/badge/▶%20Open%20%26%20edit%20in-cenius.ai-8b5cf6?style=for-the-badge)](https://cenius.ai/marketplace/p/recipe-docs-site?ref=gh&utm_campaign=recipe-docs-site-vlang)

> **▶ [Open & edit in cenius.ai](https://cenius.ai/marketplace/p/recipe-docs-site?ref=gh&utm_campaign=recipe-docs-site-vlang)** — one click to an editable workspace: describe changes in plain English, get an instant preview, one-click deploy and host. Modifications made on the platform come with full rebrand & relicense rights.

_Local clone? See [Quick start](#quick-start) below. cenius.ai is the zero-setup path._

## Demo

![Recipe Docs Site — recipe manager](.github/media/poster.png)

![Recipe Docs Site demo — recipe manager built with V](.github/media/hero_flagship.gif)

▶ **[Watch the full demo video](https://cenius.ai/marketplace/p/recipe-docs-site?ref=gh&utm_campaign=recipe-docs-site-vlang)** — the complete walkthrough, playing on the project's cenius.ai page · [MP4 file](.github/media/demo.mp4)

## Screenshots

<img src=".github/media/shot-1.png" width="32%" alt="Recipe Docs Site recipe manager screenshot 1"/> <img src=".github/media/shot-2.png" width="32%" alt="Recipe Docs Site recipe manager screenshot 2"/> <img src=".github/media/shot-3.png" width="32%" alt="Recipe Docs Site recipe manager screenshot 3"/>

## Features

- Docs Index
- Doc Article Page
- Search Results Page
- API Reference Page
- Seed Content

## Quick start

```bash
./install.sh   # installs dependencies + seeds demo data
```

See [`INSTALL.md`](INSTALL.md) for full setup and usage instructions.

## Usage guide

Once the development server is running (`npm run dev`), open `http://localhost:3000`.

### Home page (`/`)

- Lists all published recipes with their title, description, publication date, and tags.
- Click any recipe title to open its full article.

### Recipe page (`/docs/[slug]`)

- Displays the full recipe content, rendered from Markdown.
- Shows the title, description, tags, and publication date.
- A sticky table of contents on the right side lists all section headings; clicking a heading scrolls to that section.
- To return to the home page, click the **← All recipes** link at the top.

#### Adding your own recipe

1. Create a new Markdown file in `content/recipes/` (e.g., `my-recipe.md`).
2. Add YAML frontmatter with `title`, `description`, `date` (YYYY-MM-DD), and `tags` (list).
3. Write the recipe body in Markdown.
4. Run `npm run generate-index` to update the search index.
5. Restart the dev server (or rebuild for production).

Example frontmatter:

```yaml
---
title: "My Awesome Dish"
description: "A quick weeknight dinner."
date: 2025-05-01
tags:
  - pasta
  - italian
---
```

### Search page (`/search`)

- Type into the search box and press Enter or click the button.
- You can also navigate directly with a query string: `/search?q=pancakes`.
- Search covers recipe titles, descriptions, tags, and body text.
- Results show title, description snippet, and tags; click to open the recipe.

### API Reference page (`/api-reference`)

_Full guide: [`USAGE.md`](USAGE.md)_

## Architecture

V application, delivered as a complete, runnable project (34 files). Top-level layout: `app/`, `content/`, `lib/`, `public/`, `scripts/`. `install.sh` provisions dependencies and seeds demo data, so the app boots with something to show. Setup details live in [`INSTALL.md`](INSTALL.md).

## FAQ

### How do I run Recipe Docs Site on my own server?

Clone this repository and run `./install.sh`, then start the app as described in [`INSTALL.md`](INSTALL.md). Recipe Docs Site is fully self-hostable — no external services are required to try it.

### What is Recipe Docs Site built with?

Recipe Docs Site is a V application — and this repository holds the complete, runnable source, not a stripped-down sample. Highlights include search Results Page.

### Does the Recipe Docs Site license allow commercial use?

It is. Apache-2.0 licensing means you can build a product on it, sell it, or use it inside a company with no fees. Details: [LICENSE](LICENSE).

### Is white-labeling Recipe Docs Site allowed?

Yes. You can edit the source directly under the MIT license, or [remix it on cenius.ai](https://cenius.ai/marketplace/p/recipe-docs-site?ref=gh&utm_campaign=recipe-docs-site-vlang) — the platform route grants full rebrand and relicense rights over your derivative.

### Can I change Recipe Docs Site without writing code?

Describe what you want changed on [cenius.ai](https://cenius.ai/marketplace/p/recipe-docs-site?ref=gh&utm_campaign=recipe-docs-site-vlang) — no code editing needed; the platform produces a fresh build you can download and deploy.

## License & rebranding

Released under the [Apache License 2.0](LICENSE) (© 2026 Cenius AI) — free for personal and commercial use. The Cenius name/logo are trademarks (see NOTICE).

**Need a customized version?** [Remix this app on cenius.ai](https://cenius.ai/marketplace/p/recipe-docs-site?ref=gh&utm_campaign=recipe-docs-site-vlang) — modifications made on the platform come with **full rebrand & relicense rights** over your derivative.

## Built with cenius.ai

This entire application — code, design, seeded demo data — was generated on **[cenius.ai](https://cenius.ai)** from a plain-English description.

- 🚀 [Build your own app on cenius.ai](https://cenius.ai)
- 🎛️ [Remix Recipe Docs Site on the marketplace](https://cenius.ai/marketplace/p/recipe-docs-site?ref=gh&utm_campaign=recipe-docs-site-vlang) — open it in a workspace, prompt for changes, and ship your own version.

More open-source apps: [the Cenius-ai catalog](https://github.com/Cenius-ai) · [showcase index](https://github.com/Cenius-ai/showcase)

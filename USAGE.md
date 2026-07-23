# Using the Recipe Blog

Once the development server is running (`npm run dev`), open `http://localhost:3000`.

## Home page (`/`)

- Lists all published recipes with their title, description, publication date, and tags.
- Click any recipe title to open its full article.

## Recipe page (`/docs/[slug]`)

- Displays the full recipe content, rendered from Markdown.
- Shows the title, description, tags, and publication date.
- A sticky table of contents on the right side lists all section headings; clicking a heading scrolls to that section.
- To return to the home page, click the **← All recipes** link at the top.

### Adding your own recipe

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

## Search page (`/search`)

- Type into the search box and press Enter or click the button.
- You can also navigate directly with a query string: `/search?q=pancakes`.
- Search covers recipe titles, descriptions, tags, and body text.
- Results show title, description snippet, and tags; click to open the recipe.

## API Reference page (`/api-reference`)

- Documents a **hypothetical** REST API for a recipe platform.
- Lists endpoints for recipes, tags, and authentication.
- Serves as a reference example – the actual site does **not** run this API.

## Building a static export (optional)

If you prefer a fully static build:

```bash
npm run build
npx next export -o out
```

Then serve the `out/` directory with any static file server.
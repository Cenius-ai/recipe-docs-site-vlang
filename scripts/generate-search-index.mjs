import fs from "fs";
import path from "path";
import matter from "gray-matter";

const recipesDir = path.join(process.cwd(), "content", "recipes");
const outPath = path.join(process.cwd(), "public", "search-index.json");

function slugify(filename) {
  return filename.replace(/\.md$/, "");
}

function buildIndex() {
  const files = fs
    .readdirSync(recipesDir)
    .filter((f) => f.endsWith(".md"));

  const recipes = files.map((file) => {
    const raw = fs.readFileSync(path.join(recipesDir, file), "utf-8");
    const { data, content } = matter(raw);

    const tags = Array.isArray(data.tags)
      ? data.tags.map(String)
      : typeof data.tags === "string"
        ? data.tags.split(",").map((t) => t.trim())
        : [];

    return {
      slug: slugify(file),
      title: String(data.title ?? slugify(file)),
      description: String(data.description ?? ""),
      date: String(data.date ?? ""),
      tags,
      /* Store the full body for client-side search indexing */
      body: content,
    };
  });

  recipes.sort((a, b) => b.date.localeCompare(a.date));

  fs.writeFileSync(outPath, JSON.stringify(recipes, null, 2), "utf-8");
  console.log(
    `Search index generated: ${recipes.length} recipes → ${outPath}`
  );
}

buildIndex();

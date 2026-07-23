import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

export interface Recipe {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  contentHtml: string;
}

const recipesDir = path.join(process.cwd(), "content", "recipes");

/** Only slugs matching this pattern are valid — blocks path traversal. */
const VALID_SLUG_RE = /^[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]$|^[a-zA-Z0-9]$/;

function isValidSlug(slug: string): boolean {
  return VALID_SLUG_RE.test(slug) && !slug.includes("..");
}

/** Return every recipe slug (for generateStaticParams). */
export function getAllRecipeSlugs(): string[] {
  const entries = fs.readdirSync(recipesDir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && e.name.endsWith(".md"))
    .map((e) => e.name.replace(/\.md$/, ""));
}

/** Return full metadata + HTML for a single recipe. */
export function getRecipeBySlug(slug: string): Recipe | null {
  // Reject any slug that could escape the recipes directory via path traversal.
  if (!isValidSlug(slug)) return null;

  const filePath = path.join(recipesDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const title = String(data.title ?? slug);
  const description = String(data.description ?? "");
  const date = String(data.date ?? "");
  const tags: string[] = Array.isArray(data.tags)
    ? data.tags.map(String)
    : typeof data.tags === "string"
      ? data.tags.split(",").map((t: string) => t.trim())
      : [];

  const contentHtml = marked.parse(content, { async: false }) as string;

  return { slug, title, description, date, tags, contentHtml };
}

/** Return metadata (no HTML) for all recipes, sorted by date descending. */
export function getAllRecipes(): Omit<Recipe, "contentHtml">[] {
  const slugs = getAllRecipeSlugs();
  const recipes = slugs
    .map((slug) => {
      const r = getRecipeBySlug(slug);
      if (!r) return null;
      const { contentHtml: _, ...meta } = r;
      return meta;
    })
    .filter((r): r is NonNullable<typeof r> => r !== null);

  recipes.sort((a, b) => b.date.localeCompare(a.date));
  return recipes;
}

/** Return full recipe objects for search index generation. */
export function getAllRecipesFull(): Recipe[] {
  const slugs = getAllRecipeSlugs();
  return slugs
    .map((slug) => getRecipeBySlug(slug))
    .filter((r): r is Recipe => r !== null);
}

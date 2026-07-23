import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllRecipeSlugs, getRecipeBySlug } from "@/lib/recipes";

interface DocArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllRecipeSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DocArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) return { title: "Recipe not found" };

  return {
    title: recipe.title,
    description: recipe.description,
    openGraph: {
      title: recipe.title,
      description: recipe.description,
    },
  };
}

/** Extract h2 headings from rendered HTML for the sticky TOC. */
function extractHeadings(html: string): { id: string; text: string }[] {
  const re = /<h2[^>]*>(.*?)<\/h2>/gi;
  const headings: { id: string; text: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    const text = m[1].replace(/<[^>]+>/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    headings.push({ id, text });
  }
  return headings;
}

/** Inject id attributes into h2 elements so the TOC links work. */
function withHeadingIds(html: string): string {
  return html.replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (_m, attrs, content) => {
    const text = content.replace(/<[^>]+>/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    return `<h2${attrs} id="${id}">${content}</h2>`;
  });
}

export default async function DocArticlePage({ params }: DocArticlePageProps) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);

  if (!recipe) {
    notFound();
  }

  const headings = extractHeadings(recipe.contentHtml);
  const bodyHtml = withHeadingIds(recipe.contentHtml);

  return (
    <>
      {/* ── Main column ── */}
      <article className="article-main">
        <header className="mb-10">
          <Link
            href="/"
            className="inline-block text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle hover:text-accent transition-colors duration-300 no-underline hover:no-underline mb-5"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            &larr; All recipes
          </Link>

          <h1
            className="text-4xl font-semibold tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-alegreya), serif" }}
          >
            {recipe.title}
          </h1>

          <p
            className="mt-3 text-lg text-fg-muted leading-relaxed max-w-[60ch]"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            {recipe.description}
          </p>

          <div
            className="mt-4 flex flex-wrap items-center gap-3 text-sm text-fg-subtle"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            <time dateTime={recipe.date}>
              {new Date(recipe.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            {recipe.tags.length > 0 && (
              <span className="flex flex-wrap gap-1.5">
                {recipe.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block border border-border px-2 py-0.5 text-xs tracking-wide uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </span>
            )}
          </div>
        </header>

        <hr />

        <div
          className="prose-custom mt-8"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />

        <hr />

        <footer className="mt-10">
          <Link
            href="/"
            className="inline-block text-sm font-medium text-accent hover:underline"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            &larr; Back to all recipes
          </Link>
        </footer>
      </article>

      {/* ── Right rail: sticky TOC ── */}
      <aside className="article-rail">
        {headings.length > 0 && (
          <nav aria-label="Table of Contents">
            <h4
              className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-subtle mb-4"
              style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
            >
              On this page
            </h4>
            <ul className="space-y-2">
              {headings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="block text-sm text-fg-muted hover:text-accent no-underline hover:no-underline transition-colors duration-300 leading-snug"
                    style={{
                      fontFamily: "var(--font-alegreya-sans), sans-serif",
                    }}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="mt-8 pt-6 border-t border-border-hairline">
          <h4
            className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-subtle mb-3"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            Tags
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {recipe.tags.map((tag) => (
              <a
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="inline-block border border-border px-2 py-0.5 text-[0.7rem] tracking-wide uppercase text-fg-subtle hover:text-accent hover:border-accent no-underline hover:no-underline transition-colors duration-300"
                style={{
                  fontFamily: "var(--font-alegreya-sans), sans-serif",
                }}
              >
                {tag}
              </a>
            ))}
          </div>
        </div>

        {/* Decorative sticker */}
        <div className="mt-8 pt-6 border-t border-border-hairline flex justify-center">
          <span
            className="sticker inline-flex items-center justify-center w-16 h-16 bg-surface text-accent"
            aria-hidden="true"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#986438"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
              <path d="M7 2v20" />
              <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
            </svg>
          </span>
        </div>
      </aside>
    </>
  );
}

"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import FlexSearch from "flexsearch";

interface RecipeEntry {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  body: string;
}

/* eslint-disable @typescript-eslint/no-explicit-any */

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") ?? "";

  const [recipes, setRecipes] = useState<RecipeEntry[]>([]);
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<RecipeEntry[] | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/search-index.json")
      .then((r) => r.json())
      .then((data: RecipeEntry[]) => {
        if (cancelled) return;
        setRecipes(data);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const index = useMemo(() => {
    if (recipes.length === 0) return null;
    const doc = new FlexSearch.Document({
      document: {
        id: "id",
        index: ["title", "description", "tags", "body"],
        store: ["slug", "title", "description", "date", "tags"],
      },
      tokenize: "forward",
    });
    recipes.forEach((r, i) => {
      doc.add({
        id: i,
        title: r.title,
        description: r.description,
        tags: r.tags.join(" "),
        body: r.body,
        slug: r.slug,
        date: r.date,
      } as any);
    });
    return doc;
  }, [recipes]);

  useEffect(() => {
    if (!index || !loaded) return;
    const q = query.trim();
    if (q.length === 0) {
      setResults(null);
      return;
    }
    const hits = index.search(q, { enrich: true, limit: 20 }) as any[];
    const seen = new Set<number>();
    const found: RecipeEntry[] = [];
    for (const field of hits) {
      for (const item of field.result) {
        const id = item.id as number;
        if (!seen.has(id)) {
          seen.add(id);
          found.push(item.doc as unknown as RecipeEntry);
        }
      }
    }
    setResults(found);
  }, [query, index, loaded]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`, {
        scroll: false,
      });
    }
  };

  const showResults = results !== null;

  return (
    <>
      {/* ── Main column ── */}
      <div className="article-main">
        <section className="mb-10">
          <h1
            className="text-4xl font-semibold tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-alegreya), serif" }}
          >
            Search recipes
          </h1>
          <p
            className="mt-2 text-fg-muted"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            Search by title, ingredient, tag, or technique.
          </p>
        </section>

        <form onSubmit={handleSubmit} className="mb-10" role="search">
          <div className="flex gap-3">
            <input
              type="search"
              name="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Try "pancakes", "curry", or "chocolate"'
              className="w-full max-w-[50ch] border border-border bg-surface px-4 py-3 text-base text-fg placeholder:text-fg-subtle focus:outline-none focus:border-accent transition-colors duration-300"
              style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
              autoFocus
            />
            <button
              type="submit"
              className="bg-accent text-accent-fg px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity duration-300 cursor-pointer"
              style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
            >
              Search
            </button>
          </div>
        </form>

        {!loaded && (
          <p
            className="text-fg-muted text-sm"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            Loading search index…
          </p>
        )}

        {loaded && !showResults && (
          <div
            className="text-fg-muted"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            <p>Enter a search term above to find recipes.</p>
            <p className="mt-2 text-sm">
              Example searches: <em>pancakes</em>, <em>vegan</em>,{" "}
              <em>Italian</em>, <em>chocolate</em>
            </p>
          </div>
        )}

        {showResults && results && results.length === 0 && (
          <div
            className="text-fg-muted"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            <p>No recipes found for &ldquo;{query}&rdquo;.</p>
            <p className="mt-1 text-sm">
              Try a different term or{" "}
              <Link href="/" className="text-accent hover:underline">
                browse all recipes
              </Link>
              .
            </p>
          </div>
        )}

        {showResults && results && results.length > 0 && (
          <>
            <p
              className="text-sm text-fg-muted mb-5"
              style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
            >
              {results.length} recipe{results.length !== 1 ? "s" : ""} matching
              &ldquo;{query}&rdquo;
            </p>
            <ul className="divide-y divide-border-hairline">
              {results.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/docs/${r.slug}`}
                    className="group block py-5 no-underline hover:no-underline"
                  >
                    <article>
                      <h3
                        className="text-xl font-medium text-fg group-hover:text-accent transition-colors duration-300"
                        style={{
                          fontFamily: "var(--font-alegreya), serif",
                        }}
                      >
                        {r.title}
                      </h3>
                      <p
                        className="mt-1 text-sm text-fg-muted leading-relaxed max-w-[60ch]"
                        style={{
                          fontFamily: "var(--font-alegreya-sans), sans-serif",
                        }}
                      >
                        {r.description}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                        {r.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-block border border-border px-2 py-0.5 text-[0.7rem] tracking-wide uppercase text-fg-subtle"
                            style={{
                              fontFamily:
                                "var(--font-alegreya-sans), sans-serif",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {/* ── Right rail ── */}
      <aside className="article-rail">
        <div>
          <h4
            className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-subtle mb-3"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            Search Tips
          </h4>
          <ul
            className="space-y-2 text-sm text-fg-muted"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            <li>Search by ingredient (&ldquo;chicken&rdquo;)</li>
            <li>Search by cuisine (&ldquo;italian&rdquo;)</li>
            <li>Search by meal type (&ldquo;breakfast&rdquo;)</li>
            <li>Search by technique (&ldquo;roasted&rdquo;)</li>
          </ul>
        </div>

        <div className="mt-8 pt-6 border-t border-border-hairline">
          <h4
            className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-subtle mb-3"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            Popular Tags
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {[
              "breakfast",
              "vegan",
              "italian",
              "dessert",
              "asian",
              "mexican",
            ].map((tag) => (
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
      </aside>
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <p
          className="text-fg-muted text-sm"
          style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
        >
          Loading search…
        </p>
      }
    >
      <SearchContent />
    </Suspense>
  );
}

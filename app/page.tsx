import Link from "next/link";
import { getAllRecipes } from "@/lib/recipes";

export default function HomePage() {
  const recipes = getAllRecipes();

  return (
    <>
      {/* ── Main column ── */}
      <div className="article-main">
        {/* Hero */}
        <section className="mb-8">
          <h1
            className="text-4xl font-semibold tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-alegreya), serif" }}
          >
            Recipes worth sharing
          </h1>
          <p
            className="mt-3 text-lg text-fg-muted leading-relaxed max-w-[60ch]"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            A hand-tended collection for everyday cooking. Every recipe has been
            tested in real kitchens, written with care, and designed to work the
            first time.
          </p>
        </section>

        {/* ── Organic wave divider ── */}
        <svg
          className="wave-divider mb-6"
          viewBox="0 0 800 40"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 20 Q50 0 100 18 T200 22 T300 16 T400 20 T500 14 T600 22 T700 18 T800 20 L800 40 L0 40 Z"
            fill="var(--color-surface-muted)"
          />
        </svg>

        {/* Recipe list */}
        <section className="bg-surface-muted -mx-4 px-4 pt-6 pb-2">
          <h2
            className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-subtle mb-4"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            All recipes
          </h2>

          {recipes.length === 0 ? (
            <p
              className="text-fg-muted"
              style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
            >
              No recipes published yet.
            </p>
          ) : (
            <ul className="divide-y divide-border-hairline">
              {recipes.map((recipe) => (
                <li key={recipe.slug}>
                  <Link
                    href={`/docs/${recipe.slug}`}
                    className="group block py-5 no-underline hover:no-underline"
                  >
                    <article>
                      <h3
                        className="text-xl font-medium text-fg group-hover:text-accent transition-colors duration-300"
                        style={{ fontFamily: "var(--font-alegreya), serif" }}
                      >
                        {recipe.title}
                      </h3>
                      <p
                        className="mt-1 text-sm text-fg-muted leading-relaxed max-w-[60ch]"
                        style={{
                          fontFamily: "var(--font-alegreya-sans), sans-serif",
                        }}
                      >
                        {recipe.description}
                      </p>
                      <div
                        className="mt-3 flex flex-wrap items-center gap-3 text-xs text-fg-subtle"
                        style={{
                          fontFamily: "var(--font-alegreya-sans), sans-serif",
                        }}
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
                                className="inline-block border border-border px-2 py-0.5 text-[0.7rem] tracking-wide uppercase"
                              >
                                {tag}
                              </span>
                            ))}
                          </span>
                        )}
                      </div>
                    </article>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* ── Right rail ── */}
      <aside className="article-rail">
        <div className="mb-8">
          <h4
            className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-subtle mb-3"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            About
          </h4>
          <p
            className="text-sm text-fg-muted leading-relaxed"
            style={{ fontFamily: "var(--font-alegreya), serif" }}
          >
            A hand-tended collection of recipes for everyday cooking. Every
            recipe has been tested in real kitchens, written with care, and
            designed to work the first time.
          </p>
        </div>

        <div>
          <h4
            className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-subtle mb-3"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            Browse by Tag
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {[
              "breakfast",
              "vegan",
              "italian",
              "dessert",
              "soup",
              "salad",
              "mexican",
              "asian",
              "baking",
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

        {/* Hand-drawn annotation arrow */}
        <div className="mt-8 pt-6 border-t border-border-hairline">
          <p
            className="text-xs text-fg-subtle italic"
            style={{ fontFamily: "var(--font-alegreya), serif" }}
          >
            Try searching for an ingredient or technique{" "}
            <svg
              className="hand-arrow"
              viewBox="0 0 48 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M2 10 Q12 2 24 10 T46 8"
                stroke="#986438"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M40 4 L46 8 L40 12"
                stroke="#986438"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </p>
        </div>
      </aside>
    </>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "API Reference",
  description:
    "Hypothetical REST API documentation for The Seasoned Spoon recipe platform.",
};

export default function ApiReferencePage() {
  return (
    <>
      {/* ── Main column ── */}
      <div className="article-main">
        <section className="mb-10">
          <h1
            className="text-4xl font-semibold tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-alegreya), serif" }}
          >
            API Reference
          </h1>
          <p
            className="mt-2 text-fg-muted max-w-[60ch]"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            This page documents the hypothetical REST API that powers The
            Seasoned Spoon. All endpoints return JSON. The base URL for all
            requests is{" "}
            <code>https://api.seasonedspoon.com/v1</code>.
          </p>
        </section>

        <hr />

        <section className="mt-8 prose-custom">
          <h2 id="authentication">Authentication</h2>
          <p>
            The API uses API-key authentication. Include your key in the{" "}
            <code>Authorization</code> header on every request:
          </p>
          <pre className="bg-surface-muted p-4 text-sm overflow-x-auto my-4 font-mono">
            Authorization: Bearer sk_ss_live_xxxxxxxxxxxxxxxxxxxx
          </pre>
          <p>
            Keys are issued from the dashboard under{" "}
            <em>Settings &rarr; API</em>. Each key is scoped to a single
            workspace.
          </p>

          <h2 id="recipes">Recipes</h2>
          <p>
            The core resource. Every recipe has a unique <code>slug</code> that
            serves as its canonical identifier.
          </p>

          <h3 id="list-recipes">List all recipes</h3>
          <pre className="bg-surface-muted p-4 text-sm overflow-x-auto my-4 font-mono">
{`GET /v1/recipes
?page=1
&per_page=20
&sort=date_desc
&tag=breakfast`}
          </pre>
          <p>
            Returns a paginated, sorted list of recipe summaries. Optional query
            parameters filter by tag and sort order.
          </p>

          <h4>Response (200)</h4>
          <pre className="bg-surface-muted p-4 text-sm overflow-x-auto my-4 font-mono">
{`{
  "data": [
    {
      "slug": "classic-pancakes",
      "title": "Classic Buttermilk Pancakes",
      "description": "Golden, fluffy pancakes...",
      "date": "2025-11-02",
      "tags": ["breakfast", "american", "sweet"]
    }
  ],
  "meta": {
    "page": 1,
    "per_page": 20,
    "total": 8
  }
}`}
          </pre>

          <h3 id="get-recipe">Get a single recipe</h3>
          <pre className="bg-surface-muted p-4 text-sm overflow-x-auto my-4 font-mono">
{`GET /v1/recipes/:slug`}
          </pre>
          <p>
            Returns the full recipe object including the rendered body content.
          </p>

          <h4>Response (200)</h4>
          <pre className="bg-surface-muted p-4 text-sm overflow-x-auto my-4 font-mono">
{`{
  "data": {
    "slug": "classic-pancakes",
    "title": "Classic Buttermilk Pancakes",
    "description": "Golden, fluffy pancakes...",
    "date": "2025-11-02",
    "tags": ["breakfast", "american", "sweet"],
    "body_html": "<p>Fluffy, golden, and impossibly tender...</p>"
  }
}`}
          </pre>

          <h3 id="search-recipes">Search recipes</h3>
          <pre className="bg-surface-muted p-4 text-sm overflow-x-auto my-4 font-mono">
{`GET /v1/recipes/search?q=pancakes&limit=10`}
          </pre>
          <p>
            Full-text search across recipe titles, descriptions, tags, and body
            content. Results are ranked by relevance.
          </p>

          <h2 id="tags">Tags</h2>

          <h3 id="list-tags">List all tags</h3>
          <pre className="bg-surface-muted p-4 text-sm overflow-x-auto my-4 font-mono">
{`GET /v1/tags`}
          </pre>
          <p>
            Returns every tag currently in use, with a count of recipes per tag.
          </p>

          <h2 id="errors">Error responses</h2>
          <p>
            The API uses standard HTTP status codes. All errors return a
            consistent JSON shape:
          </p>
          <pre className="bg-surface-muted p-4 text-sm overflow-x-auto my-4 font-mono">
{`{
  "error": {
    "code": "not_found",
    "message": "No recipe found with slug 'nonexistent'."
  }
}`}
          </pre>

          <table className="w-full text-sm mt-4 border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th
                  className="text-left py-2 pr-4 font-medium"
                  style={{
                    fontFamily: "var(--font-alegreya-sans), sans-serif",
                  }}
                >
                  Status
                </th>
                <th
                  className="text-left py-2 pr-4 font-medium"
                  style={{
                    fontFamily: "var(--font-alegreya-sans), sans-serif",
                  }}
                >
                  Code
                </th>
                <th
                  className="text-left py-2 font-medium"
                  style={{
                    fontFamily: "var(--font-alegreya-sans), sans-serif",
                  }}
                >
                  Meaning
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["400", "bad_request", "Invalid parameters"],
                ["401", "unauthorized", "Missing or invalid API key"],
                ["404", "not_found", "Resource does not exist"],
                ["429", "rate_limited", "Too many requests"],
                ["500", "internal_error", "Something went wrong on our end"],
              ].map(([status, code, meaning]) => (
                <tr key={code} className="border-b border-border-hairline">
                  <td
                    className="py-2 pr-4 font-mono text-xs"
                    style={{
                      fontFamily: "var(--font-alegreya-sans), sans-serif",
                    }}
                  >
                    {status}
                  </td>
                  <td
                    className="py-2 pr-4 font-mono text-xs"
                    style={{
                      fontFamily: "var(--font-alegreya-sans), sans-serif",
                    }}
                  >
                    {code}
                  </td>
                  <td
                    className="py-2 text-fg-muted"
                    style={{
                      fontFamily: "var(--font-alegreya-sans), sans-serif",
                    }}
                  >
                    {meaning}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      {/* ── Right rail: section nav ── */}
      <aside className="article-rail">
        <nav aria-label="Page sections">
          <h4
            className="text-xs font-semibold uppercase tracking-[0.2em] text-fg-subtle mb-4"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            On this page
          </h4>
          <ul className="space-y-2">
            {[
              { id: "authentication", label: "Authentication" },
              { id: "recipes", label: "Recipes" },
              { id: "list-recipes", label: "List all recipes", indent: true },
              { id: "get-recipe", label: "Get a single recipe", indent: true },
              {
                id: "search-recipes",
                label: "Search recipes",
                indent: true,
              },
              { id: "tags", label: "Tags" },
              { id: "list-tags", label: "List all tags", indent: true },
              { id: "errors", label: "Error responses" },
            ].map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`block text-sm text-fg-muted hover:text-accent no-underline hover:no-underline transition-colors duration-300 leading-snug ${
                    item.indent ? "pl-3" : ""
                  }`}
                  style={{
                    fontFamily: "var(--font-alegreya-sans), sans-serif",
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}

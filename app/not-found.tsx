import Link from "next/link";

export default function NotFound() {
  return (
    <div className="article-main py-16 text-center">
      <h1
        className="text-4xl font-semibold tracking-tight"
        style={{ fontFamily: "var(--font-alegreya), serif" }}
      >
        404
      </h1>
      <p
        className="mt-3 text-fg-muted"
        style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
      >
        This page doesn&rsquo;t exist. Maybe it was a recipe that got eaten.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm font-medium text-accent hover:underline"
        style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
      >
        &larr; Back to the index
      </Link>
    </div>
  );
}

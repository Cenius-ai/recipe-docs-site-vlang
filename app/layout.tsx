import type { Metadata } from "next";
import { Alegreya, Alegreya_Sans } from "next/font/google";
import "./globals.css";

const alegreya = Alegreya({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-alegreya",
  display: "swap",
});

const alegreyaSans = Alegreya_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-alegreya-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Seasoned Spoon — Recipes Worth Sharing",
    template: "%s — The Seasoned Spoon",
  },
  description:
    "A hand-tended collection of recipes for everyday cooking. Pancakes, curries, ramen, and more — tested, written, and photographed with care.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${alegreya.variable} ${alegreyaSans.variable}`}
    >
      <body className="min-h-screen bg-background text-fg antialiased">
        <div className="mx-auto max-w-[1200px] px-6">
          {/* ── Header ── */}
          <header className="border-b border-border-hairline py-8">
            <a
              href="/"
              className="inline-block text-2xl font-semibold tracking-tight text-fg no-underline hover:no-underline"
              style={{ fontFamily: "var(--font-alegreya), serif" }}
            >
              The Seasoned Spoon
            </a>
            <p
              className="mt-1 text-sm text-fg-muted"
              style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
            >
              Recipes for everyday cooking, tested and written with care.
            </p>
            <nav
              className="mt-5 flex flex-wrap gap-6 text-sm font-medium"
              style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
            >
              <a
                href="/"
                className="text-fg-muted hover:text-accent transition-colors duration-300"
              >
                Index
              </a>
              <a
                href="/search"
                className="text-fg-muted hover:text-accent transition-colors duration-300"
              >
                Search
              </a>
              <a
                href="/api-reference"
                className="text-fg-muted hover:text-accent transition-colors duration-300"
              >
                API Reference
              </a>
            </nav>
          </header>

          {/* ── Main content area: pages control the grid children ── */}
          <div className="article-with-rail py-10">{children}</div>

          {/* ── Footer ── */}
          <footer
            className="border-t border-border-hairline py-8 text-center text-xs text-fg-subtle"
            style={{ fontFamily: "var(--font-alegreya-sans), sans-serif" }}
          >
            <p>The Seasoned Spoon &copy; {new Date().getFullYear()}</p>
            <p className="mt-1">
              Built with care. Recipes tested in real kitchens.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}

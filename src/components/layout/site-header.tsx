import Link from "next/link";

import ThemeToggle from "@/components/layout/theme-toggle";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="font-mono text-sm font-bold tracking-[0.2em] text-primary uppercase"
        >
          Catálogo
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
import Link from "next/link";
import { person } from "@/lib/site";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--color-border)] bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="text-lg font-semibold text-[color:var(--color-foreground)]"
        >
          {person.name}
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-[color:var(--color-muted)] sm:flex">
          <Link className="hover:text-[color:var(--color-foreground)]" href="/#about">
            About
          </Link>
          <Link
            className="hover:text-[color:var(--color-foreground)]"
            href="/#experience"
          >
            Experience
          </Link>
          <Link
            className="hover:text-[color:var(--color-foreground)]"
            href="/#projects"
          >
            Projects
          </Link>
          <Link className="hover:text-[color:var(--color-foreground)]" href="/#contact">
            Contact
          </Link>
          <Link
            className="rounded-full border border-[color:var(--color-border)] bg-white px-4 py-2 text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface-2)]"
            href="/resume"
          >
            Resume
          </Link>
        </nav>
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-3 sm:hidden sm:px-8">
        <div className="flex gap-2 overflow-x-auto text-xs text-[color:var(--color-muted)]">
          <Link
            className="shrink-0 rounded-full border border-[color:var(--color-border)] bg-white px-3 py-1.5 hover:text-[color:var(--color-foreground)]"
            href="/#about"
          >
            About
          </Link>
          <Link
            className="shrink-0 rounded-full border border-[color:var(--color-border)] bg-white px-3 py-1.5 hover:text-[color:var(--color-foreground)]"
            href="/#experience"
          >
            Experience
          </Link>
          <Link
            className="shrink-0 rounded-full border border-[color:var(--color-border)] bg-white px-3 py-1.5 hover:text-[color:var(--color-foreground)]"
            href="/#projects"
          >
            Projects
          </Link>
          <Link
            className="shrink-0 rounded-full border border-[color:var(--color-border)] bg-white px-3 py-1.5 hover:text-[color:var(--color-foreground)]"
            href="/#contact"
          >
            Contact
          </Link>
          <Link
            className="shrink-0 rounded-full border border-[color:var(--color-border)] bg-white px-3 py-1.5 text-[color:var(--color-foreground)]"
            href="/resume"
          >
            Resume
          </Link>
        </div>
      </div>
    </header>
  );
}


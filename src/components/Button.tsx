"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-[color:var(--color-foreground)] text-white border border-[color:var(--color-foreground)] hover:opacity-90",
  secondary:
    "bg-white text-[color:var(--color-foreground)] border border-[color:var(--color-border)] hover:bg-[color:var(--color-surface-2)]",
  ghost:
    "bg-transparent text-[color:var(--color-muted)] border border-transparent hover:text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface-2)]",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-ring)]";

  const cls = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link className={cls} href={href}>
      {children}
    </Link>
  );
}


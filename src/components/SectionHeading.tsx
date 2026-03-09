import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  right,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6">
      <div>
        {eyebrow ? (
          <div className="mb-2 font-mono text-xs text-[color:var(--color-muted)]">
            {eyebrow}
          </div>
        ) : null}
        <h2 className="text-2xl font-semibold tracking-tight text-[color:var(--color-foreground)] sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[color:var(--color-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      {right ? <div className="hidden sm:block">{right}</div> : null}
    </div>
  );
}


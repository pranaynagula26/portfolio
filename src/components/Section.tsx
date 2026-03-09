import type { ReactNode } from "react";

export function Section({
  id,
  children,
  className = "",
  hasDivider = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  hasDivider?: boolean;
}) {
  return (
    <section
      id={id}
      className={[
        "relative",
        hasDivider ? "border-b border-[color:var(--color-border)]" : "",
        className,
      ].join(" ")}
    >
      {children}
    </section>
  );
}


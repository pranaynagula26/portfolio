import type { ReactNode } from "react";

export function GradientBorder({
  children,
  className = "",
  rounded = "rounded-3xl",
}: {
  children: ReactNode;
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      className={[
        rounded,
        "border border-[color:var(--color-border)]",
        "bg-[color:var(--color-background)]",
        "shadow-[0_18px_50px_-40px_var(--shadow-2)]",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}


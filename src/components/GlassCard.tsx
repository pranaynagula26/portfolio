import type { ReactNode } from "react";

export function GlassCard({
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
        "bg-[color:var(--color-surface-1)]",
        "overflow-hidden",
        "shadow-[0_20px_60px_-50px_var(--shadow)]",
        "transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)]",
        "hover:scale-[1.02] hover:shadow-[0_24px_48px_-40px_var(--shadow)]",
        "motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:hover:shadow-[0_20px_60px_-50px_var(--shadow)]",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}


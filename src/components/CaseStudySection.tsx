import type { ReactNode } from "react";
import { GradientBorder } from "@/components/GradientBorder";
import { GlassCard } from "@/components/GlassCard";

export function CaseStudySection({
  title,
  children,
  right,
}: {
  title: string;
  children: ReactNode;
  right?: ReactNode;
}) {
  return (
    <GradientBorder>
      <GlassCard className="p-6">
        <div className="mb-4 flex items-end justify-between gap-6">
          <h2 className="text-lg font-semibold tracking-tight text-[color:var(--color-foreground)]">
            {title}
          </h2>
          {right ? <div className="hidden sm:block">{right}</div> : null}
        </div>
        {children}
      </GlassCard>
    </GradientBorder>
  );
}


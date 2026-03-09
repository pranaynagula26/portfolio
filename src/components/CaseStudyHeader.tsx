"use client";

import { motion } from "framer-motion";
import type { CaseStudy } from "@/lib/site";
import { Button } from "@/components/Button";
import { GradientBorder } from "@/components/GradientBorder";
import { GlassCard } from "@/components/GlassCard";

export function CaseStudyHeader({ cs }: { cs: CaseStudy }) {
  return (
    <GradientBorder>
      <GlassCard className="p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-xs text-[color:var(--color-muted)]">
            /projects/{cs.slug}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button href="/projects" variant="ghost">
              Back to projects
            </Button>
            <Button href="/resume" variant="secondary">
              Resume
            </Button>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[color:var(--color-foreground)] sm:text-4xl">
              {cs.title}
            </h1>
            <p className="mt-3 text-sm leading-7 text-[color:var(--color-muted)]">
              {cs.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { k: "Domain", v: cs.domain },
                { k: "Role", v: cs.role },
                cs.timeframe ? { k: "Time", v: cs.timeframe } : null,
              ]
                .filter(Boolean)
                .map((x) => (
                  <span
                    key={(x as { k: string; v: string }).k}
                    className="rounded-2xl border border-[color:var(--color-border)] bg-white/60 px-3 py-2 text-xs backdrop-blur"
                  >
                    <span className="font-mono text-[11px] text-[color:var(--color-muted)]">
                      {(x as { k: string; v: string }).k}{" "}
                    </span>
                    <span className="text-[color:var(--color-foreground)]">
                      {(x as { k: string; v: string }).v}
                    </span>
                  </span>
                ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {cs.metrics.slice(0, 3).map((m, idx) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  ease: "easeOut",
                  delay: 0.06 * idx,
                }}
                className="rounded-2xl border border-[color:var(--color-border)] bg-white/60 p-4 backdrop-blur"
              >
                <div className="font-mono text-[11px] text-[color:var(--color-muted)]">
                  {m.label}
                </div>
                <div className="mt-1 text-lg font-semibold text-[color:var(--color-foreground)]">
                  {m.value}
                </div>
                {m.note ? (
                  <div className="mt-1 text-[11px] text-[color:var(--color-muted)]">
                    {m.note}
                  </div>
                ) : null}
              </motion.div>
            ))}
          </div>
        </div>
    </GlassCard>
    </GradientBorder>
  );
}


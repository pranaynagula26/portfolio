 "use client";

import type { FeaturedProject } from "@/lib/site";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { Button } from "@/components/Button";
import { GradientBorder } from "@/components/GradientBorder";
import { GlassCard } from "@/components/GlassCard";
import { motion } from "framer-motion";

export function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <GradientBorder className="group">
      <motion.article
        whileHover={{ y: -2 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      >
        <GlassCard className="p-6">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-tight text-[color:var(--color-foreground)]">
                  {project.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-7 text-[color:var(--color-muted)]">
                {project.summary}
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {project.metrics.slice(0, 3).map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-[color:var(--color-border)] bg-white/60 p-3 backdrop-blur"
                  >
                    <div className="font-mono text-[11px] text-[color:var(--color-muted)]">
                      {m.label}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[color:var(--color-foreground)]">
                      {m.value}
                    </div>
                    {m.note ? (
                      <div className="mt-0.5 text-[11px] text-[color:var(--color-muted)]">
                        {m.note}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-xl border border-[color:var(--color-border)] bg-white/60 px-2.5 py-1 font-mono text-[11px] text-[color:var(--color-foreground)]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-[color:var(--color-border)] bg-white/60 p-4 backdrop-blur">
                <div className="font-mono text-xs text-[color:var(--color-muted)]">
                  Impact
                </div>
                <ul className="mt-2 space-y-1 text-sm text-[color:var(--color-muted)]">
                  {project.impact.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent-2)]" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button href={`/projects/${project.slug}`} variant="secondary">
                  Open case study
                </Button>
                <Button href="/resume" variant="ghost">
                  Resume
                </Button>
              </div>
            </div>

            <ArchitectureDiagram title="Architecture" diagram={project.diagram} />
          </div>
        </GlassCard>
      </motion.article>
    </GradientBorder>
  );
}


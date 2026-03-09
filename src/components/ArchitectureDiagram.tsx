"use client";

import { useId, useMemo, useState } from "react";
import type { Diagram } from "@/lib/site";
import { Tooltip } from "@/components/Tooltip";

function NodeBox({
  label,
  active,
  onEnter,
  onLeave,
}: {
  label: string;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onFocus={onEnter}
        onBlur={onLeave}
        className={[
          "w-full rounded-2xl border px-3 py-2 text-left font-mono text-xs leading-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-accent-2)]/25",
          active
            ? "border-[color:color-mix(in_oklab,var(--color-accent),var(--color-border))] bg-[color:var(--color-surface-2)] text-[color:var(--color-foreground)] shadow-[0_18px_50px_-34px_var(--shadow)]"
            : "border-[color:var(--color-border)] bg-[color:var(--color-surface-1)] text-[color:var(--color-muted)] hover:text-[color:var(--color-foreground)]",
        ].join(" ")}
      >
        {label}
      </button>
    </div>
  );
}

export function ArchitectureDiagram({
  title,
  diagram,
}: {
  title: string;
  diagram: Diagram;
}) {
  const baseId = useId();
  const [activeId, setActiveId] = useState<string | null>(null);

  const active = useMemo(() => {
    if (!activeId) return null;
    return diagram.nodes.find((n) => n.id === activeId) ?? null;
  }, [activeId, diagram.nodes]);

  return (
    <div className="rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-1)] p-4 shadow-[0_30px_90px_-60px_var(--shadow)]">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="text-sm font-semibold text-[color:var(--color-foreground)]">
          {title}
        </div>
        <div className="text-xs text-[color:var(--color-muted)]">
          Hover for notes
        </div>
      </div>

      <div className="relative">
        <div className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-3 md:overflow-x-auto md:pb-1">
          {diagram.nodes.map((node, idx) => {
            const isActive = activeId === node.id;
            const tooltipId = `${baseId}-${node.id}`;
            const isLast = idx === diagram.nodes.length - 1;

            return (
              <div key={node.id} className="relative md:flex md:items-center md:gap-3">
                <div className="relative md:min-w-[220px] md:max-w-[260px] md:flex-1">
                  <NodeBox
                    label={node.label}
                    active={isActive}
                    onEnter={() => setActiveId(node.id)}
                    onLeave={() =>
                      setActiveId((cur) => (cur === node.id ? null : cur))
                    }
                  />
                  <Tooltip id={tooltipId} open={isActive}>
                    {node.tooltip}
                  </Tooltip>
                </div>

                {!isLast ? (
                  <>
                    {/* Mobile: vertical arrow */}
                    <div className="flex items-center justify-center py-1 md:hidden">
                      <div className="relative h-6 w-10">
                        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[color:var(--color-border)]" />
                        <div className="absolute left-1/2 bottom-0 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-[color:var(--color-border)]" />
                      </div>
                    </div>

                    {/* Desktop: horizontal arrow */}
                    <div className="hidden md:block">
                      <div className="relative h-6 w-10">
                        <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[color:var(--color-border)]" />
                        <div className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-[color:var(--color-border)]" />
                      </div>
                    </div>
                  </>
                ) : null}
              </div>
            );
          })}
        </div>

        {active ? (
          <div className="mt-3 rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] p-3 font-mono text-[11px] leading-5 text-[color:var(--color-muted)]">
            <span className="text-[color:var(--color-foreground)]">
              {active.label}:
            </span>{" "}
            {active.tooltip}
          </div>
        ) : (
          <div className="mt-3 rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] p-3 font-mono text-[11px] leading-5 text-[color:var(--color-muted)]">
            Hover a component to see its role in the system.
          </div>
        )}
      </div>
    </div>
  );
}


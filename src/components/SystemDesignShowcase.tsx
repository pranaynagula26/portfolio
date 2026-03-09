"use client";

import { useMemo, useState } from "react";
import { Modal } from "@/components/Modal";
import { GradientBorder } from "@/components/GradientBorder";
import { GlassCard } from "@/components/GlassCard";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

type Card = {
  key: string;
  title: string;
  subtitle: string;
  bullets: string[];
  diagramTitle: string;
  diagram: {
    nodes: { id: string; label: string; tooltip: string }[];
  };
};

export function SystemDesignShowcase() {
  const cards: Card[] = useMemo(
    () => [
      {
        key: "ai",
        title: "Conversational AI Architecture",
        subtitle: "Intent + RAG + orchestration with guardrails",
        bullets: [
          "Intent classification and entity extraction",
          "RAG grounding to prevent hallucinations",
          "API orchestration + safe fallbacks",
        ],
        diagramTitle: "Conversational AI Platform",
        diagram: {
          nodes: [
            {
              id: "channels",
              label: "Chat / Voice Channels",
              tooltip:
                "Multi-channel entry points with consistent routing, context, and UX.",
            },
            {
              id: "nlp",
              label: "Intent + Entity Layer",
              tooltip:
                "Maps utterances to intents/entities via training data, synonyms, and evaluation loops.",
            },
            {
              id: "rag",
              label: "RAG Knowledge Retrieval",
              tooltip:
                "Grounds responses using trusted KB content to improve factual accuracy.",
            },
            {
              id: "orchestration",
              label: "Dialog Orchestration",
              tooltip:
                "Validates slots, handles fallbacks, and routes to deterministic workflows/APIs.",
            },
            {
              id: "apis",
              label: "Enterprise APIs",
              tooltip:
                "Secure calls with timeouts/retries and structured error handling.",
            },
          ],
        },
      },
      {
        key: "kafka",
        title: "Event Driven Systems with Kafka",
        subtitle: "Durable streams + idempotent consumers",
        bullets: [
          "Producers emit business facts",
          "Topics as durable logs with partitions",
          "Consumers process with retries + idempotency",
        ],
        diagramTitle: "Kafka Event Pipeline",
        diagram: {
          nodes: [
            {
              id: "producer",
              label: "Producer Services",
              tooltip:
                "Emits events (facts) like TransactionAuthorized with stable schema.",
            },
            {
              id: "topic",
              label: "Kafka Topics",
              tooltip:
                "Durable logs; partition strategy controls ordering and scaling.",
            },
            {
              id: "consumer",
              label: "Consumer Services",
              tooltip:
                "Independent processing with idempotency and replay-safe handlers.",
            },
            {
              id: "store",
              label: "State + Read Models",
              tooltip:
                "Stores derived state and projections for fast reads and analytics.",
            },
          ],
        },
      },
      {
        key: "micro",
        title: "Distributed Microservices",
        subtitle: "Clear boundaries, safe deploys, observable systems",
        bullets: [
          "API gateway for routing + auth",
          "Service isolation + contract discipline",
          "Scalability patterns (bulkheads, caching, async)",
        ],
        diagramTitle: "Microservices Architecture",
        diagram: {
          nodes: [
            {
              id: "client",
              label: "Clients",
              tooltip:
                "Web tools and internal dashboards with predictable API contracts.",
            },
            {
              id: "gateway",
              label: "API Gateway",
              tooltip:
                "Auth, routing, throttling, and consistent error contracts.",
            },
            {
              id: "services",
              label: "Domain Services",
              tooltip:
                "Small services with clear ownership and independent deployment.",
            },
            {
              id: "data",
              label: "Service-owned Data",
              tooltip:
                "Avoid shared DB coupling; sync across services via APIs or events.",
            },
          ],
        },
      },
    ],
    [],
  );

  const [openKey, setOpenKey] = useState<string | null>(null);
  const active = cards.find((c) => c.key === openKey) ?? null;

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-3">
        {cards.map((c) => (
          <GradientBorder key={c.key} className="hover:brightness-[1.02]">
            <button
              type="button"
              onClick={() => setOpenKey(c.key)}
              className="block w-full text-left"
            >
              <GlassCard className="p-6">
                <div className="text-base font-semibold text-[color:var(--color-foreground)]">
                  {c.title}
                </div>
                <div className="mt-2 text-sm leading-7 text-[color:var(--color-muted)]">
                  {c.subtitle}
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent-2)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 font-mono text-[11px] text-[color:var(--color-muted)]">
                  Click to open diagram
                </div>
              </GlassCard>
            </button>
          </GradientBorder>
        ))}
      </div>

      <Modal
        open={!!active}
        title={active?.diagramTitle ?? "System design"}
        onClose={() => setOpenKey(null)}
      >
        {active ? (
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <div className="text-sm font-semibold text-[color:var(--color-foreground)]">
                What’s inside
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                {active.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl border border-[color:var(--color-border)] bg-white/60 p-4 font-mono text-[11px] leading-5 text-[color:var(--color-muted)]">
                Tip: hover any node in the diagram to see its role.
              </div>
            </div>

            <ArchitectureDiagram title="Architecture" diagram={active.diagram} />
          </div>
        ) : null}
      </Modal>
    </>
  );
}


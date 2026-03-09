import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Nav } from "@/components/Nav";
import { SectionHeading } from "@/components/SectionHeading";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { systemDesignNotes, type Diagram } from "@/lib/site";

export const metadata: Metadata = {
  title: "System Design Notes",
  description:
    "Design notes on conversational AI platforms, Kafka event-driven architectures, and distributed microservices.",
};

const diagrams: Record<string, Diagram> = {
  "Designing a Conversational AI Platform": {
    nodes: [
      {
        id: "channels",
        label: "Channels (Chat / Voice)",
        tooltip:
          "User entry points with consistent UX across modalities and regions.",
      },
      {
        id: "nlp",
        label: "Intent + Entity Layer",
        tooltip:
          "Intent classification and entity extraction with training data, synonyms, and evaluation loops.",
      },
      {
        id: "orchestration",
        label: "Dialog Orchestration",
        tooltip:
          "State management, validation, fallbacks, and routing to tools/APIs.",
      },
      {
        id: "rag",
        label: "RAG (Knowledge Grounding)",
        tooltip:
          "Retrieval step that grounds responses with trusted KB content to reduce hallucinations.",
      },
      {
        id: "apis",
        label: "API Integrations",
        tooltip:
          "Secure, audited calls into enterprise systems with strict error handling and timeouts.",
      },
    ],
  },
  "Event Driven Architecture with Kafka": {
    nodes: [
      {
        id: "producers",
        label: "Producers",
        tooltip:
          "Services emit events representing business facts (e.g., TransactionAuthorized).",
      },
      {
        id: "topics",
        label: "Kafka Topics",
        tooltip:
          "Durable append-only logs. Partitioning strategy affects ordering, throughput, and scaling.",
      },
      {
        id: "consumers",
        label: "Consumer Services",
        tooltip:
          "Independent services process events with retries, idempotency, and backpressure handling.",
      },
      {
        id: "pipelines",
        label: "Processing Pipelines",
        tooltip:
          "Stream processing / enrichment / fan-out with clear SLAs and observability.",
      },
    ],
  },
  "Distributed Microservices Architecture": {
    nodes: [
      {
        id: "gateway",
        label: "API Gateway",
        tooltip:
          "Routing, auth, rate limits, and consistent error contracts for clients.",
      },
      {
        id: "services",
        label: "Domain Services",
        tooltip:
          "Small, independently deployable services with clear responsibilities and ownership.",
      },
      {
        id: "data",
        label: "Database Isolation",
        tooltip:
          "Each service owns its data. Avoid shared DB coupling; sync via APIs or events.",
      },
      {
        id: "scale",
        label: "Scalability Patterns",
        tooltip:
          "Caching, async workflows, bulkheads, circuit breakers, and horizontal scaling strategies.",
      },
    ],
  },
};

export default function NotesPage() {
  return (
    <div className="min-h-dvh">
      <Nav />
      <main>
        <Container className="py-16">
          <SectionHeading
            eyebrow="/notes"
            title="System Design Notes"
            description="Documentation-style explanations with interactive diagrams. Hover each component for a concise role description."
          />

          <div className="space-y-8">
            {systemDesignNotes.map((n) => (
              <section
                key={n.title}
                className="rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-1)] p-6 shadow-[0_30px_90px_-70px_var(--shadow)]"
              >
                <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight text-[color:var(--color-foreground)]">
                      {n.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--color-muted)]">
                      Key topics:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {n.topics.map((t) => (
                        <span
                          key={t}
                          className="rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] px-3 py-1 font-mono text-[11px] text-[color:var(--color-foreground)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ArchitectureDiagram
                    title="Diagram"
                    diagram={diagrams[n.title] ?? { nodes: [] }}
                  />
                </div>
              </section>
            ))}
          </div>
        </Container>
      </main>
    </div>
  );
}


import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { Nav } from "@/components/Nav";
import { SectionHeading } from "@/components/SectionHeading";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { CaseStudyHeader } from "@/components/CaseStudyHeader";
import { CaseStudySection } from "@/components/CaseStudySection";
import { caseStudies } from "@/lib/site";
import { DataFlowBackdrop } from "@/components/DataFlowBackdrop";
import { FloatingOrnaments } from "@/components/FloatingOrnaments";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const cs = caseStudies.find((c) => c.slug === params.slug);
  if (!cs) return { title: "Project" };
  return {
    title: cs.title,
    description: cs.summary,
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const cs = caseStudies.find((c) => c.slug === params.slug);
  if (!cs) notFound();

  return (
    <div className="min-h-dvh">
      <Nav />
      <main>
        <section className="relative overflow-hidden border-b border-[color:var(--color-border)]">
          <DataFlowBackdrop />
          <FloatingOrnaments />
          <Container className="relative py-10 sm:py-14">
            <CaseStudyHeader cs={cs} />
          </Container>
        </section>

        <Container className="py-12 sm:py-14">
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="space-y-6">
              <CaseStudySection title="Problem">
                <p className="text-sm leading-7 text-[color:var(--color-muted)]">
                  {cs.problem}
                </p>
              </CaseStudySection>

              <CaseStudySection title="Constraints">
                <ul className="space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                  {cs.constraints.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent-2)]" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudySection>

              <CaseStudySection title="Approach">
                <ul className="space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                  {cs.approach.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent)]" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudySection>

              <CaseStudySection title="Tradeoffs / Decision log">
                <div className="space-y-3">
                  {cs.tradeoffs.map((t) => (
                    <div
                      key={t.decision}
                      className="rounded-2xl border border-[color:var(--color-border)] bg-white/60 p-4 backdrop-blur"
                    >
                      <div className="text-sm font-semibold text-[color:var(--color-foreground)]">
                        {t.decision}
                      </div>
                      <div className="mt-2 grid gap-2 text-sm leading-7 text-[color:var(--color-muted)]">
                        <div>
                          <span className="font-mono text-[11px] text-[color:var(--color-muted)]">
                            why
                          </span>{" "}
                          {t.why}
                        </div>
                        <div>
                          <span className="font-mono text-[11px] text-[color:var(--color-muted)]">
                            downside
                          </span>{" "}
                          {t.downside}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CaseStudySection>

              <CaseStudySection title="What I’d improve next">
                <ul className="space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                  {cs.whatIdImproveNext.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent-3)]" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudySection>
            </div>

            <div className="space-y-6">
              <ArchitectureDiagram title="System architecture" diagram={cs.diagram} />

              <CaseStudySection title="Design notes">
                <ul className="space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                  {cs.designNotes.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent-2)]" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudySection>

              <CaseStudySection title="Reliability">
                <ul className="space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                  {cs.reliability.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent)]" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudySection>

              <CaseStudySection title="Observability">
                <ul className="space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                  {cs.observability.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent-2)]" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudySection>

              <CaseStudySection title="Performance">
                <ul className="space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                  {cs.performance.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent-3)]" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudySection>

              <CaseStudySection title="Security / Compliance">
                <ul className="space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                  {cs.securityAndCompliance.map((x) => (
                    <li key={x} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-accent-2)]" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </CaseStudySection>
            </div>
          </div>

          <div className="mt-10">
            <SectionHeading
              eyebrow="NEXT"
              title="More case studies"
              description="Explore other systems and engineering decisions."
            />
            <div className="grid gap-4 lg:grid-cols-3">
              {caseStudies
                .filter((x) => x.slug !== cs.slug)
                .slice(0, 3)
                .map((x) => (
                  <a
                    key={x.slug}
                    href={`/projects/${x.slug}`}
                    className="rounded-3xl border border-[color:var(--color-border)] bg-white/60 p-5 shadow-[0_30px_90px_-80px_var(--shadow)] backdrop-blur hover:brightness-[1.02]"
                  >
                    <div className="text-base font-semibold text-[color:var(--color-foreground)]">
                      {x.title}
                    </div>
                    <div className="mt-2 text-sm leading-7 text-[color:var(--color-muted)]">
                      {x.summary}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {x.technologies.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-xl border border-[color:var(--color-border)] bg-white/70 px-2.5 py-1 font-mono text-[11px] text-[color:var(--color-foreground)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </a>
                ))}
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}


import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { GlassCard } from "@/components/GlassCard";
import Image from "next/image";
import { featuredProjects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering-focused case studies: conversational AI + IVR automation, financial microservices, and enterprise infrastructure migration.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-dvh">
      <Nav />
      <main>
        <section className="border-b border-[color:var(--color-border)] py-16">
          <Container>
            <div className="text-center">
              <div className="text-xs uppercase tracking-widest text-[color:var(--color-muted)]">
                Browse
              </div>
              <h1 className="mt-2 text-4xl font-semibold text-[color:var(--color-foreground)]">
                Projects
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[color:var(--color-muted)]">
                Clean case studies with the problem, main achievement, and core technologies.
              </p>
              <div className="mt-6 flex justify-center">
                <Button href="/#contact" variant="secondary">
                  Contact
                </Button>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-[color:var(--color-surface-2)] py-16">
          <Container>
            <div className="grid gap-6 lg:grid-cols-3">
              {featuredProjects.map((p, idx) => (
                <Reveal key={p.slug} delay={idx * 0.06}>
                  <GlassCard className="overflow-hidden p-0">
                    <div className="relative h-44 w-full bg-white">
                      <Image
                        src={p.image.src}
                        alt={p.image.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="text-lg font-semibold text-[color:var(--color-foreground)]">
                        {p.title}
                      </div>
                      <p className="mt-2 text-sm leading-7 text-[color:var(--color-muted)]">
                        {p.problem}
                      </p>

                      <div className="mt-4 rounded-2xl border border-[color:var(--color-border)] bg-white p-4">
                        <div className="text-xs font-semibold text-[color:var(--color-foreground)]">
                          Main achievement
                        </div>
                        <div className="mt-1 text-sm text-[color:var(--color-muted)]">
                          {p.impact[0]}
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.technologies.slice(0, 6).map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[color:var(--color-border)] bg-white px-3 py-1 text-xs text-[color:var(--color-muted)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5">
                        <Button href={`/projects/${p.slug}`} variant="primary">
                          Open case study
                        </Button>
                      </div>
                    </div>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      </main>
    </div>
  );
}


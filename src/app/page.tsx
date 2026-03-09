import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { GlassCard } from "@/components/GlassCard";
import Link from "next/link";
import Image from "next/image";
import { certifications, featuredProjects, links, person } from "@/lib/site";

export default function Home() {
  return (
    <div className="min-h-dvh">
      <main>
        {/* HERO */}
        <section className="min-h-[calc(100vh-76px)] border-b border-[color:var(--color-border)]">
          <Container className="flex min-h-[calc(100vh-76px)] items-center py-16">
            <Reveal>
              <div className="grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="flex justify-center lg:justify-start">
                  <div className="relative h-72 w-72 overflow-hidden rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)]">
                    <Image
                      src="/profile.png"
                      alt="Pranay Reddy"
                      fill
                      priority
                      sizes="(max-width: 1024px) 288px, 288px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="text-center lg:text-left">
                  <div className="text-sm text-[color:var(--color-muted)]">
                    Hello, I&apos;m
                  </div>
                  <h1 className="mt-2 text-5xl font-semibold tracking-tight text-[color:var(--color-foreground)]">
                    {person.name}
                  </h1>
                  <div className="mt-2 text-lg font-medium text-[color:var(--color-muted)]">
                    Software Engineer
                  </div>
                  <div className="mt-1 text-sm text-[color:var(--color-muted)]">
                    Backend Systems • AI Platforms • Distributed Architecture
                  </div>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-[color:var(--color-muted)] lg:max-w-2xl">
                    Backend-focused engineer building conversational AI and
                    distributed systems. I’ve delivered automation that served{" "}
                    <span className="font-semibold text-[color:var(--color-foreground)]">
                      50K+
                    </span>{" "}
                    users, improved performance by{" "}
                    <span className="font-semibold text-[color:var(--color-foreground)]">
                      ~35%
                    </span>
                    , and supported enterprise migrations across{" "}
                    <span className="font-semibold text-[color:var(--color-foreground)]">
                      100+
                    </span>{" "}
                    applications.
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                    <Button href="/#contact" variant="primary">
                      Contact Info
                    </Button>
                    <Button href="/#projects" variant="secondary">
                      View Projects
                    </Button>
                  </div>

                  <div className="mt-4 flex justify-center gap-3 lg:justify-start">
                    <Button href={links.linkedin} variant="ghost" external>
                      LinkedIn
                    </Button>
                    <Button href={links.github} variant="ghost" external>
                      GitHub
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="border-b border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] py-20"
        >
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <Reveal className="flex justify-center lg:justify-start">
                <div className="text-center lg:text-left">
                  <div className="text-xs uppercase tracking-widest text-[color:var(--color-muted)]">
                    Get To Know More
                  </div>
                  <h2 className="mt-2 text-4xl font-semibold text-[color:var(--color-foreground)]">
                    About Me
                  </h2>
                </div>
              </Reveal>

              <div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Reveal delay={0.14}>
                    <GlassCard className="p-5 text-center">
                      <div className="text-sm font-semibold text-[color:var(--color-foreground)]">
                        Experience
                      </div>
                      <div className="mt-1 text-sm text-[color:var(--color-muted)]">
                        2+ years
                      </div>
                      <div className="text-sm text-[color:var(--color-muted)]">
                        Backend & AI Systems
                      </div>
                    </GlassCard>
                  </Reveal>
                  <Reveal delay={0.18}>
                    <GlassCard className="p-5 text-center">
                      <div className="text-sm font-semibold text-[color:var(--color-foreground)]">
                        Education
                      </div>
                      <div className="mt-1 text-sm text-[color:var(--color-muted)]">
                        Master&apos;s Degree
                      </div>
                      <div className="text-sm text-[color:var(--color-muted)]">
                        Information Technology
                      </div>
                    </GlassCard>
                  </Reveal>
                </div>

                <Reveal delay={0.22}>
                  <p className="mt-6 text-sm leading-7 text-[color:var(--color-muted)]">
                    I’m a Software Engineer specializing in backend systems,
                    conversational AI platforms, and distributed architectures.
                    My work focuses on reliable integrations, measurable
                    performance, and automation that reduces operational load at
                    scale.
                  </p>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="border-b border-[color:var(--color-border)] py-20">
          <Container>
            <Reveal>
              <div className="text-center">
                <div className="text-xs uppercase tracking-widest text-[color:var(--color-muted)]">
                  Explore My
                </div>
                <h2 className="mt-2 text-4xl font-semibold text-[color:var(--color-foreground)]">
                  Experience
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <Reveal delay={0.06}>
                <GlassCard className="p-6">
                  <div className="text-xl font-semibold text-[color:var(--color-foreground)]">
                    Backend Development
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4 text-sm text-[color:var(--color-muted)]">
                    <Skill name="Java" level="Experienced" />
                    <Skill name="Spring Boot" level="Experienced" />
                    <Skill name="PostgreSQL" level="Intermediate" />
                    <Skill name="REST APIs" level="Experienced" />
                    <Skill name="Microservices" level="Experienced" />
                    <Skill name="Hibernate" level="Intermediate" />
                  </div>
                </GlassCard>
              </Reveal>

              <Reveal delay={0.10}>
                <GlassCard className="p-6">
                  <div className="text-xl font-semibold text-[color:var(--color-foreground)]">
                    AI / Distributed Systems
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4 text-sm text-[color:var(--color-muted)]">
                    <Skill name="Kafka" level="Intermediate" />
                    <Skill name="RAG" level="Intermediate" />
                    <Skill name="LLMs" level="Intermediate" />
                    <Skill name="NLP" level="Intermediate" />
                    <Skill name="Kore.ai" level="Experienced" />
                    <Skill name="IVR Automation" level="Experienced" />
                  </div>
                </GlassCard>
              </Reveal>

              <Reveal delay={0.14}>
                <GlassCard className="p-6">
                  <div className="text-xl font-semibold text-[color:var(--color-foreground)]">
                    Cloud / DevOps
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4 text-sm text-[color:var(--color-muted)]">
                    <Skill name="AWS (EC2/S3/Lambda/SQS)" level="Intermediate" />
                    <Skill name="Docker" level="Intermediate" />
                    <Skill name="CI/CD" level="Intermediate" />
                    <Skill name="Git" level="Experienced" />
                    <Skill name="Splunk" level="Intermediate" />
                    <Skill name="JUnit/Mockito" level="Intermediate" />
                  </div>
                </GlassCard>
              </Reveal>

              <Reveal delay={0.18}>
                <GlassCard className="p-6">
                  <div className="text-xl font-semibold text-[color:var(--color-foreground)]">
                    Infrastructure / Migration
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4 text-sm text-[color:var(--color-muted)]">
                    <Skill name="VMware HCX" level="Experienced" />
                    <Skill name="Zerto DR" level="Experienced" />
                    <Skill name="Data center migration" level="Experienced" />
                    <Skill name="Network validation" level="Intermediate" />
                    <Skill name="Runbooks + TMD" level="Experienced" />
                    <Skill name="Change management" level="Intermediate" />
                  </div>
                </GlassCard>
              </Reveal>

              <Reveal delay={0.22}>
                <GlassCard className="p-6">
                  <div className="text-xl font-semibold text-[color:var(--color-foreground)]">
                    Front-end Development
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-4 text-sm text-[color:var(--color-muted)]">
                    <Skill name="React" level="Experienced" />
                    <Skill name="JavaScript" level="Experienced" />
                    <Skill name="HTML / CSS" level="Experienced" />
                    <Skill name="Next.js" level="Intermediate" />
                    <Skill name="Responsive UI" level="Experienced" />
                    <Skill name="Tailwind CSS" level="Intermediate" />
                  </div>
                </GlassCard>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          className="border-b border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] py-16"
        >
          <Container>
            <Reveal>
              <div className="text-center">
                <div className="text-xs uppercase tracking-widest text-[color:var(--color-muted)]">
                  Browse My Recent
                </div>
                <h2 className="mt-2 text-4xl font-semibold text-[color:var(--color-foreground)]">
                  Projects
                </h2>
              </div>
            </Reveal>

            <div className="mt-14 flex flex-col gap-0">
              {featuredProjects.slice(0, 3).map((p, idx) => (
                <Reveal key={p.slug} delay={0.06 * idx}>
                  <article
                    className={`grid items-start gap-8 border-[color:var(--color-border)] pt-14 pb-28 first:pt-14 last:pb-0 ${
                      idx < 2 ? "border-b" : ""
                    } md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-center`}
                  >
                    <div className="relative aspect-[4/3] w-full min-h-[220px] overflow-hidden rounded-2xl border border-[color:var(--color-border)] bg-white md:min-h-0">
                      <Image
                        src={p.image.src}
                        alt={p.image.alt}
                        fill
                        className="object-cover"
                        priority={p.slug === "ai-conversational-platform"}
                        sizes="(max-width: 768px) 100vw, 45vw"
                      />
                    </div>
                    <div className="flex flex-col gap-4">
                      <h3 className="text-2xl font-semibold text-[color:var(--color-foreground)]">
                        {p.title}
                      </h3>
                      <GlassCard className="p-6">
                        <div className="flex flex-col gap-5">
                          <div>
                            <p className="text-sm font-medium text-[color:var(--color-foreground)]">
                              What it does
                            </p>
                            <p className="mt-1 text-sm leading-7 text-[color:var(--color-muted)]">
                              {p.summary}
                            </p>
                            <p className="mt-2 text-sm leading-7 text-[color:var(--color-muted)]">
                              {p.problem}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[color:var(--color-foreground)]">
                              Main achievements
                            </p>
                            <ul className="mt-2 list-inside list-disc space-y-1 text-sm leading-7 text-[color:var(--color-muted)]">
                              {p.impact.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[color:var(--color-foreground)]">
                              Major skills used
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {p.technologies.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-full border border-[color:var(--color-border)] bg-white px-3 py-1 text-xs text-[color:var(--color-muted)]"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                          {p.whoBenefited && (
                            <div>
                              <p className="text-sm font-medium text-[color:var(--color-foreground)]">
                                Who benefited
                              </p>
                              <p className="mt-1 text-sm leading-7 text-[color:var(--color-muted)]">
                                {p.whoBenefited}
                              </p>
                            </div>
                          )}
                        </div>
                      </GlassCard>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* CERTIFICATIONS */}
        <section
          id="certifications"
          className="border-b border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] py-20"
        >
          <Container>
            <Reveal>
              <div className="text-center">
                <div className="text-xs uppercase tracking-widest text-[color:var(--color-muted)]">
                  Credentials
                </div>
                <h2 className="mt-2 text-4xl font-semibold text-[color:var(--color-foreground)]">
                  Certifications
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-2 gap-6">
              {certifications.map((cert, idx) => (
                <Reveal key={cert.name} delay={0.06 * idx}>
                  <GlassCard className="p-6">
                    <div className="text-lg font-semibold text-[color:var(--color-foreground)]">
                      {cert.name}
                    </div>
                    <div className="mt-2 text-sm text-[color:var(--color-muted)]">
                      {cert.issuer}
                      {cert.date && (
                        <span className="ml-1.5">· {cert.date}</span>
                      )}
                    </div>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block text-sm font-medium text-[color:var(--color-foreground)] underline decoration-[color:var(--color-border)] underline-offset-2 hover:decoration-[color:var(--color-foreground)]"
                      >
                        View credential
                      </a>
                    )}
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-24">
          <Container>
            <Reveal>
              <div className="text-center">
                <div className="text-xs uppercase tracking-widest text-[color:var(--color-muted)]">
                  Get In Touch
                </div>
                <h2 className="mt-2 text-4xl font-semibold text-[color:var(--color-foreground)]">
                  Contact Me
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-10 flex justify-center">
                <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-[color:var(--color-border)] bg-white px-5 py-3 text-sm text-[color:var(--color-muted)]">
                  <a className="hover:text-[color:var(--color-foreground)]" href={`mailto:${person.email}`}>
                    {person.email}
                  </a>
                  <span className="text-[color:var(--color-border)]">|</span>
                  <a
                    className="hover:text-[color:var(--color-foreground)]"
                    href={links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-12 flex justify-center gap-6 text-sm text-[color:var(--color-muted)]">
                <Link className="hover:text-[color:var(--color-foreground)]" href="/#about">
                  About
                </Link>
                <Link className="hover:text-[color:var(--color-foreground)]" href="/#experience">
                  Experience
                </Link>
                <Link className="hover:text-[color:var(--color-foreground)]" href="/#projects">
                  Projects
                </Link>
                <Link className="hover:text-[color:var(--color-foreground)]" href="/#contact">
                  Contact
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-6 text-center text-xs text-[color:var(--color-muted)]">
                © {new Date().getFullYear()} {person.name}. All rights reserved.
              </div>
            </Reveal>
          </Container>
        </section>
      </main>
    </div>
  );
}

function Skill({ name, level }: { name: string; level: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-[6px] inline-block h-4 w-4 rounded-full border border-[color:var(--color-border)]" />
      <div>
        <div className="font-medium text-[color:var(--color-foreground)]">{name}</div>
        <div className="text-xs text-[color:var(--color-muted)]">{level}</div>
      </div>
    </div>
  );
}


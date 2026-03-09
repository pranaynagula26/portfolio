import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Nav } from "@/components/Nav";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { person } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Download Pranay Reddy's resume.",
};

export default function ResumePage() {
  return (
    <div className="min-h-dvh">
      <Nav />
      <main>
        <Container className="py-16">
          <SectionHeading
            eyebrow="/resume"
            title="Resume"
            description="This route is designed for a clean URL and a reliable download button on the site."
          />

          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-1)] p-6 shadow-[0_30px_90px_-70px_var(--shadow)]">
              <div className="text-sm leading-7 text-[color:var(--color-muted)]">
                <p>
                  To enable a direct PDF download, place your resume at{" "}
                  <span className="font-mono font-semibold text-[color:var(--color-foreground)]">
                    public/resume.pdf
                  </span>
                  .
                </p>
                <p className="mt-3">
                  Once it exists, the button below will download it from{" "}
                  <span className="font-mono font-semibold text-[color:var(--color-foreground)]">
                    /resume.pdf
                  </span>
                  .
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/5 bg-gradient-to-r from-[color:var(--color-accent)] via-[color:var(--color-accent-3)] to-[color:var(--color-accent-2)] px-4 py-2 text-sm font-medium text-white shadow-[0_18px_50px_-28px_var(--shadow)] transition-colors hover:brightness-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-accent-2)]/40"
                  href="/resume.pdf"
                  download
                >
                  Download PDF
                </a>
                <Button href={`mailto:${person.email}`} variant="secondary" external>
                  Email me
                </Button>
              </div>

              <div className="mt-6 rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] p-4 font-mono text-[11px] leading-5 text-[color:var(--color-muted)]">
                If you prefer hosting your resume elsewhere (Drive, Notion, S3),
                update the resume link in{" "}
                <span className="font-semibold text-[color:var(--color-foreground)]">
                  src/lib/site.ts
                </span>
                .
              </div>
            </div>

            <div className="rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface-1)] p-6 shadow-[0_30px_90px_-70px_var(--shadow)]">
              <div className="font-mono text-xs text-[color:var(--color-foreground)]">
                Recommended (public portfolio)
              </div>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-[color:var(--color-muted)]">
                <li>
                  - Keep phone number optional; use email + LinkedIn as primary
                  contact.
                </li>
                <li>
                  - Include 2–3 case studies (like the ones on{" "}
                  <span className="font-semibold text-[color:var(--color-foreground)]">
                    /projects
                  </span>{" "}
                  ) with measurable
                  impact.
                </li>
                <li>- Ensure the PDF filename is stable for recruiters.</li>
              </ul>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}


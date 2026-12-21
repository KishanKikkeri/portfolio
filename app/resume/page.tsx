import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PrintButton } from "@/components/resume/PrintButton";
import { siteMetadata } from "@/data/site";
import { EXTERNAL_LINKS } from "@/data/links";
import { isResumePdfAvailable } from "@/lib/assets";
import { education } from "@/data/education";
import { getFeaturedProjects } from "@/data/projects";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { skillCategories } from "@/data/skills";
import { EXPERIENCE_TYPE_LABELS } from "@/data/types";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Print-friendly engineering résumé overview for ${siteMetadata.name}.`,
};

export default function ResumePage() {
  const pdfAvailable = isResumePdfAvailable();
  const edu = education[0];
  const featured = getFeaturedProjects();

  return (
    <Container className="max-w-4xl py-16 print:max-w-none print:py-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-subtle pb-6 print:hidden">
        <Link
          href="/profile"
          className="text-xs uppercase tracking-widest text-muted hover:text-foreground hover:underline"
        >
          ← Back to Engineering Profile
        </Link>
        <div className="flex flex-wrap gap-3">
          {pdfAvailable ? (
            <a
              href={EXTERNAL_LINKS.resumePdfPublicPath}
              download
              className="rounded-full border border-foreground bg-foreground px-4 py-2 text-xs uppercase tracking-widest text-background hover:opacity-85"
            >
              Download PDF Résumé
            </a>
          ) : null}
          <PrintButton />
        </div>
      </div>

      {!pdfAvailable ? (
        <p className="mb-8 rounded-lg border border-subtle bg-surface px-4 py-3 text-xs text-muted print:hidden">
          An approved standalone PDF file has not yet been placed at{" "}
          <code>public/documents/kishan-resume.pdf</code>. Below is a verified,
          print-friendly HTML summary built directly from portfolio data.
        </p>
      ) : null}

      <article className="space-y-8 text-sm leading-relaxed">
        <header className="border-b border-subtle pb-5">
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {siteMetadata.name}
          </h1>
          <p className="mt-1 text-base text-muted">{siteMetadata.tagline}</p>
          <p className="mt-2 text-xs text-muted">
            <a
              href={EXTERNAL_LINKS.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {EXTERNAL_LINKS.githubProfile}
            </a>
            {EXTERNAL_LINKS.contactEmail
              ? ` · ${EXTERNAL_LINKS.contactEmail}`
              : ""}
            {EXTERNAL_LINKS.linkedinProfile
              ? ` · ${EXTERNAL_LINKS.linkedinProfile}`
              : ""}
          </p>
        </header>

        {edu ? (
          <section>
            <h2 className="border-b border-subtle pb-1 text-xs font-semibold uppercase tracking-widest text-muted">
              Education
            </h2>
            <div className="mt-3 flex flex-wrap justify-between gap-2">
              <div>
                <p className="font-semibold text-foreground">
                  {edu.degree} in {edu.discipline}
                </p>
                <p className="text-muted">{edu.institution}</p>
              </div>
              <span className="text-xs text-muted">{edu.period}</span>
            </div>
            <p className="mt-2 text-xs text-muted">
              Relevant domains: {edu.coursework.join(", ")}
            </p>
          </section>
        ) : null}

        <section>
          <h2 className="border-b border-subtle pb-1 text-xs font-semibold uppercase tracking-widest text-muted">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-4">
            {featured.map((project) => (
              <div key={project.slug}>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold text-foreground">
                    {project.name}
                    {project.fullName ? ` — ${project.fullName}` : ""}
                  </p>
                  <span className="text-xs text-muted">
                    {project.techStack.slice(0, 5).join(" · ")}
                  </span>
                </div>
                <p className="mt-1 text-muted">{project.tagline}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="border-b border-subtle pb-1 text-xs font-semibold uppercase tracking-widest text-muted">
            Experience & Leadership
          </h2>
          <div className="mt-3 space-y-3">
            {experience.map((item) => (
              <div key={item.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold text-foreground">
                    {item.role} · {item.organization}
                  </p>
                  <span className="text-xs text-muted">
                    {EXPERIENCE_TYPE_LABELS[item.type]}
                    {item.startDate ? ` · ${item.startDate}` : ""}
                  </span>
                </div>
                <p className="mt-1 text-muted">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="border-b border-subtle pb-1 text-xs font-semibold uppercase tracking-widest text-muted">
            Selected Achievements
          </h2>
          <ul className="mt-3 space-y-1.5 text-muted">
            {achievements.map((a) => (
              <li key={a.id}>
                <span className="font-medium text-foreground">{a.title}</span>
                {a.metric ? ` (${a.metric})` : ""} — {a.description}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="border-b border-subtle pb-1 text-xs font-semibold uppercase tracking-widest text-muted">
            Training & Credentials
          </h2>
          <ul className="mt-3 space-y-1 text-muted">
            {certifications.map((c) => (
              <li key={c.id}>
                <span className="font-medium text-foreground">{c.name}</span> —{" "}
                {c.issuer}
                {c.date ? ` (${c.date})` : ""}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="border-b border-subtle pb-1 text-xs font-semibold uppercase tracking-widest text-muted">
            Technical Skills
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {skillCategories.slice(0, 6).map((cat) => (
              <p key={cat.id} className="text-xs text-muted">
                <span className="font-semibold text-foreground">
                  {cat.name}:
                </span>{" "}
                {cat.skills.map((s) => s.name).join(", ")}
              </p>
            ))}
          </div>
        </section>
      </article>
    </Container>
  );
}

import { ExternalArrow } from "@/components/ui/Arrow";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { siteMetadata } from "@/data/site";
import { getFeaturedProjects, projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { skillCategories } from "@/data/skills";
import { EXTERNAL_LINKS } from "@/data/links";
import { isResumePdfAvailable } from "@/lib/assets";
import { buildProfilePageJsonLd } from "@/lib/structured-data";
import { EXPERIENCE_TYPE_LABELS } from "@/data/types";

export const metadata: Metadata = {
  title: "Engineering Profile",
  description:
    "Fast, information-dense recruiter overview of KISHAN N PRASAD — AI & Software Engineering, projects, achievements, leadership, credentials, and skills.",
};

const EVIDENCE_METRICS = [
  {
    value: "98.83 / 100",
    label: "ThoughtGraph automated evaluation",
    detail: "Google PromptWars main challenge (reported)",
  },
  {
    value: "500 / 500",
    label: "Orchestrate local deterministic eval",
    detail: "Local validation suite — not an official ranking",
  },
  {
    value: "Top Builder",
    label: "Google Cloud APAC region",
    detail: "Gen AI Academy APAC Edition (NeuroFlow AI)",
  },
  {
    value: "2× Champion",
    label: "Institute debate championships",
    detail: "Plus Best Speaker recognitions",
  },
  {
    value: "AY 2026–27",
    label: "SAC President",
    detail: "IIIT Vadodara — International Campus Diu",
  },
];

/**
 * Recruiter fast-track profile (30–90 second scan).
 * Deliberately free of Reveal/TextReveal/HeroScene/scroll choreography so
 * recruiters can scan every critical credential instantaneously.
 */
export default function ProfilePage() {
  const featuredProjects = getFeaturedProjects();
  const primaryEdu = education[0];
  const caseStudyCount = projects.filter(
    (p) => p.detailLevel === "case-study",
  ).length;

  const pdfAvailable = isResumePdfAvailable();
  const profileLd = buildProfilePageJsonLd();

  return (
    <Container className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileLd) }}
      />
      <div className="flex flex-wrap items-start justify-between gap-6 border-b border-subtle pb-10">
        <PageHeader
          eyebrow="Engineering profile"
          title={siteMetadata.name}
          description={`${siteMetadata.role} · ${siteMetadata.tagline}.`}
        />
        <div className="flex flex-wrap gap-3 text-xs uppercase tracking-widest">
          <a
            href={siteMetadata.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-foreground bg-foreground px-4 py-2 text-background hover:opacity-85"
          >
            GitHub <ExternalArrow/>
          </a>
          <Link
            href="/resume"
            className="rounded-full border border-subtle px-4 py-2 text-foreground hover:border-foreground"
          >
            Résumé
          </Link>
          {pdfAvailable ? (
            <a
              href={EXTERNAL_LINKS.resumePdfPublicPath}
              download
              className="rounded-full border border-subtle px-4 py-2 text-foreground hover:border-foreground"
            >
              PDF ↓
            </a>
          ) : null}
          <Link
            href="/contact"
            className="rounded-full border border-subtle px-4 py-2 text-foreground hover:border-foreground"
          >
            Contact
          </Link>
        </div>
      </div>

      {/* Snapshot Metrics */}
      <section aria-labelledby="metrics-heading" className="mt-10">
        <h2
          id="metrics-heading"
          className="text-xs uppercase tracking-widest text-muted"
        >
          Highlights
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {EVIDENCE_METRICS.map((m) => (
            <Card key={m.label} className="bg-surface p-4">
              <p className="font-display text-xl font-semibold text-foreground">
                {m.value}
              </p>
              <p className="mt-1 text-xs font-medium text-foreground">
                {m.label}
              </p>
              <p className="mt-1 text-[11px] text-muted">{m.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Education */}
      {primaryEdu ? (
        <section
          aria-labelledby="edu-heading"
          className="mt-12 border-t border-subtle pt-10"
        >
          <div className="flex items-center justify-between gap-4">
            <h2
              id="edu-heading"
              className="font-display text-xl font-semibold"
            >
              Education
            </h2>
            <Link
              href="/education"
              className="text-xs uppercase tracking-widest text-muted hover:text-foreground hover:underline"
            >
              Full details →
            </Link>
          </div>
          <p className="mt-3 font-medium text-foreground">
            {primaryEdu.degree} in {primaryEdu.discipline}
          </p>
          <p className="text-sm text-muted">
            {primaryEdu.institution} · {primaryEdu.period}
          </p>
        </section>
      ) : null}

      {/* Selected Projects */}
      <section
        aria-labelledby="projects-heading"
        className="mt-12 border-t border-subtle pt-10"
      >
        <div className="flex items-center justify-between gap-4">
          <h2
            id="projects-heading"
            className="font-display text-xl font-semibold"
          >
            Selected Systems ({featuredProjects.length} featured · {projects.length}{" "}
            total · {caseStudyCount} case studies)
          </h2>
          <Link
            href="/projects"
            className="text-xs uppercase tracking-widest text-muted hover:text-foreground hover:underline"
          >
            All projects →
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="block rounded-lg border border-subtle p-5 transition-colors hover:border-foreground hover:bg-surface"
            >
              <h3 className="font-display text-lg font-semibold">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{project.tagline}</p>
              <p className="mt-3 text-xs text-muted">
                {project.techStack.slice(0, 6).join(" · ")}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Experience & Leadership */}
      <section
        aria-labelledby="exp-heading"
        className="mt-12 border-t border-subtle pt-10"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="exp-heading" className="font-display text-xl font-semibold">
            Leadership, Internship & Volunteering
          </h2>
          <Link
            href="/experience"
            className="text-xs uppercase tracking-widest text-muted hover:text-foreground hover:underline"
          >
            Full timeline →
          </Link>
        </div>
        <ul className="mt-5 divide-y divide-subtle rounded-lg border border-subtle">
          {experience.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium text-foreground">{item.role}</p>
                <p className="text-xs text-muted">
                  {item.organization} · {EXPERIENCE_TYPE_LABELS[item.type]}
                </p>
              </div>
              {item.startDate ? (
                <span className="text-xs text-muted">
                  {item.current ? `${item.startDate} – Present` : item.startDate}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      {/* Technical Skills Compact */}
      <section
        aria-labelledby="skills-heading"
        className="mt-12 border-t border-subtle pt-10"
      >
        <div className="flex items-center justify-between gap-4">
          <h2
            id="skills-heading"
            className="font-display text-xl font-semibold"
          >
            Technical Skills
          </h2>
          <Link
            href="/skills"
            className="text-xs uppercase tracking-widest text-muted hover:text-foreground hover:underline"
          >
            Interactive explorer →
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {skillCategories.slice(0, 6).map((cat) => (
            <Card key={cat.id} className="p-4">
              <h3 className="text-xs font-medium uppercase tracking-widest text-muted">
                {cat.name}
              </h3>
              <p className="mt-2 text-sm text-foreground">
                {cat.skills.map((s) => s.name).join(", ")}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Credentials & Achievements Summary */}
      <section
        aria-labelledby="creds-heading"
        className="mt-12 grid grid-cols-1 gap-8 border-t border-subtle pt-10 md:grid-cols-2"
      >
        <div>
          <div className="flex items-center justify-between gap-4">
            <h2
              id="creds-heading"
              className="font-display text-xl font-semibold"
            >
              Training & Credentials
            </h2>
            <Link
              href="/certifications"
              className="text-xs uppercase tracking-widest text-muted hover:text-foreground hover:underline"
            >
              All →
            </Link>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {certifications.map((c) => (
              <li key={c.id}>
                <span className="font-medium text-foreground">{c.name}</span> —{" "}
                {c.issuer}
                {c.date ? ` (${c.date})` : ""}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-semibold">
              Achievements ({achievements.length})
            </h2>
            <Link
              href="/achievements"
              className="text-xs uppercase tracking-widest text-muted hover:text-foreground hover:underline"
            >
              All →
            </Link>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {achievements.map((a) => (
              <li key={a.id}>
                <span className="font-medium text-foreground">{a.title}</span>
                {a.metric ? ` — ${a.metric}` : ""}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section
        aria-labelledby="contact-heading"
        className="mt-12 border-t border-subtle pt-10"
      >
        <h2
          id="contact-heading"
          className="font-display text-xl font-semibold"
        >
          Links & Contact
        </h2>
        <div className="mt-4">
          <ContactDetails />
        </div>
        <p className="mt-4 text-xs text-muted">
          {pdfAvailable
            ? "Approved PDF résumé download is available above."
            : "A print-friendly HTML résumé is available at /resume. Approved PDF download unlocks once public/documents/kishan-resume.pdf is added."}
        </p>
      </section>
    </Container>
  );
}

import { ExternalArrow } from "@/components/ui/Arrow";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { ProjectListSection } from "@/components/projects/ProjectListSection";
import { ProjectStatusBadge } from "@/components/projects/ProjectStatusBadge";
import { ArchitectureDiagramView } from "@/components/projects/ArchitectureDiagramView";
import { ProjectWorld } from "@/components/3d/ProjectWorld";
import { getProjectRepoMetadata } from "@/lib/github";
import {
  buildBreadcrumbJsonLd,
  buildProjectJsonLd,
} from "@/lib/structured-data";
import {
  getProjectBySlug,
  getRelatedProjects,
  projects,
} from "@/data/projects";
import { achievements } from "@/data/achievements";
import { PROJECT_CATEGORY_LABELS } from "@/data/types";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

const COMPONENT_STATUS_LABEL = {
  implemented: "Implemented",
  "in-progress": "In Progress",
  designed: "Designed / Specified",
  deferred: "Deferred",
} as const;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasLinks = Boolean(
    project.links.github || project.links.liveDemo || project.links.other?.length,
  );
  const relatedProjects = project.relatedSlugs?.length
    ? getRelatedProjects(project.relatedSlugs)
    : [];
  const relatedAchievements = project.relatedAchievementIds?.length
    ? achievements.filter((a) => project.relatedAchievementIds?.includes(a.id))
    : [];
  const repoMeta = await getProjectRepoMetadata(project.slug);
  const projectLd = buildProjectJsonLd(project);
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.name, path: `/projects/${project.slug}` },
  ]);

  return (
    <Container className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([projectLd, breadcrumbLd]),
        }}
      />
      <Link
        href="/projects"
        className="inline-block text-xs uppercase tracking-widest text-muted underline-offset-4 hover:text-foreground hover:underline"
      >
        ← All Projects
      </Link>

      <header className="mt-8 border-b border-subtle pb-10">
        <p className="text-xs uppercase tracking-widest text-muted">
          {PROJECT_CATEGORY_LABELS[project.category]}
          {project.detailLevel === "case-study"
            ? " · Technical Case Study"
            : " · Project Summary"}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">
            {project.name}
          </h1>
          {project.status ? <ProjectStatusBadge status={project.status} /> : null}
        </div>

        {project.fullName ? (
          <p className="mt-2 text-sm text-muted">{project.fullName}</p>
        ) : null}

        <p className="mt-4 max-w-3xl text-xl text-foreground/90">
          {project.tagline}
        </p>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
          {project.summary}
        </p>

        {project.techStack.length > 0 ? (
          <ul
            aria-label="Technologies used"
            className="mt-6 flex flex-wrap gap-2 text-xs text-muted"
          >
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-subtle bg-surface px-3 py-1"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        {hasLinks ? (
          <div className="mt-7 flex flex-wrap gap-4 text-sm">
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-foreground bg-foreground px-5 py-2 text-xs uppercase tracking-widest text-background transition-opacity hover:opacity-85"
              >
                Source Code (GitHub) <ExternalArrow/>
              </a>
            ) : null}
            {project.links.liveDemo ? (
              <a
                href={project.links.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-subtle px-5 py-2 text-xs uppercase tracking-widest text-foreground transition-colors hover:border-foreground"
              >
                Live Deployment <ExternalArrow/>
              </a>
            ) : null}
            {project.links.other?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-subtle px-5 py-2 text-xs uppercase tracking-widest text-muted transition-colors hover:border-foreground hover:text-foreground"
              >
                {link.label} <ExternalArrow/>
              </a>
            ))}
          </div>
        ) : null}

        {repoMeta ? (
          <p className="mt-6 text-xs text-muted">
            Repository metadata ({repoMeta.snapshot.source === "live" ? "live GitHub API" : "verified snapshot"}, {repoMeta.verifiedDate}):{" "}
            {repoMeta.snapshot.language ? `${repoMeta.snapshot.language} · ` : ""}
            {repoMeta.snapshot.trackedFiles ? `${repoMeta.snapshot.trackedFiles} tracked files · ` : ""}
            Last updated {repoMeta.snapshot.updatedAt}
          </p>
        ) : null}
      </header>

      {project.featured && <div className="project-banner star-panel"><ProjectWorld slug={project.slug}/></div>}

      <div className="mt-12 flex flex-col gap-12">
        {project.evaluation?.length ? (
          <section aria-labelledby="evaluation-heading">
            <h2
              id="evaluation-heading"
              className="font-display text-xl font-semibold"
            >
              Evaluation & Reported Results
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {project.evaluation.map((metric) => (
                <Card key={metric.label} className="bg-surface p-4">
                  <p className="text-xs uppercase tracking-wider text-muted">
                    {metric.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-foreground">
                    {metric.score}
                  </p>
                  {metric.detail ? (
                    <p className="mt-1 text-xs text-muted">{metric.detail}</p>
                  ) : null}
                </Card>
              ))}
            </div>
            {project.evaluationNote ? (
              <p className="mt-3 max-w-3xl text-xs text-muted">
                {project.evaluationNote}
              </p>
            ) : null}
          </section>
        ) : null}

        {project.problem ? (
          <ProjectSection title="Problem" body={project.problem} />
        ) : null}
        {project.motivation ? (
          <ProjectSection title="Why It Exists" body={project.motivation} />
        ) : null}
        {project.approach ? (
          <ProjectSection title="Approach" body={project.approach} />
        ) : null}
        {project.features?.length ? (
          <ProjectListSection title="Key Capabilities" items={project.features} />
        ) : null}
        {project.architecture ? (
          <ProjectSection title="Architecture" body={project.architecture} />
        ) : null}
        {project.architectureDiagram ? (
          <ArchitectureDiagramView diagram={project.architectureDiagram} />
        ) : null}
        {project.agentArchitecture ? (
          <ProjectSection
            title="Agent Hierarchy & Orchestration"
            body={project.agentArchitecture}
          />
        ) : null}
        {project.aiFlow ? (
          <ProjectSection title="Execution & AI Flow" body={project.aiFlow} />
        ) : null}
        {project.keyDecisions?.length ? (
          <ProjectListSection
            title="Key Engineering Decisions"
            items={project.keyDecisions}
          />
        ) : null}

        {project.implementationStatus?.length ? (
          <section aria-labelledby="status-breakdown-heading">
            <h2
              id="status-breakdown-heading"
              className="font-display text-xl font-semibold"
            >
              Implementation Status Breakdown
            </h2>
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="status-breakdown-heading"
              className="mt-4 overflow-x-auto rounded-lg border border-subtle focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead className="border-b border-subtle bg-surface text-xs uppercase tracking-widest text-muted">
                  <tr>
                    <th className="px-4 py-3 font-medium">Component</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-subtle">
                  {project.implementationStatus.map((row) => (
                    <tr key={row.component}>
                      <td className="px-4 py-3 font-medium text-foreground">
                        {row.component}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex rounded-full border border-subtle px-2.5 py-0.5 text-[11px] uppercase tracking-widest text-muted">
                          {COMPONENT_STATUS_LABEL[row.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted">{row.note ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {project.challenges?.length ? (
          <ProjectListSection title="Challenges" items={project.challenges} />
        ) : null}
        {project.testing?.length ? (
          <ProjectListSection
            title="Testing & Validation"
            items={project.testing}
          />
        ) : null}
        {project.outcome ? (
          <ProjectSection title="Outcome & Current Status" body={project.outcome} />
        ) : null}
        {project.lessons?.length ? (
          <ProjectListSection title="Lessons" items={project.lessons} />
        ) : null}

        {relatedAchievements.length > 0 ? (
          <section aria-labelledby="related-achievements-heading">
            <h2
              id="related-achievements-heading"
              className="font-display text-xl font-semibold"
            >
              Associated Recognition & Results
            </h2>
            <div className="mt-4 flex flex-col gap-3">
              {relatedAchievements.map((ach) => (
                <Link
                  key={ach.id}
                  href="/achievements"
                  className="block rounded-lg border border-subtle bg-surface p-4 transition-colors hover:border-foreground"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium text-foreground">{ach.title}</p>
                    {ach.metric ? (
                      <span className="rounded-full border border-subtle bg-background px-2.5 py-0.5 text-xs text-muted">
                        {ach.metric}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-sm text-muted">{ach.description}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {relatedProjects.length > 0 ? (
        <section
          aria-labelledby="related-projects-heading"
          className="mt-16 border-t border-subtle pt-10"
        >
          <h2
            id="related-projects-heading"
            className="font-display text-lg font-semibold"
          >
            Related Systems
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/projects/${rel.slug}`}
                className="rounded-lg border border-subtle p-4 transition-colors hover:border-foreground hover:bg-surface"
              >
                <p className="text-[11px] uppercase tracking-widest text-muted">
                  {PROJECT_CATEGORY_LABELS[rel.category]}
                </p>
                <p className="mt-1 font-display text-base font-semibold">
                  {rel.name}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-muted">
                  {rel.tagline}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </Container>
  );
}

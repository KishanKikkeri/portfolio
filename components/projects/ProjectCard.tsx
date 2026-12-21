import { ProjectArtwork } from "./ProjectArtwork";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ProjectStatusBadge } from "@/components/projects/ProjectStatusBadge";
import { PROJECT_CATEGORY_LABELS, type Project } from "@/data/types";

const MAX_VISIBLE_TECH = 5;

export function ProjectCard({ project, illustrated = false }: { project: Project; illustrated?: boolean }) {
  const visibleTech = project.techStack.slice(0, MAX_VISIBLE_TECH);
  const remainingCount = project.techStack.length - visibleTech.length;

  return (
    <Card className="flex h-full flex-col transition-colors hover:border-border-strong hover:bg-surface">
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col"
      >
        {illustrated && <ProjectArtwork slug={project.slug} />}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-widest text-muted">
          <span>{PROJECT_CATEGORY_LABELS[project.category]}</span>
          {project.detailLevel === "case-study" ? (
            <span className="text-foreground">Case Study</span>
          ) : null}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <h3 className="font-display text-xl font-semibold group-hover:underline">
            {project.name}
          </h3>
          {project.status ? <ProjectStatusBadge status={project.status} /> : null}
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {project.tagline}
        </p>

        {visibleTech.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-1.5 text-xs text-muted">
            {visibleTech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-subtle bg-background px-2.5 py-0.5"
              >
                {tech}
              </li>
            ))}
            {remainingCount > 0 ? (
              <li className="rounded-full border border-subtle bg-background px-2.5 py-0.5">
                +{remainingCount}
              </li>
            ) : null}
          </ul>
        ) : null}

        <span className="mt-5 text-xs uppercase tracking-widest text-muted group-hover:text-foreground">
          {project.detailLevel === "case-study"
            ? "Read case study →"
            : "View details →"}
        </span>
      </Link>
    </Card>
  );
}

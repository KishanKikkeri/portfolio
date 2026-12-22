"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  PROJECT_CATEGORY_LABELS,
  type Project,
  type ProjectCategory,
} from "@/data/types";

interface ProjectsArchiveProps {
  projects: Project[];
}

type FilterValue = "all" | ProjectCategory;

export function ProjectsArchive({ projects }: ProjectsArchiveProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("all");
  const [caseStudiesOnly, setCaseStudiesOnly] = useState(false);

  const categories = useMemo(() => {
    const present = new Set<ProjectCategory>(projects.map((p) => p.category));
    return (Object.keys(PROJECT_CATEGORY_LABELS) as ProjectCategory[]).filter(
      (cat) => present.has(cat),
    );
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      if (selectedCategory !== "all" && project.category !== selectedCategory) {
        return false;
      }
      if (caseStudiesOnly && project.detailLevel !== "case-study") {
        return false;
      }
      return true;
    });
  }, [projects, selectedCategory, caseStudiesOnly]);

  const caseStudyCount = useMemo(
    () => projects.filter((p) => p.detailLevel === "case-study").length,
    [projects],
  );

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 border-y border-subtle py-5">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full border px-3.5 py-1.5 text-xs uppercase tracking-widest transition-colors ${
              selectedCategory === "all"
                ? "border-foreground bg-foreground text-background"
                : "border-subtle text-muted hover:border-border-strong hover:text-foreground"
            }`}
          >
            All ({projects.length})
          </button>
          {categories.map((category) => {
            const count = projects.filter((p) => p.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-3.5 py-1.5 text-xs uppercase tracking-widest transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-subtle text-muted hover:border-border-strong hover:text-foreground"
                }`}
              >
                {PROJECT_CATEGORY_LABELS[category]} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
          <p>
            Showing <span className="font-medium text-foreground">{filtered.length}</span>{" "}
            of {projects.length} projects ({caseStudyCount} detailed case studies)
          </p>
          <label className="inline-flex cursor-pointer items-center gap-2 select-none">
            <input
              type="checkbox"
              checked={caseStudiesOnly}
              onChange={(event) => setCaseStudiesOnly(event.target.checked)}
              className="h-3.5 w-3.5 accent-foreground"
            />
            <span>Detailed case studies only</span>
          </label>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} illustrated />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No projects match this filter."
          description="Select another category or show concise entries alongside case studies."
        />
      )}
    </div>
  );
}

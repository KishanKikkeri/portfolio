"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import {
  SKILL_USAGE_LABELS,
  type Project,
  type SkillCategory,
  type SkillItem,
} from "@/data/types";

interface SkillsExplorerProps {
  categories: SkillCategory[];
  projects: Project[];
}

interface SelectedSkillRef {
  categoryName: string;
  skill: SkillItem;
}

export function SkillsExplorer({ categories, projects }: SkillsExplorerProps) {
  const [selected, setSelected] = useState<SelectedSkillRef | null>(() => {
    const first = categories[0]?.skills[0];
    return first && categories[0]
      ? { categoryName: categories[0].name, skill: first }
      : null;
  });

  const projectMap = useMemo(() => {
    const map = new Map<string, Project>();
    for (const p of projects) {
      map.set(p.slug, p);
    }
    return map;
  }, [projects]);

  const linkedProjects = useMemo(() => {
    if (!selected?.skill.projectSlugs?.length) return [];
    return selected.skill.projectSlugs
      .map((slug) => projectMap.get(slug))
      .filter((p): p is Project => Boolean(p));
  }, [selected, projectMap]);

  return (
    <div className="flex flex-col gap-10">
      {selected ? (
        <Card className="bg-surface">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted">
                Selected Capability · {selected.categoryName}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold">
                {selected.skill.name}
              </h2>
            </div>
            <span className="rounded-full border border-subtle bg-background px-3 py-1 text-xs uppercase tracking-widest text-muted">
              {SKILL_USAGE_LABELS[selected.skill.usage]}
            </span>
          </div>

          {selected.skill.note ? (
            <p className="mt-3 max-w-2xl text-sm text-muted">
              {selected.skill.note}
            </p>
          ) : null}

          <div className="mt-5">
            {linkedProjects.length > 0 ? (
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Evidence in Portfolio Projects ({linkedProjects.length})
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {linkedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-background px-3.5 py-1.5 text-sm transition-colors hover:border-foreground"
                    >
                      <span>{project.name}</span>
                      <span aria-hidden="true" className="text-muted">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted">
                {selected.skill.usage === "academic"
                  ? "Grounded in undergraduate Computer Science & Engineering coursework rather than a single standalone repository."
                  : "Documented as ongoing learning or exploratory exposure — not claimed as production expertise."}
              </p>
            )}
          </div>
        </Card>
      ) : null}

      <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
        <span className="uppercase tracking-widest">Legend:</span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-foreground"
          />
          Project Usage
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full border border-foreground"
          />
          Academic Foundation
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full border border-dashed border-muted"
          />
          Ongoing Learning
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {categories.map((category) => (
          <Card key={category.id} className="flex flex-col">
            <h3 className="font-display text-lg font-semibold">
              {category.name}
            </h3>
            <p className="mt-1.5 text-sm text-muted">{category.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {category.skills.map((skill) => {
                const isSelected =
                  selected?.skill.name === skill.name &&
                  selected?.categoryName === category.name;
                return (
                  <li key={skill.name}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        setSelected({ categoryName: category.name, skill })
                      }
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                        isSelected
                          ? "border-foreground bg-foreground text-background"
                          : "border-subtle text-foreground hover:border-border-strong hover:bg-surface"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected
                            ? "bg-background"
                            : skill.usage === "project"
                              ? "bg-foreground"
                              : skill.usage === "academic"
                                ? "border border-foreground"
                                : "border border-dashed border-muted"
                        }`}
                      />
                      <span>{skill.name}</span>
                      {skill.projectSlugs?.length ? (
                        <span
                          className={
                            isSelected ? "opacity-75" : "text-muted"
                          }
                        >
                          {skill.projectSlugs.length}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

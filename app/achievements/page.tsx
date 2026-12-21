import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { achievements } from "@/data/achievements";
import { projects } from "@/data/projects";
import { ACHIEVEMENT_CATEGORY_LABELS } from "@/data/types";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Recognitions, competitions, debate championships, academic milestones, technical validations, and sports leadership.",
};

export default function AchievementsPage() {
  return (
    <Container className="py-16">
      <PageHeader
        eyebrow="Evidence"
        title="Achievements & Recognition"
        description="Highlights across cloud builder recognition, AI competitions, debate championships, local engineering validations, academics, and campus sports leadership."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {achievements.map((item) => {
          const linkedProjects = item.relatedProjectSlugs?.length
            ? projects.filter((p) => item.relatedProjectSlugs?.includes(p.slug))
            : [];

          return (
            <Card key={item.id} className="flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-subtle bg-surface px-2.5 py-0.5 text-[11px] uppercase tracking-widest text-muted">
                  {ACHIEVEMENT_CATEGORY_LABELS[item.category]}
                </span>
                {item.metric ? (
                  <span className="font-display text-sm font-semibold text-foreground">
                    {item.metric}
                  </span>
                ) : null}
              </div>

              <h2 className="mt-3 font-display text-xl font-semibold">
                {item.title}
              </h2>

              {item.organization || item.date ? (
                <p className="mt-1 text-sm text-muted">
                  {[item.organization, item.date].filter(Boolean).join(" · ")}
                </p>
              ) : null}

              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                {item.description}
              </p>

              {item.note ? (
                <p className="mt-3 rounded border border-subtle bg-surface px-3 py-2 text-xs text-muted">
                  {item.note}
                </p>
              ) : null}

              {linkedProjects.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-subtle pt-4">
                  {linkedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="text-xs uppercase tracking-widest text-foreground underline-offset-4 hover:underline"
                    >
                      Project: {project.name} →
                    </Link>
                  ))}
                </div>
              ) : null}
            </Card>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap gap-6 border-t border-subtle pt-8 text-sm">
        <Link href="/projects" className="underline-offset-4 hover:underline">
          Explore all Projects →
        </Link>
        <Link
          href="/certifications"
          className="underline-offset-4 hover:underline"
        >
          View Certifications & Training →
        </Link>
      </div>
    </Container>
  );
}

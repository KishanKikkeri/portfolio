import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { certifications } from "@/data/certifications";
import { projects } from "@/data/projects";
import {
  CERTIFICATION_CATEGORY_LABELS,
  type CertificationCategory,
} from "@/data/types";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Cloud training completions, internship credentials, and volunteering credentials.",
};

const ORDER: CertificationCategory[] = [
  "training",
  "internship",
  "volunteering",
  "certification",
];

export default function CertificationsPage() {
  const grouped = ORDER.map((category) => ({
    category,
    items: certifications.filter((c) => c.category === category),
  })).filter((g) => g.items.length > 0);

  return (
    <Container className="py-16">
      <PageHeader
        eyebrow="Credentials"
        title="Certifications & Training"
        description="Structured learning completions, internship credentials, and volunteering recognition — accurately categorized separately from professional licensing."
      />

      <div className="flex flex-col gap-12">
        {grouped.map(({ category, items }) => (
          <section key={category}>
            <h2 className="mb-5 font-display text-lg font-semibold">
              {CERTIFICATION_CATEGORY_LABELS[category]}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {items.map((cert) => {
                const linkedProjects = cert.relatedProjectSlugs?.length
                  ? projects.filter((p) =>
                      cert.relatedProjectSlugs?.includes(p.slug),
                    )
                  : [];

                return (
                  <Card key={cert.id} className="flex flex-col">
                    <p className="text-[11px] uppercase tracking-widest text-muted">
                      {cert.domain}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold">
                      {cert.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {[cert.issuer, cert.cohort, cert.date]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>

                    {cert.description ? (
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                        {cert.description}
                      </p>
                    ) : null}

                    {cert.competencies?.length ? (
                      <ul className="mt-4 flex flex-wrap gap-1.5 text-xs text-muted">
                        {cert.competencies.map((comp) => (
                          <li
                            key={comp}
                            className="rounded-full border border-subtle bg-surface px-2.5 py-0.5"
                          >
                            {comp}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {linkedProjects.length > 0 ||
                    cert.relatedAchievementIds?.length ? (
                      <div className="mt-5 flex flex-wrap gap-4 border-t border-subtle pt-4 text-xs uppercase tracking-widest">
                        {linkedProjects.map((project) => (
                          <Link
                            key={project.slug}
                            href={`/projects/${project.slug}`}
                            className="underline-offset-4 hover:underline"
                          >
                            {project.name} →
                          </Link>
                        ))}
                        {cert.relatedAchievementIds?.length ? (
                          <Link
                            href="/achievements"
                            className="text-muted underline-offset-4 hover:text-foreground hover:underline"
                          >
                            Associated Recognition →
                          </Link>
                        ) : null}
                      </div>
                    ) : null}
                  </Card>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { education } from "@/data/education";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic background in Computer Science and Engineering at IIIT Vadodara — International Campus Diu.",
};

export default function EducationPage() {
  return (
    <Container className="py-16">
      <PageHeader
        eyebrow="Academic Foundation"
        title="Education"
        description="Undergraduate Computer Science and Engineering foundation supporting work in intelligent systems, databases, backend architecture, and software engineering."
      />

      <div className="flex flex-col gap-8">
        {education.map((item) => {
          const linkedCategories = item.relatedSkillCategoryIds?.length
            ? skillCategories.filter((c) =>
                item.relatedSkillCategoryIds?.includes(c.id),
              )
            : [];

          return (
            <Card key={item.id} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-subtle bg-surface px-3 py-1 text-[11px] uppercase tracking-widest text-muted">
                  {item.status}
                </span>
                <span className="text-sm text-muted">{item.period}</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
                {item.degree} in {item.discipline}
              </h2>
              <p className="mt-2 text-base text-muted">
                {item.institution}
                {item.location ? ` · ${item.location}` : ""}
              </p>

              {item.description ? (
                <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted">
                  {item.description}
                </p>
              ) : null}

              <div className="mt-8">
                <h3 className="text-xs uppercase tracking-widest text-muted">
                  Relevant Academic Domains
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.coursework.map((course) => (
                    <li
                      key={course}
                      className="rounded-full border border-subtle bg-surface px-3.5 py-1.5 text-xs text-foreground"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>

              {item.highlights?.length ? (
                <div className="mt-8">
                  <h3 className="text-xs uppercase tracking-widest text-muted">
                    Campus Involvement & Highlights
                  </h3>
                  <ul className="mt-3 flex flex-col gap-2 text-sm text-muted">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="pl-4 -indent-4">
                        <span aria-hidden="true">– </span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {linkedCategories.length > 0 ? (
                <div className="mt-8 border-t border-subtle pt-5">
                  <p className="text-xs uppercase tracking-widest text-muted">
                    Connected Technical Domains
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3 text-sm">
                    {linkedCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        href="/skills"
                        className="underline-offset-4 hover:underline"
                      >
                        {cat.name} →
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </Card>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap gap-6 border-t border-subtle pt-8 text-sm">
        <Link href="/experience" className="underline-offset-4 hover:underline">
          Campus Leadership & Experience →
        </Link>
        <Link
          href="/certifications"
          className="underline-offset-4 hover:underline"
        >
          Cloud Training & Credentials →
        </Link>
      </div>
    </Container>
  );
}

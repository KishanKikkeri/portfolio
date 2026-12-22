import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { experience } from "@/data/experience";
import { EXPERIENCE_TYPE_LABELS } from "@/data/types";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Institutional leadership, research internship, committee membership, and volunteering experience of KISHAN N PRASAD.",
};

export default function ExperiencePage() {
  return (
    <Container className="py-16">
      <PageHeader
        eyebrow="Experience"
        title="Leadership, Research & Service"
        description="Structured archive clearly distinguishing institutional leadership, committee participation, research internship exposure, and volunteering."
      />

      <div className="relative flex flex-col gap-6 border-l border-subtle pl-6 sm:pl-8">
        {experience.map((item) => {
          const dateRange = item.startDate
            ? item.current
              ? `${item.startDate} – Present`
              : item.endDate && item.endDate !== item.startDate
                ? `${item.startDate} – ${item.endDate}`
                : item.startDate
            : null;

          return (
            <div key={item.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border border-foreground bg-background sm:-left-[39px]"
              />
              <Card>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-subtle bg-surface px-2.5 py-0.5 text-[11px] uppercase tracking-widest text-muted">
                    {EXPERIENCE_TYPE_LABELS[item.type]}
                  </span>
                  {dateRange ? (
                    <span className="text-xs text-muted">{dateRange}</span>
                  ) : null}
                </div>

                <h2 className="mt-3 font-display text-xl font-semibold">
                  {item.role}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {item.organization}
                  {item.location ? ` · ${item.location}` : ""}
                </p>

                <p className="mt-4 max-w-3xl text-base leading-relaxed">
                  {item.summary}
                </p>

                {item.responsibilities?.length ? (
                  <ul className="mt-4 flex flex-col gap-2 text-sm text-muted">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="pl-4 -indent-4">
                        <span aria-hidden="true">– </span>
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.relatedCertificationIds?.length ? (
                  <div className="mt-5 border-t border-subtle pt-4">
                    <Link
                      href="/certifications"
                      className="text-xs uppercase tracking-widest text-muted underline-offset-4 hover:text-foreground hover:underline"
                    >
                      View associated credential →
                    </Link>
                  </div>
                ) : null}
              </Card>
            </div>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap gap-6 border-t border-subtle pt-8 text-sm">
        <Link href="/about" className="underline-offset-4 hover:underline">
          Read full background (About) →
        </Link>
        <Link
          href="/achievements"
          className="underline-offset-4 hover:underline"
        >
          View Achievements →
        </Link>
      </div>
    </Container>
  );
}

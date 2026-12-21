import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animation/Reveal";
import { TextReveal } from "@/components/animation/TextReveal";
import { Card } from "@/components/ui/Card";
import { getFeaturedAchievements } from "@/data/achievements";
import { ACHIEVEMENT_CATEGORY_LABELS } from "@/data/types";

export function Impact() {
  const highlights = getFeaturedAchievements();

  return (
    <section className="border-t border-subtle py-14 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-widest text-muted">
                Evidence
              </p>
            </Reveal>
            <TextReveal
              as="h2"
              delay={0.1}
              text="Impact & Recognition"
              className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
          </div>
          <Reveal delay={0.15}>
            <div className="flex flex-wrap gap-5 text-sm">
              <Link
                href="/achievements"
                className="underline-offset-4 hover:underline"
              >
                All achievements →
              </Link>
              <Link
                href="/experience"
                className="text-muted underline-offset-4 hover:text-foreground hover:underline"
              >
                Experience →
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {highlights.map((item, idx) => (
            <Reveal key={item.id} delay={0.07 * idx}>
              <Card className="flex h-full flex-col">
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
                <h3 className="mt-3 font-display text-xl font-semibold">
                  {item.title}
                </h3>
                {item.organization ? (
                  <p className="mt-1 text-xs text-muted">{item.organization}</p>
                ) : null}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-8">
          <div className="rounded-lg border border-subtle bg-surface px-5 py-4 text-sm text-muted">
            Also serving as{" "}
            <span className="font-medium text-foreground">
              President — Student Activity Centre (AY 2026–27)
            </span>{" "}
            at IIIT Vadodara — International Campus Diu.{" "}
            <Link
              href="/experience"
              className="text-foreground underline-offset-4 hover:underline"
            >
              View leadership timeline →
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

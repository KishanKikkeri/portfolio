import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animation/Reveal";
import { TextReveal } from "@/components/animation/TextReveal";
import { Card } from "@/components/ui/Card";

const PILLARS = [
  {
    label: "Leadership",
    detail:
      "President of the Student Activity Centre (AY 2026–27), coordinating Technical, Sports, Cultural, Academic, and Student Welfare verticals.",
  },
  {
    label: "Communication",
    detail:
      "Two-time institute debate champion, Best Speaker recognitions, and Model United Nations delegate representing Russia.",
  },
  {
    label: "Mentorship & Sports",
    detail:
      "Avanti Fellows volunteer admission mentor, campus team captaincy, cricket bowling, and basketball point guard.",
  },
];

export function HumanSide() {
  return (
    <section className="border-t border-subtle py-14 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-widest text-muted">
                Human Side
              </p>
            </Reveal>
            <TextReveal
              as="h2"
              delay={0.1}
              text="Leadership, Communication & Curiosity"
              className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
          </div>
          <Reveal delay={0.15}>
            <Link
              href="/about"
              className="text-sm underline-offset-4 hover:underline"
            >
              Read full About page →
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            Alongside AI and software engineering, Kishan takes on institutional
            leadership, competitive public speaking, student mentorship, and
            aerospace research exposure — building teams and clear arguments
            with the same care applied to system architecture.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.label} delay={0.08 * idx}>
              <Card className="h-full bg-surface">
                <p className="text-xs uppercase tracking-widest text-muted">
                  {pillar.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                  {pillar.detail}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

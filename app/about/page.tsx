import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { siteMetadata } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteMetadata.name} — engineering work, research exposure, leadership, public speaking, mentorship, and sports.`,
};

const FOCUS_AREAS = [
  {
    title: "Intelligent Systems & Multi-Agent Architecture",
    body: "Exploring how specialized AI agents, LangGraph workflows, Google ADK coordinators, Model Context Protocol (MCP) tools, and explicit approval gates combine to solve multi-step engineering problems reliably.",
  },
  {
    title: "Backend, Data & Cloud Foundations",
    body: "Building structured APIs, relational data models, graph analytics layers, real-time WebSocket streams, and containerized services with Python, FastAPI, PostgreSQL, SQLite, TypeScript, Next.js, Docker, and Google Cloud.",
  },
  {
    title: "Evaluation & Trade-Off Discipline",
    body: "Prioritizing measurable verification — deterministic test suites, temporal leakage checks, honest status reporting, and pragmatic architecture choices like keeping PostgreSQL recursive CTEs before introducing unnecessary distributed complexity.",
  },
];

export default function AboutPage() {
  return (
    <Container className="py-16">
      <PageHeader
        eyebrow="About"
        title={siteMetadata.name}
        description={`${siteMetadata.degree} · ${siteMetadata.institution} (${siteMetadata.graduationPeriod}).`}
      />

      <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/90">
        <p>
          Kishan is a Computer Science and Engineering undergraduate whose work
          spans artificial intelligence, software engineering, and intelligent
          systems. His projects explore how AI agents, software architecture,
          data integrity, and cloud infrastructure can be combined to tackle
          complex engineering problems.
        </p>
        <p className="text-base text-muted">
          Across repositories like VISION, SHERLOCK, NeuroFlow AI, Athena,
          ThoughtGraph, UHOS, and Orchestrate, the recurring emphasis is systems
          thinking: clear boundaries between orchestration and domain logic,
          grounded retrieval rather than unsupported generation, explicit trade-offs,
          and automated validation wherever correctness matters.
        </p>
      </div>

      <section aria-labelledby="engineering-focus-heading" className="mt-14">
        <h2
          id="engineering-focus-heading"
          className="font-display text-2xl font-semibold"
        >
          Engineering Focus
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FOCUS_AREAS.map((area) => (
            <Card key={area.title}>
              <h3 className="font-display text-lg font-semibold">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {area.body}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="beyond-code-heading"
        className="mt-14 grid grid-cols-1 gap-6 border-t border-subtle pt-12 md:grid-cols-2"
      >
        <Card>
          <p className="text-xs uppercase tracking-widest text-muted">
            Research Exposure
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold">
            Aerospace Research — OrbitX India Aerospace
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Completed a research internship associated with Project Atal Yaan in
            Jaipur (October 2022), gaining early engineering exposure to reusable
            launch vehicle concepts, propulsion fundamentals, and launch
            mechanisms.
          </p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-widest text-muted">
            Institutional Leadership
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold">
            Student Activity Centre & Campus Life
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Serves as President of the Student Activity Centre (AY 2026–27) at
            IIIT Vadodara — International Campus Diu, coordinating across
            Technical, Sports, Cultural, Academic, and Student Welfare verticals,
            alongside earlier participation on the Sports Committee (AY 2025–26).
          </p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-widest text-muted">
            Communication & Public Speaking
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold">
            Debate, MUN & Mentorship
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Two-time institute debate champion with Best Speaker recognitions,
            Model United Nations participant representing Russia, and volunteer
            admission mentor with Avanti Fellows supporting Jawahar Navodaya
            Vidyalaya students.
          </p>
        </Card>

        <Card>
          <p className="text-xs uppercase tracking-widest text-muted">
            Athletics & Team Leadership
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold">
            Sports & Teamwork
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Active in campus sports with team captaincy experience, playing as a
            cricket bowler and basketball point guard — roles emphasizing tactical
            awareness, composure, and team coordination.
          </p>
        </Card>
      </section>

      <div className="mt-14 flex flex-wrap gap-6 border-t border-subtle pt-8 text-sm">
        <Link href="/projects" className="underline-offset-4 hover:underline">
          Explore Projects →
        </Link>
        <Link href="/experience" className="underline-offset-4 hover:underline">
          Experience & Leadership →
        </Link>
        <Link href="/skills" className="underline-offset-4 hover:underline">
          Technical Skills →
        </Link>
        <Link href="/profile" className="underline-offset-4 hover:underline">
          Recruiter Fast-Track Profile →
        </Link>
      </div>
    </Container>
  );
}

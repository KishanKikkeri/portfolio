import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animation/Reveal";
import { TextReveal } from "@/components/animation/TextReveal";
import { Card } from "@/components/ui/Card";

const CAPABILITIES = [
  {
    title: "Multi-Agent Orchestration",
    detail: "Hierarchical LangGraph workflows, Google ADK coordinators, MCP tool integration, and human approval gates.",
    example: "VISION · SHERLOCK · NeuroFlow AI",
  },
  {
    title: "Document Intelligence & RAG",
    detail: "Ingestion pipelines, retrieval-grounded question answering, structured outputs, and active-recall generation.",
    example: "Athena · Telegram Summarizer",
  },
  {
    title: "Backend & Data Engineering",
    detail: "Async FastAPI services, PostgreSQL & SQLite modeling, temporal leakage prevention, and deterministic validation.",
    example: "Orchestrate · UHOS · BidSnap",
  },
  {
    title: "Cloud-Native & Applied AI",
    detail: "Containerized Cloud Run services, real-time WebSocket interfaces, Next.js dashboards, and automated testing.",
    example: "ThoughtGraph · Weather MCP · Zoo Guide",
  },
];

export function EngineeringNarrative() {
  return (
    <section className="border-t border-subtle py-14 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-widest text-muted">
                Engineering
              </p>
            </Reveal>
            <TextReveal
              as="h2"
              delay={0.1}
              text="Building intelligent systems across AI, data and software architecture."
              className="mt-2 max-w-3xl font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
          </div>
          <Reveal delay={0.15}>
            <Link
              href="/skills"
              className="text-sm underline-offset-4 hover:underline"
            >
              Explore technical skills →
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.title} delay={0.08 * idx}>
              <Card className="flex h-full flex-col bg-surface">
                <h3 className="font-display text-base font-semibold">
                  {cap.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                  {cap.detail}
                </p>
                <p className="mt-4 border-t border-subtle pt-3 text-[11px] uppercase tracking-widest text-muted">
                  {cap.example}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

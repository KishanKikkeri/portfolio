import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animation/Reveal";
import { TextReveal } from "@/components/animation/TextReveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getFeaturedProjects, projects } from "@/data/projects";

export function SelectedSystems() {
  const featured = getFeaturedProjects();

  return (
    <section className="border-t border-subtle py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-widest text-muted">
                Selected Systems
              </p>
            </Reveal>
            <TextReveal
              as="h2"
              delay={0.1}
              text="Featured Case Studies"
              className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <Reveal delay={0.15}>
              <p className="mt-3 max-w-2xl text-sm text-muted">
                Four flagship systems selected for architectural depth, verifiable
                implementation evidence, and distinctiveness across {projects.length}{" "}
                portfolio entries.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Link
              href="/projects"
              className="text-sm underline-offset-4 hover:underline"
            >
              View all {projects.length} projects →
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((project, idx) => (
            <Reveal key={project.slug} delay={0.07 * idx}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

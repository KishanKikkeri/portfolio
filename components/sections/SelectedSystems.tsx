import Link from "next/link";
import { TextReveal } from "@/components/animation/TextReveal";
import { getFeaturedProjects, projects } from "@/data/projects";
import { ProjectStage } from "./ProjectStage";

export function SelectedSystems() {
  const entries = getFeaturedProjects().map(
    ({ slug, name, techStack, tagline }) => ({
      slug,
      name,
      techStack,
      tagline,
    }),
  );
  return (
    <section id="work" className="chapter">
      <div className="chapter-head">
        <div>
          <p className="micro">02 / Projects</p>
          <TextReveal as="h2" text="Selected systems" className="headline" />
        </div>
        <Link href="/projects">All {projects.length} projects →</Link>
      </div>
      <ProjectStage entries={entries} />
      <noscript>
        {entries.map((p) => (
          <Link
            className="block py-3"
            key={p.slug}
            href={"/projects/" + p.slug}
          >
            {p.name} →
          </Link>
        ))}
      </noscript>
    </section>
  );
}

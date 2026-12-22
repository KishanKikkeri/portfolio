import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsArchive } from "@/components/projects/ProjectsArchive";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI, multi-agent, full-stack, data engineering, cloud, and scientific computing systems built by KISHAN N PRASAD.",
};

export default function ProjectsPage() {
  return (
    <Container className="py-16">
      <PageHeader
        eyebrow="Selected Systems & Archive"
        title="Projects"
        description="Browse the systems I’ve built, from AI agents and retrieval pipelines to healthcare software and simulation tools."
      />
      <ProjectsArchive projects={projects} />
    </Container>
  );
}

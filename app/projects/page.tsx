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
        description="Deep technical case studies and concise project records across multi-agent orchestration, applied AI, data engineering, cloud infrastructure, and computer science fundamentals."
      />
      <ProjectsArchive projects={projects} />
    </Container>
  );
}

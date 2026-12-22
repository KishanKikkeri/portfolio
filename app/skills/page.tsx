import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SkillsExplorer } from "@/components/skills/SkillsExplorer";
import { skillCategories } from "@/data/skills";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Evidence-oriented technical skills inventory connected directly to portfolio projects and computer science coursework.",
};

export default function SkillsPage() {
  return (
    <Container className="py-16">
      <PageHeader
        eyebrow="Capabilities"
        title="Technical Skills"
        description="Choose a skill to see where I’ve used it. Select a project in the map to explore the implementation."
      />
      <SkillsExplorer categories={skillCategories} projects={projects} />

      <div className="mt-12 flex flex-wrap gap-6 border-t border-subtle pt-8 text-sm">
        <Link href="/education" className="underline-offset-4 hover:underline">
          Academic Background (Education) →
        </Link>
        <Link href="/projects" className="underline-offset-4 hover:underline">
          Browse All Projects →
        </Link>
      </div>
    </Container>
  );
}

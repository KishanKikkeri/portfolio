import Link from "next/link";
import { TextReveal } from "@/components/animation/TextReveal";
import { Reveal } from "@/components/animation/Reveal";
import { HeroScene } from "@/components/3d/HeroScene";

export function EngineeringNarrative() {
  return (
    <section id="engineering" className="chapter engineering">
      <div aria-hidden="true" className="knot">
        <HeroScene className="h-full w-full" />
      </div>
      <div>
        <p className="micro">01 / Engineering</p>
        <TextReveal
          as="h2"
          className="headline"
          text="How do agents work together?"
        />
        <Reveal>
          <p className="deck">
            In VISION, a manager coordinates specialist agents across the
            software lifecycle. In NeuroFlow, a coordinator routes everyday
            tasks to scheduling and note-taking tools.
          </p>
          <p className="deck">
            Both projects ask the same questions. Who owns each decision? What
            happens when a step fails? Where should a person review the result?
          </p>
          <Link href="/skills" className="pill">
            Explore my skills <span>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

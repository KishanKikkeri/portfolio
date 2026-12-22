import Link from "next/link";
import { TextReveal } from "@/components/animation/TextReveal";
import { Reveal } from "@/components/animation/Reveal";

export function HumanSide() {
  return (
    <section className="chapter human star-panel">
      <div>
        <p className="micro">04 / Beyond engineering</p>
        <TextReveal
          as="h2"
          text="From the debate floor to the student council."
          className="headline"
        />
      </div>
      <Reveal>
        <p className="deck">
          I study computer science at IIIT Vadodara’s International Campus Diu.
          As President of the Student Activity Centre, I work with five
          committees to plan events, coordinate budgets and represent students.
        </p>
        <p className="deck">
          I’ve also represented Russia at Model United Nations, mentored
          students through Avanti Fellows and explored reusable launch vehicles
          at OrbitX India Aerospace.
        </p>
        <div className="actions">
          <Link className="pill" href="/about">
            About me →
          </Link>
          <Link href="/experience">Experience →</Link>
        </div>
      </Reveal>
    </section>
  );
}

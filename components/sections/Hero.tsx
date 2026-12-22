import { OrbitalHero } from "@/components/3d/OrbitalHero";
import { MagneticLink } from "@/components/animation/MagneticLink";
import { Sound } from "./Sound";
import { siteMetadata } from "@/data/site";

export function Hero() {
  return (
    <section className="arrival" aria-label="Introduction">
      <div className="identity">
        <p className="micro role">
          <i /> AI &amp; Software Engineer
        </p>
        <h1 aria-label={siteMetadata.name}>
          <span>KISHAN</span> <span>N PRASAD</span>
        </h1>
        <p className="deck">
          I build multi-agent AI systems and the backend infrastructure that
          keeps them running.
        </p>
        <div className="actions">
          <MagneticLink className="pill primary" href="#work">
            Explore work <span>↓</span>
          </MagneticLink>
          <MagneticLink className="pill" href="/profile">
            Recruiter profile <span>→</span>
          </MagneticLink>
        </div>
      </div>
      <OrbitalHero />
      <div className="flightbar micro">
        <a href="#engineering">
          <b />
          Scroll to explore
        </a>
        <Sound />
      </div>
    </section>
  );
}

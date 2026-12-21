import { HeroScene } from "@/components/3d/HeroScene";
import { Reveal } from "@/components/animation/Reveal";
import { TextReveal } from "@/components/animation/TextReveal";
import { MagneticLink } from "@/components/animation/MagneticLink";
import { siteMetadata } from "@/data/site";

export function Hero() {
  return (
    <section className="mx-auto grid min-h-[88svh] max-w-6xl content-center items-center gap-6 px-5 py-10 sm:px-6 md:grid-cols-2 md:gap-0 lg:px-8">
      <div>
        <Reveal trigger="mount">
          <p className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted">
            <span aria-hidden="true" className="h-px w-8 bg-foreground" />
            {siteMetadata.role}
          </p>
        </Reveal>
        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.08}
          text={siteMetadata.name}
          className="mt-5 font-display text-[clamp(2.6rem,14vw,5rem)] leading-[0.96] font-semibold tracking-[-0.065em] md:text-[clamp(4rem,8.5vw,6.8rem)]"
          wordClassName="md:block!"
        />
        <Reveal trigger="mount" delay={0.2}>
          <p className="mt-6 max-w-md text-lg leading-snug text-foreground sm:text-xl">
            I build AI agents and the backend systems that connect them to tools, data and people.
          </p>
          <p className="mt-4 text-sm text-muted">
            B.Tech CSE · IIIT Vadodara, Diu · <span className="whitespace-nowrap">{siteMetadata.graduationPeriod}</span>
          </p>
        </Reveal>
        <Reveal trigger="mount" delay={0.32}>
          <div className="mt-8 flex flex-wrap items-center gap-2 sm:gap-6">
            <MagneticLink href="/projects" className="rounded-full bg-foreground px-4 sm:px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85">
              View projects →
            </MagneticLink>
            <MagneticLink href="/profile" className="py-3 text-sm font-medium underline-offset-4 hover:underline">
              Recruiter profile →
            </MagneticLink>
          </div>
        </Reveal>
      </div>
      <div aria-hidden="true" className="pointer-events-none mx-auto aspect-square w-full max-w-[min(80vw,36svh)] md:max-w-none">
        <HeroScene className="h-full w-full" />
      </div>
    </section>
  );
}

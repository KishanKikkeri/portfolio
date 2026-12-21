import { HeroScene } from "@/components/3d/HeroScene";
import { Reveal } from "@/components/animation/Reveal";
import { TextReveal } from "@/components/animation/TextReveal";
import { MagneticLink } from "@/components/animation/MagneticLink";
import { siteMetadata } from "@/data/site";

/**
 * Hero section — ARRIVAL & IDENTITY stages of the homepage narrative.
 * Uses trigger="mount" so above-the-fold identity is immediately ready.
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <HeroScene className="h-full w-full" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal trigger="mount">
          <p className="text-xs uppercase tracking-[0.25em] text-muted sm:text-sm">
            {siteMetadata.role} · {siteMetadata.graduationPeriod}
          </p>
        </Reveal>

        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.08}
          text={siteMetadata.name}
          className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-7xl"
        />

        <TextReveal
          as="p"
          trigger="mount"
          delay={0.22}
          text={siteMetadata.tagline}
          className="mt-5 max-w-2xl text-lg text-muted sm:text-xl"
        />

        <Reveal trigger="mount" delay={0.35}>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            B.Tech Computer Science and Engineering undergraduate at{" "}
            {siteMetadata.institution}, building multi-agent architectures,
            data-intensive backends, and verifiable AI workflows.
          </p>
        </Reveal>

        <Reveal trigger="mount" delay={0.48}>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticLink
              href="/projects"
              className="inline-block w-fit rounded-full border border-foreground bg-foreground px-7 py-3.5 text-xs uppercase tracking-widest text-background transition-opacity hover:opacity-85"
            >
              View Selected Systems
            </MagneticLink>
            <MagneticLink
              href="/profile"
              className="inline-block w-fit rounded-full border border-subtle bg-background/80 px-7 py-3.5 text-xs uppercase tracking-widest text-foreground transition-colors hover:border-foreground"
            >
              Recruiter Profile →
            </MagneticLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

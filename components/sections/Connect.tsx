import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animation/Reveal";
import { TextReveal } from "@/components/animation/TextReveal";
import { ContactDetails } from "@/components/sections/ContactDetails";

export function Connect() {
  return (
    <section className="border-t border-subtle py-14 sm:py-24">
      <Container className="max-w-2xl text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-widest text-muted">
            Connect
          </p>
        </Reveal>
        <TextReveal
          as="h2"
          delay={0.1}
          text="Explore the Work or Get in Touch"
          className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
        />
        <Reveal delay={0.15}>
          <p className="mt-4 text-sm text-muted">
            Browse public repositories on GitHub or jump straight to the
            recruiter fast-track overview.
          </p>
        </Reveal>
        <Reveal delay={0.22} className="mt-8 flex justify-center">
          <ContactDetails />
        </Reveal>
        <Reveal delay={0.3} className="mt-6">
          <Link
            href="/profile"
            className="text-xs uppercase tracking-widest text-muted underline-offset-4 hover:text-foreground hover:underline"
          >
            Short on time? Open Engineering Profile →
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

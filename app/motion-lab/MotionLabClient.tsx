"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animation/Reveal";
import { TextReveal } from "@/components/animation/TextReveal";
import { MagneticButton } from "@/components/animation/MagneticButton";
import { SectionTransition } from "@/components/animation/SectionTransition";
import { useExperience, type ExperiencePhase } from "@/lib/experience-state";

const DEMO_PHASES: ExperiencePhase[] = ["home", "menu", "transition"];

/**
 * Internal motion/interaction proving ground (brief Phase 2, Step 8).
 * Generic placeholder content only — nothing here is portfolio copy.
 * Safe to repurpose or delete once Phase 4 builds the real homepage on
 * top of these primitives.
 */
export function MotionLabClient() {
  const [transitionActive, setTransitionActive] = useState(false);
  const { state, dispatch } = useExperience();

  return (
    <>
      <SectionTransition active={transitionActive} />
      <Container className="flex flex-col gap-24 py-24">
        <header id="top-of-lab">
          <p className="text-sm uppercase tracking-widest text-muted">
            Internal / Not Public
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold">
            Motion Lab
          </h1>
          <p className="mt-4 max-w-xl text-muted">
            Proving ground for the Phase 2 motion primitives before they
            touch real portfolio content.
          </p>
        </header>

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-2xl font-semibold">1. Reveal</h2>
          <Reveal>
            <div className="rounded-lg border border-subtle p-8">
              This block fades and translates up as it enters the
              viewport. Scroll down and back up to see it reverse.
            </div>
          </Reveal>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-2xl font-semibold">
            2. Text Reveal
          </h2>
          <TextReveal
            as="p"
            className="max-w-xl text-2xl"
            text="Words animate in individually while staying real, selectable, screen-reader-friendly text."
          />
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-2xl font-semibold">
            3. Magnetic Button
          </h2>
          <MagneticButton className="w-fit rounded-full border border-subtle px-8 py-4 text-sm uppercase tracking-widest">
            Hover me
          </MagneticButton>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-2xl font-semibold">
            4. Section Transition
          </h2>
          <button
            type="button"
            onClick={() => {
              setTransitionActive(true);
              window.setTimeout(() => setTransitionActive(false), 900);
            }}
            className="w-fit rounded-full border border-subtle px-8 py-4 text-sm uppercase tracking-widest hover:bg-subtle"
          >
            Trigger wipe transition
          </button>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-2xl font-semibold">
            5. Experience-State Transition
          </h2>
          <p className="text-muted">
            Current phase: <strong>{state.phase}</strong>
          </p>
          <div className="flex flex-wrap gap-3">
            {DEMO_PHASES.map((phase) => (
              <button
                key={phase}
                type="button"
                onClick={() => dispatch({ type: "SET_PHASE", phase })}
                className="rounded-full border border-subtle px-6 py-3 text-sm uppercase tracking-widest hover:bg-subtle"
              >
                Set phase: {phase}
              </button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6 pb-24">
          <h2 className="font-display text-2xl font-semibold">
            6. Smooth Scroll
          </h2>
          <p className="max-w-xl text-muted">
            The whole page is already scrolling through Lenis — no
            separate demo needed. Try keyboard scrolling (arrow keys,
            space, Page Down) and the anchor link below.
          </p>
          <a href="#top-of-lab" className="w-fit underline underline-offset-4">
            ↑ Jump to top via anchor link
          </a>
        </section>
      </Container>
    </>
  );
}

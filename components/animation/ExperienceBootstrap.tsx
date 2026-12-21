"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useExperience } from "@/lib/experience-state";
import { LoadingSequence } from "@/components/animation/LoadingSequence";

/**
 * Connects the experience-state phase to the motion system (brief Phase
 * 2, Steps 7 & 9).
 *
 * Renders the loading sequence whenever `phase === "loading"`, which is
 * true for the very first render on both server and client (it's the
 * reducer's initial state) — so this can render unconditionally without
 * any hydration mismatch. LoadingSequence itself decides, inside an
 * effect (safe to read browser-only state), whether to actually play
 * the full animated sequence or resolve immediately.
 *
 * Deliberately does NOT gate `children` behind the loading phase — real
 * content is always rendered and interactive underneath. The loading
 * sequence is a non-blocking visual layer, not a modal.
 */
export function ExperienceBootstrap({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { state, dispatch } = useExperience();

  return (
    <>
      {pathname === "/" && state.phase === "loading" ? (
        <LoadingSequence
          onComplete={() => dispatch({ type: "SET_PHASE", phase: "home" })}
        />
      ) : null}
      {children}
    </>
  );
}

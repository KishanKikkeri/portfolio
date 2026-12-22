"use client";

import { useEffect, useRef } from "react";
import { useGsapContext, gsap } from "@/hooks/useGsapContext";
import { getPrefersReducedMotion } from "@/lib/motion/reduced-motion";
import { duration, ease } from "@/lib/motion/tokens";

const SESSION_KEY = "kishan-portfolio:intro-played";

interface LoadingSequenceProps {
  onComplete: () => void;
}

function hasPlayedIntro(): boolean {
  try {
    return (
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(SESSION_KEY) === "1"
    );
  } catch {
    return false;
  }
}

function markIntroPlayed(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

/**
 * Brief, non-blocking cinematic opening sequence (pointer-events-none,
 * aria-hidden="true", session-aware, reduced-motion-safe, CSS fallback fade).
 * Supports Escape-key skip without blocking interaction with underlying DOM.
 */
export function LoadingSequence({ onComplete }: LoadingSequenceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    markIntroPlayed();
    onComplete();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        finishOnce();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useGsapContext(
    () => {
      if (!rootRef.current) return;
      rootRef.current.style.animation = "none";

      if (getPrefersReducedMotion() || hasPlayedIntro()) {
        gsap.set(rootRef.current, { opacity: 0 });
        finishOnce();
        return;
      }

      const timeline = gsap.timeline({
        onComplete: () => finishOnce(),
      });

      timeline
        .set(rootRef.current, { opacity: 1 })
        .from("[data-loading-title]", {
          opacity: 0,
          y: 6,
          duration: 0.35,
          ease: ease.enter,
        })
        .from(
          "[data-orbit-ring]",
          {
            rotation: -110,
            scale: 0.35,
            transformOrigin: "center",
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: ease.enter,
          },
          0,
        )
        .to(rootRef.current, {
          opacity: 0,
          duration: duration.fast,
          ease: ease.exit,
          delay: 0.15,
        });
    },
    { scope: rootRef, dependencies: [] },
  );

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-loading-fallback
      className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-background font-display text-foreground print:hidden"
    >
      <svg
        width="120"
        height="96"
        viewBox="-60 -48 120 96"
        fill="none"
        stroke="#b1d4ff"
      >
        <circle r="5" fill="white" />
        {[-35, 0, 35].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <ellipse data-orbit-ring rx="49" ry="15" strokeWidth=".8" />
          </g>
        ))}
      </svg>
      <p data-loading-title className="micro">
        KISHAN N PRASAD
      </p>
    </div>
  );
}

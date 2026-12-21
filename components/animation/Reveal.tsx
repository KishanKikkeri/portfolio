"use client";

import { useRef, type ReactNode } from "react";
import { useGsapContext, gsap } from "@/hooks/useGsapContext";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";
import { duration, ease, distance, reducedMotion } from "@/lib/motion/tokens";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  direction?: Direction;
  /** "scroll" (default) animates in when scrolled into view; "mount" animates immediately — use for above-the-fold content. */
  trigger?: "scroll" | "mount";
  delay?: number;
  className?: string;
}

const OFFSETS: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: distance.base },
  down: { x: 0, y: -distance.base },
  left: { x: distance.base, y: 0 },
  right: { x: -distance.base, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Generic fade + translate reveal (brief Phase 2, Step 6).
 *
 * Wraps children in a div — this component only owns the animation;
 * apply a semantic tag to the child itself if one is needed.
 */
export function Reveal({
  children,
  direction = "up",
  trigger = "scroll",
  delay = 0,
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGsapContext(
    () => {
      if (!ref.current) return;

      const offset = OFFSETS[direction];
      const fromVars = prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: offset.x, y: offset.y };

      gsap.fromTo(ref.current, fromVars, {
        opacity: 1,
        x: 0,
        y: 0,
        duration: prefersReducedMotion ? reducedMotion.duration : duration.base,
        ease: prefersReducedMotion ? reducedMotion.ease : ease.standard,
        delay: prefersReducedMotion ? 0 : delay,
        scrollTrigger:
          trigger === "scroll"
            ? {
                trigger: ref.current,
                start: "top 90%",
                once: true,
              }
            : undefined,
      });
    },
    {
      scope: ref,
      dependencies: [direction, trigger, delay, prefersReducedMotion],
    },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

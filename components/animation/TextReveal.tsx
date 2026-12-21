"use client";

import { Fragment, useCallback, useRef } from "react";
import { useGsapContext, gsap } from "@/hooks/useGsapContext";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";
import { duration, ease, stagger, distance, reducedMotion } from "@/lib/motion/tokens";

type AllowedTag = "h1" | "h2" | "h3" | "h4" | "p" | "span";

interface TextRevealProps {
  text: string;
  as?: AllowedTag;
  className?: string;
  wordClassName?: string;
  trigger?: "scroll" | "mount";
  delay?: number;
}

/**
 * Word-by-word reveal (brief Phase 2, Step 6).
 *
 * Splits by WORD, never by character — character-splitting is what
 * breaks screen-reader pronunciation (each letter announced on its own).
 * Words render as real, visible text nodes with normal space characters
 * as siblings between them, present in server-rendered HTML identically
 * on server and client (only the *animation* is client-side, driven by
 * an effect after mount), so:
 * - screen readers read it as ordinary text
 * - copy/paste yields the original sentence with spaces intact
 * - the full text is crawlable in the initial HTML for SEO
 * - there's no hydration mismatch, since the split itself is a pure
 *   function of the `text` prop, not client-only state
 *
 * Renders via an explicit switch over the six allowed tags rather than
 * JSX's `<Tag>` polymorphic-component pattern or a dynamic
 * `createElement(as, { ref, ... })` call — both trip up static analysis
 * here: `<Tag>` stopped typechecking once Phase 3 added
 * @react-three/fiber (which augments the global JSX.IntrinsicElements
 * namespace), and `createElement` with a non-literal first argument
 * trips `react-hooks/refs` (it can't statically prove the call always
 * resolves to a plain host element, even though `as` is restricted to a
 * literal tag-name union). Literal JSX per tag has neither problem.
 */
export function TextReveal({
  text,
  as = "p",
  className,
  wordClassName,
  trigger = "scroll",
  delay = 0,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);
  const setContainerRef = useCallback((node: HTMLElement | null) => {
    containerRef.current = node;
  }, []);
  const prefersReducedMotion = usePrefersReducedMotion();
  const words = text.split(" ");

  useGsapContext(
    () => {
      const targets =
        containerRef.current?.querySelectorAll<HTMLElement>("[data-reveal-word]");
      if (!targets || targets.length === 0) return;

      gsap.fromTo(
        targets,
        prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: distance.small },
        {
          opacity: 1,
          y: 0,
          duration: prefersReducedMotion ? reducedMotion.duration : duration.fast,
          ease: prefersReducedMotion ? reducedMotion.ease : ease.enter,
          delay: prefersReducedMotion ? 0 : delay,
          stagger: prefersReducedMotion ? 0 : stagger.words,
          scrollTrigger:
            trigger === "scroll"
              ? {
                  trigger: containerRef.current,
                  start: "top 90%",
                  once: true,
                }
              : undefined,
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [text, trigger, delay, prefersReducedMotion],
    },
  );

  const wordsMarkup = words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      <span data-reveal-word className={`inline-block ${wordClassName ?? ""}`}>
        {word}
      </span>
      {index < words.length - 1 ? " " : ""}
    </Fragment>
  ));

  switch (as) {
    case "h1":
      return (
        <h1 ref={setContainerRef} className={className}>
          {wordsMarkup}
        </h1>
      );
    case "h2":
      return (
        <h2 ref={setContainerRef} className={className}>
          {wordsMarkup}
        </h2>
      );
    case "h3":
      return (
        <h3 ref={setContainerRef} className={className}>
          {wordsMarkup}
        </h3>
      );
    case "h4":
      return (
        <h4 ref={setContainerRef} className={className}>
          {wordsMarkup}
        </h4>
      );
    case "span":
      return (
        <span ref={setContainerRef} className={className}>
          {wordsMarkup}
        </span>
      );
    case "p":
    default:
      return (
        <p ref={setContainerRef} className={className}>
          {wordsMarkup}
        </p>
      );
  }
}

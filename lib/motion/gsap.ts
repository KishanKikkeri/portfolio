import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Centralized plugin registration (brief Phase 2, Step 5).
 *
 * `gsap` is a singleton across the whole bundle — every file that does
 * `import gsap from "gsap"` gets the same instance — so registering
 * ScrollTrigger here once is enough for the entire app. No component
 * should call `gsap.registerPlugin` itself.
 *
 * Guarded for `typeof window` even though this module is only ever
 * imported from "use client" files, as a defensive measure against any
 * accidental server-side import pulling this in during the RSC render
 * pass.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

import type { Metadata } from "next";
import { MotionLabClient } from "./MotionLabClient";

/**
 * Internal testing ground (brief Phase 2, Step 8) — not linked from the
 * public nav (components/navigation/NavBar.tsx) and not in the sitemap
 * (app/sitemap.ts). `noindex` here is the belt-and-suspenders version of
 * that: even if someone finds the URL directly, it won't get indexed.
 */
export const metadata: Metadata = {
  title: "Motion Lab (internal)",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MotionLabPage() {
  return <MotionLabClient />;
}

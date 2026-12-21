import type { Metadata } from "next";
import { SceneLabClient } from "./SceneLabClient";

/**
 * Internal testing ground (brief Phase 3: "keep the initial 3D scene
 * intentionally simple", tested in isolation before it touches real
 * content) — mirrors app/motion-lab. Not linked from the public nav and
 * not in the sitemap (app/sitemap.ts); `noindex` is the belt-and-
 * suspenders version of that.
 */
export const metadata: Metadata = {
  title: "Scene Lab (internal)",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SceneLabPage() {
  return <SceneLabClient />;
}

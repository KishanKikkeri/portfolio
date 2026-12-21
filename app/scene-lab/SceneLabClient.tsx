"use client";

import { Container } from "@/components/ui/Container";
import { HeroScene } from "@/components/3d/HeroScene";
import { SceneFallback } from "@/components/3d/SceneFallback";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useLowPowerDevice } from "@/hooks/useLowPowerDevice";

/**
 * Internal 3D proving ground (brief Phase 3). Placeholder composition
 * only — nothing here is portfolio copy or final art direction. Safe to
 * repurpose or delete once Phase 4 builds the real homepage on top of
 * HeroScene.
 */
export function SceneLabClient() {
  const webglSupport = useWebGLSupport();
  const reducedComplexity = useLowPowerDevice();

  return (
    <Container className="flex flex-col gap-12 py-24">
      <header>
        <p className="text-sm uppercase tracking-widest text-muted">
          Internal / Not Public
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold">
          Scene Lab
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          Proving ground for the Phase 3 3D primitives before they touch
          real portfolio content.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-2xl font-semibold">
          Capability detection
        </h2>
        <dl className="grid max-w-sm grid-cols-2 gap-y-2 text-sm text-muted">
          <dt>WebGL</dt>
          <dd>{webglSupport}</dd>
          <dt>Reduced-complexity mode</dt>
          <dd>{reducedComplexity ? "on" : "off"}</dd>
        </dl>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-display text-2xl font-semibold">
          1. Primary scene
        </h2>
        <div className="h-[480px] w-full rounded-lg border border-subtle">
          <HeroScene className="h-full w-full" />
        </div>
        <p className="max-w-xl text-sm text-muted">
          Scroll the page — the scene tilts slightly with scroll
          progress, on top of a slow idle rotation.
        </p>
      </section>

      <section className="flex flex-col gap-4 pb-24">
        <h2 className="font-display text-2xl font-semibold">
          2. Fallback (forced)
        </h2>
        <div className="h-[300px] w-full rounded-lg border border-dashed border-subtle">
          <SceneFallback className="h-full w-full" />
        </div>
        <p className="max-w-xl text-sm text-muted">
          What renders when WebGL is unavailable — shown here regardless
          of actual support, so it can be checked visually.
        </p>
      </section>
    </Container>
  );
}

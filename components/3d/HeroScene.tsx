"use client";

import { Component, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useLowPowerDevice } from "@/hooks/useLowPowerDevice";
import { usePrefersReducedMotion } from "@/lib/motion/reduced-motion";
import { SceneFallback } from "./SceneFallback";

const Scene = dynamic(() => import("./Scene").then((mod) => mod.Scene), {
  ssr: false,
  loading: () => <SceneFallback />,
});

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface HeroSceneProps {
  className?: string;
}

/**
 * Public entry point for the 3D scene (Phase 3: responsive fallback,
 * reduced-motion alternative, device capability detection, error boundary).
 */
export function HeroScene({ className }: HeroSceneProps) {
  const webglSupport = useWebGLSupport();
  const reducedComplexity = useLowPowerDevice();
  const prefersReducedMotion = usePrefersReducedMotion();

  if (webglSupport !== "supported" || prefersReducedMotion) {
    return <SceneFallback className={className} />;
  }

  return (
    <div className={className}>
      <SceneErrorBoundary fallback={<SceneFallback className={className} />}>
        <Scene reducedComplexity={reducedComplexity} />
      </SceneErrorBoundary>
    </div>
  );
}

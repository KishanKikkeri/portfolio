"use client";

import { Component, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useSceneQualityTier } from "@/hooks/useSceneQualityTier";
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

export function HeroScene({ className }: HeroSceneProps) {
  const qualityTier = useSceneQualityTier();

  if (qualityTier === "fallback") {
    return <SceneFallback className={className} />;
  }

  return (
    <div className={className}>
      <SceneErrorBoundary fallback={<SceneFallback className={className} />}>
        <Scene qualityTier={qualityTier} />
      </SceneErrorBoundary>
    </div>
  );
}

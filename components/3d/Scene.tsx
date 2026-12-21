"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { NodeNetwork } from "./NodeNetwork";
import { SceneFallback } from "./SceneFallback";
import type { SceneQualityTier } from "@/hooks/useSceneQualityTier";

interface SceneProps {
  qualityTier?: Exclude<SceneQualityTier, "fallback">;
  reducedComplexity?: boolean;
}

export function Scene({
  qualityTier,
  reducedComplexity = false,
}: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);

  const resolvedTier: Exclude<SceneQualityTier, "fallback"> =
    qualityTier ?? (reducedComplexity ? "low" : "balanced");

  const dpr: number | [number, number] =
    resolvedTier === "high" ? [1, 1.75] : resolvedTier === "balanced" ? [1, 1.5] : 1;

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabActive(document.visibilityState === "visible");
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsVisible(entry.isIntersecting);
          }
        },
        { threshold: 0 },
      );
      observer.observe(el);
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      observer?.disconnect();
    };
  }, []);

  if (contextLost) {
    return <SceneFallback className="h-full w-full" />;
  }

  const shouldRender = isVisible && isTabActive;

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={dpr}
        gl={{ antialias: resolvedTier !== "low", powerPreference: "low-power" }}
        frameloop={shouldRender ? "always" : "never"}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleContextLost = (event: Event) => {
            event.preventDefault();
            setContextLost(true);
          };
          canvas.addEventListener("webglcontextlost", handleContextLost, false);
        }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 3, 3]} intensity={0.8} />
        <NodeNetwork qualityTier={resolvedTier} />
      </Canvas>
    </div>
  );
}

"use client";
import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import { useSceneQualityTier } from "@/hooks/useSceneQualityTier";

const Orbit = dynamic(() => import("./Orbit").then((m) => m.Orbit), {
  ssr: false,
});
class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export function OrbitalHero() {
  const tier = useSceneQualityTier();
  return (
    <div id="orbit" aria-hidden="true">
      {tier !== "fallback" && (
        <Boundary>
          <Orbit low={tier === "low"} />
        </Boundary>
      )}
    </div>
  );
}

import { knotRings } from "./knot";

const path = knotRings(90, 24).map(ring =>
  "M" + ring.map(([x, y]) => x.toFixed(3) + "," + (-y).toFixed(3)).join("L")
).join("");

export function SceneFallback({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="-4 -4 8 8" className={className}>
      <path d={path} fill="none" stroke="currentColor" strokeWidth=".015" opacity=".52" />
    </svg>
  );
}

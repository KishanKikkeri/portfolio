// Cross sections perpendicular to a trefoil's tangent. Both renderers use the
// same curve so that changing motion preferences preserves the composition.
export function knotRings(count: number, sides: number) {
  const { sin, cos, hypot, PI } = Math;
  return Array.from({ length: count }, (_, i) => {
    const t = (2 * PI * i) / count;
    const x = sin(t) + 2 * sin(2 * t);
    const y = cos(t) - 2 * cos(2 * t);
    const z = -sin(3 * t);
    const dx = cos(t) + 4 * cos(2 * t);
    const dy = -sin(t) + 4 * sin(2 * t);
    const dz = -3 * cos(3 * t);
    const xy = hypot(dx, dy);
    const length = hypot(xy, dz);
    return Array.from({ length: sides + 1 }, (_, j) => {
      const a = (2 * PI * j) / sides;
      const u = 0.67 * cos(a) / xy;
      const v = 0.67 * sin(a) / length;
      return [
        x - dy * u - dx * dz * v / xy,
        y + dx * u - dy * dz * v / xy + 0.25,
        z + xy * v,
      ] as const;
    });
  });
}

// Decorative studies in the orbital shapes and signals.
// They are separate from the evidence-backed architecture diagrams.
export function ProjectArtwork({ slug }: { slug: string }) {
  const rows = Array.from({ length: 36 }, (_, i) => i);
  const seed = Array.from(slug).reduce((n, c) => n + c.charCodeAt(0), 0);
  const palette: Record<string, string> = {
    vision: "#8acbff",
    sherlock: "#ffac87",
    thoughtgraph: "#cca1ff",
    orchestrate: "#8be7d6",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 160"
      className="archive-art"
      style={{ color: palette[slug] ?? `hsl(${(seed % 170) + 120} 70% 76%)` }}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
    >
      <g transform="translate(240 80)">
        {rows.map((i) => {
          switch (slug) {
            case "vision":
              return (
                <path
                  key={i}
                  transform={`translate(0 ${i * 2 - 35})`}
                  d="M-106 0 0 -31 106 0 0 31Z"
                />
              );
            case "sherlock":
              return (
                <g key={i} transform={`rotate(${5 * i})`}>
                  <ellipse rx="65" ry="27" />
                  {i % 4 === 0 && <circle cx="65" r="3" fill="currentColor" />}
                </g>
              );
            case "thoughtgraph":
              return (
                <ellipse
                  key={i}
                  rx="42"
                  ry="53"
                  transform={`translate(${(i - 17.5) * 4} 0) rotate(${i * 8})`}
                />
              );
            case "orchestrate":
              return (
                <path
                  key={i}
                  transform={`translate(0 ${i * 1.8 - 32})`}
                  d="M-155 0 C-76 0 -75 -76 0 0 S76 0 155 0"
                />
              );
            default:
              return (
                <ellipse
                  key={i}
                  rx={39 + (seed % 30)}
                  ry={9 + (seed % 22)}
                  transform={`translate(${(i - 17.5) * ((seed % 5) + 1)} ${Math.sin(i * 0.17) * 11}) rotate(${i * ((seed % 7) + 2) + seed})`}
                />
              );
          }
        })}
      </g>
    </svg>
  );
}

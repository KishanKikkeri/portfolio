// Decorative studies in the same monochrome linework as the hero.
// They are separate from the evidence-backed architecture diagrams.
export function ProjectArtwork({ slug }: { slug: string }) {
  const rows = Array.from({ length: 36 }, (_, i) => i);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 160"
      className="-mx-6 -mt-6 mb-6 rounded-t-lg bg-surface text-foreground transition-colors group-hover:bg-foreground group-hover:text-background group-focus-visible:bg-foreground group-focus-visible:text-background"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
    >
      <g transform="translate(240 80)">
        {rows.map((i) => {
          switch (slug) {
            case "vision":
              return <path key={i} transform={`translate(0 ${i * 2 - 35})`} d="M-106 0 0 -31 106 0 0 31Z" />;
            case "sherlock":
              return (
                <g key={i} transform={`rotate(${5 * i})`}>
                  <ellipse rx="65" ry="27" />
                  {i % 4 === 0 && <circle cx="65" r="3" fill="currentColor" />}
                </g>
              );
            case "thoughtgraph":
              return <ellipse key={i} rx="42" ry="53" transform={`translate(${(i - 17.5) * 4} 0) rotate(${i * 8})`} />;
            case "orchestrate":
              return <path key={i} transform={`translate(0 ${i * 1.8 - 32})`} d="M-155 0 C-76 0 -75 -76 0 0 S76 0 155 0" />;
            default:
              return null;
          }
        })}
      </g>
    </svg>
  );
}

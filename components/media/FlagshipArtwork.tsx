interface FlagshipArtworkProps {
  slug: string;
  className?: string;
}

/**
 * Original abstract decorative SVG motifs for the four flagship systems.
 * Strictly conceptual geometry within the monochrome editorial palette —
 * never presented as screenshots or UI mockups of the underlying applications.
 */
export function FlagshipArtwork({ slug, className = "" }: FlagshipArtworkProps) {
  if (slug === "vision") {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden rounded-lg border border-subtle bg-surface p-6 ${className}`}
      >
        <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-muted">
          Conceptual Motif · Hierarchical Orchestration
        </p>
        <svg viewBox="0 0 600 160" className="h-28 w-full text-foreground" fill="none">
          <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
            <line x1="300" y1="24" x2="100" y2="80" />
            <line x1="300" y1="24" x2="233" y2="80" />
            <line x1="300" y1="24" x2="367" y2="80" />
            <line x1="300" y1="24" x2="500" y2="80" />
            <line x1="100" y1="80" x2="165" y2="136" />
            <line x1="233" y1="80" x2="165" y2="136" />
            <line x1="233" y1="80" x2="300" y2="136" />
            <line x1="367" y1="80" x2="300" y2="136" />
            <line x1="367" y1="80" x2="435" y2="136" />
            <line x1="500" y1="80" x2="435" y2="136" />
          </g>
          <rect x="256" y="10" width="88" height="28" rx="4" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.55" />
          {[100, 233, 367, 500].map((x) => (
            <circle key={x} cx={x} cy="80" r="8" fill="var(--color-background)" stroke="currentColor" strokeOpacity="0.6" />
          ))}
          {[165, 300, 435].map((x) => (
            <rect key={x} x={x - 32} y="124" width="64" height="22" rx="3" fill="var(--color-background)" stroke="currentColor" strokeOpacity="0.35" />
          ))}
        </svg>
      </div>
    );
  }

  if (slug === "sherlock") {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden rounded-lg border border-subtle bg-surface p-6 ${className}`}
      >
        <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-muted">
          Conceptual Motif · Graph Intelligence Topology
        </p>
        <svg viewBox="0 0 600 160" className="h-28 w-full text-foreground" fill="none">
          <g stroke="currentColor" strokeOpacity="0.2" strokeWidth="1">
            <line x1="120" y1="80" x2="210" y2="38" />
            <line x1="120" y1="80" x2="220" y2="122" />
            <line x1="210" y1="38" x2="310" y2="78" />
            <line x1="220" y1="122" x2="310" y2="78" />
            <line x1="310" y1="78" x2="410" y2="32" />
            <line x1="310" y1="78" x2="430" y2="92" />
            <line x1="310" y1="78" x2="395" y2="132" />
            <line x1="410" y1="32" x2="495" y2="68" />
            <line x1="430" y1="92" x2="495" y2="68" />
          </g>
          <circle cx="310" cy="78" r="22" stroke="currentColor" strokeOpacity="0.18" strokeDasharray="3 4" />
          {[
            [120, 80, 5],
            [210, 38, 6],
            [220, 122, 5],
            [310, 78, 9],
            [410, 32, 5],
            [430, 92, 6],
            [395, 132, 4],
            [495, 68, 5],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="var(--color-background)" stroke="currentColor" strokeOpacity={r === 9 ? "0.8" : "0.45"} />
          ))}
        </svg>
      </div>
    );
  }

  if (slug === "thoughtgraph") {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden rounded-lg border border-subtle bg-surface p-6 ${className}`}
      >
        <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-muted">
          Conceptual Motif · Reflective Pattern Sequence
        </p>
        <svg viewBox="0 0 600 160" className="h-28 w-full text-foreground" fill="none">
          <path d="M20 112 C90 48, 150 130, 220 74 C290 22, 350 124, 420 66 C480 20, 535 90, 580 56" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.4" />
          <path d="M20 128 C110 92, 180 140, 270 96 C360 52, 440 132, 580 86" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 4" />
          {[
            [95, 80],
            [220, 74],
            [348, 78],
            [420, 66],
            [510, 60],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="5" fill="var(--color-background)" stroke="currentColor" strokeOpacity="0.7" />
          ))}
        </svg>
      </div>
    );
  }

  if (slug === "orchestrate") {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden rounded-lg border border-subtle bg-surface p-6 ${className}`}
      >
        <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-muted">
          Conceptual Motif · Temporal Gate & Deterministic Pipeline
        </p>
        <svg viewBox="0 0 600 160" className="h-28 w-full text-foreground" fill="none">
          <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
            {[38, 66, 94, 122].map((y) => (
              <line key={y} x1="40" y1={y} x2="560" y2={y} />
            ))}
          </g>
          <line x1="280" y1="18" x2="280" y2="142" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="70" y="30" width="90" height="16" rx="2" fill="var(--color-background)" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="110" y="58" width="120" height="16" rx="2" fill="var(--color-background)" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="85" y="86" width="150" height="16" rx="2" fill="var(--color-background)" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="315" y="44" width="110" height="44" rx="3" fill="var(--color-background)" stroke="currentColor" strokeOpacity="0.6" />
          <rect x="460" y="58" width="76" height="44" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.7" />
        </svg>
      </div>
    );
  }

  return null;
}

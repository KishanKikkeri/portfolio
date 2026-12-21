interface SceneFallbackProps {
  className?: string;
}

/**
 * Static fallback (brief Phase 3: "responsive fallback"), shown when
 * WebGL isn't available and as the loading placeholder while the 3D
 * bundle streams in (see HeroScene.tsx). Deliberately simple — an
 * abstract dot/line motif echoing the real scene's node-network
 * composition — built with plain CSS/SVG so it costs almost nothing to
 * render and can never fail the way a WebGL context can.
 */
export function SceneFallback({ className }: SceneFallbackProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center ${className ?? ""}`}
    >
      <svg
        viewBox="0 0 200 200"
        role="presentation"
        className="h-full max-h-[400px] w-full max-w-[400px] text-foreground opacity-40"
      >
        <g stroke="currentColor" strokeWidth="0.5">
          <line x1="40" y1="60" x2="100" y2="40" />
          <line x1="100" y1="40" x2="160" y2="70" />
          <line x1="40" y1="60" x2="90" y2="120" />
          <line x1="90" y1="120" x2="160" y2="70" />
          <line x1="90" y1="120" x2="130" y2="160" />
          <line x1="160" y1="70" x2="130" y2="160" />
        </g>
        <g fill="currentColor">
          <circle cx="40" cy="60" r="3" />
          <circle cx="100" cy="40" r="3" />
          <circle cx="160" cy="70" r="3" />
          <circle cx="90" cy="120" r="3" />
          <circle cx="130" cy="160" r="3" />
        </g>
      </svg>
    </div>
  );
}

"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full border border-subtle px-4 py-2 text-xs uppercase tracking-widest text-foreground transition-colors hover:border-foreground print:hidden"
    >
      Print / Save as PDF
    </button>
  );
}

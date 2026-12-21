"use client";

export type AnalyticsEvent =
  | "project_viewed"
  | "profile_viewed"
  | "resume_downloaded"
  | "github_clicked"
  | "demo_clicked"
  | "contact_submitted";

/**
 * Privacy-conscious, zero-dependency optional analytics hook.
 * Completely inactive unless NEXT_PUBLIC_ANALYTICS_PROVIDER="plausible" and
 * Plausible script is loaded. Never records form contents or personal data.
 */
export function trackEvent(
  event: AnalyticsEvent,
  props?: Record<string, string | number>,
): void {
  if (typeof window === "undefined") return;
  if (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER !== "plausible") return;

  const plausible = (
    window as unknown as {
      plausible?: (
        name: string,
        opts?: { props?: Record<string, string | number> },
      ) => void;
    }
  ).plausible;

  if (typeof plausible === "function") {
    plausible(event, props ? { props } : undefined);
  }
}

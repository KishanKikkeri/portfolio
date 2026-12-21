import Script from "next/script";

/**
 * Optional, privacy-conscious Plausible analytics script loader.
 * Renders nothing unless NEXT_PUBLIC_ANALYTICS_PROVIDER="plausible" and
 * NEXT_PUBLIC_PLAUSIBLE_DOMAIN are explicitly set.
 */
export function AnalyticsScript() {
  const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER?.trim();
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();
  const scriptUrl =
    process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL?.trim() ||
    "https://plausible.io/js/script.js";

  if (provider !== "plausible" || !domain) {
    return null;
  }

  return (
    <Script
      defer
      data-domain={domain}
      src={scriptUrl}
      strategy="afterInteractive"
    />
  );
}

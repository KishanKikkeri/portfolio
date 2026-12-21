/**
 * Lightweight, privacy-conscious server-side observability hook.
 * Never logs or forwards contact form contents, emails, or sensitive payloads.
 * Optional external webhook can be enabled via server-only ERROR_WEBHOOK_URL.
 */
export async function reportError(
  event: string,
  metadata: Record<string, string | number | boolean> = {},
): Promise<void> {
  const webhook = process.env.ERROR_WEBHOOK_URL?.trim();

  if (process.env.NODE_ENV !== "production") {
    console.warn("[observability]", event, metadata);
  }

  if (!webhook) return;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2000);
  try {
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event,
        metadata,
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV ?? "unknown",
      }),
      signal: controller.signal,
    });
  } catch {
    // Observability failures must never crash user-facing requests.
  } finally {
    clearTimeout(timeout);
  }
}

import { NextRequest, NextResponse } from "next/server";
import {
  isContactDeliveryConfigured,
  stripHeaderControls,
  validateContactPayload,
} from "@/lib/contact";
import { reportError } from "@/lib/observability";

/**
 * Simple in-memory per-IP rate limiter for single-instance protection.
 * For multi-instance / serverless deployments at scale, swap with a shared
 * KV store (documented in docs/DEPLOYMENT.md).
 */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS,
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  if (!isContactDeliveryConfigured()) {
    return NextResponse.json(
      {
        error:
          "Direct message delivery is not yet configured in this environment. Please use the confirmed GitHub profile link instead.",
      },
      { status: 503 },
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Malformed JSON body." }, { status: 400 });
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: validation.errors },
      { status: 400 },
    );
  }

  // Honeypot trap: quietly pretend success only for obvious bots filling hidden field
  if (validation.data.website) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const apiKey = process.env.RESEND_API_KEY!.trim();
  const to = process.env.CONTACT_TO_EMAIL!.trim();
  const from = process.env.CONTACT_FROM_EMAIL!.trim();
  const safeSubject = stripHeaderControls(
    `[Portfolio] ${validation.data.subject} — ${validation.data.name}`,
  );

  try {
    const providerRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: validation.data.email,
        subject: safeSubject,
        text: `Name: ${validation.data.name}\nEmail: ${validation.data.email}\nTopic: ${validation.data.subject}\n\n${validation.data.message}`,
      }),
    });

    if (!providerRes.ok) {
      await reportError("contact_delivery_failed", {
        status: providerRes.status,
      });
      return NextResponse.json(
        {
          error:
            "Message delivery failed upstream. Please try again shortly or reach out via GitHub.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    await reportError("contact_delivery_exception", { area: "api/contact" });
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 502 },
    );
  }
}

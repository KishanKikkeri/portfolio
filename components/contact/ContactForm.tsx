"use client";

import { useState, type FormEvent } from "react";
import { Card } from "@/components/ui/Card";
import {
  CONTACT_LIMITS,
  INQUIRY_TYPES,
} from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";

interface ContactFormProps {
  deliveryEnabled: boolean;
  contactEmail?: string;
}

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm({
  deliveryEnabled,
  contactEmail,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>(INQUIRY_TYPES[0]!);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!contactEmail) return;
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!deliveryEnabled) return;

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Unable to deliver your message right now. Please try again later.",
        );
        return;
      }

      setStatus("success");
      setFeedback("Your message has been delivered. Thank you for reaching out.");
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      trackEvent("contact_submitted", { topic: subject });
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please use a confirmed external link instead.",
      );
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {contactEmail ? (
        <Card className="flex flex-wrap items-center justify-between gap-4 bg-surface p-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">
              Direct Email
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-1 inline-block font-display text-lg font-semibold underline-offset-4 hover:underline"
            >
              {contactEmail}
            </a>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="rounded-full border border-subtle bg-background px-4 py-2 text-xs uppercase tracking-widest transition-colors hover:border-foreground"
          >
            {copied ? "Copied" : "Copy Email"}
          </button>
        </Card>
      ) : null}

      <Card className="p-6 sm:p-8">
        <div className="mb-6">
          <h2 className="font-display text-xl font-semibold">Send a Message</h2>
          {!deliveryEnabled ? (
            <p
              role="status"
              className="mt-2 rounded border border-subtle bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-muted"
            >
              Online message delivery is currently disabled because email
              provider credentials are not configured in this environment. No
              fake submissions are accepted — please use the confirmed link(s)
              above instead.
            </p>
          ) : (
            <p className="mt-1 text-sm text-muted">
              Messages are validated server-side and rate-limited. Private
              message content is never stored in analytics.
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Honeypot field hidden from real users */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs uppercase tracking-widest text-muted"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={CONTACT_LIMITS.nameMin}
                maxLength={CONTACT_LIMITS.nameMax}
                disabled={!deliveryEnabled || status === "submitting"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border border-subtle bg-background px-3.5 py-2.5 text-sm text-foreground disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted"
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs uppercase tracking-widest text-muted"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={CONTACT_LIMITS.emailMax}
                disabled={!deliveryEnabled || status === "submitting"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-subtle bg-background px-3.5 py-2.5 text-sm text-foreground disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-xs uppercase tracking-widest text-muted"
            >
              Inquiry Type
            </label>
            <select
              id="contact-subject"
              name="subject"
              disabled={!deliveryEnabled || status === "submitting"}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-md border border-subtle bg-background px-3.5 py-2.5 text-sm text-foreground disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted"
            >
              {INQUIRY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs uppercase tracking-widest text-muted"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              minLength={CONTACT_LIMITS.messageMin}
              maxLength={CONTACT_LIMITS.messageMax}
              disabled={!deliveryEnabled || status === "submitting"}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-md border border-subtle bg-background px-3.5 py-2.5 text-sm text-foreground disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted"
              placeholder="Share context about the role, project, or inquiry..."
            />
          </div>

          {feedback ? (
            <p
              role={status === "error" ? "alert" : "status"}
              className={`rounded border px-3.5 py-2.5 text-sm ${
                status === "error"
                  ? "border-foreground/40 bg-surface text-foreground"
                  : "border-subtle bg-surface text-foreground"
              }`}
            >
              {feedback}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={!deliveryEnabled || status === "submitting"}
            className="inline-flex items-center rounded-full border border-foreground bg-foreground px-6 py-2.5 text-xs uppercase tracking-widest text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {status === "submitting"
              ? "Sending..."
              : deliveryEnabled
                ? "Send Message"
                : "Delivery Not Configured"}
          </button>
        </form>
      </Card>
    </div>
  );
}

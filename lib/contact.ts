export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot
}

export type InquiryType =
  | "Engineering Opportunity"
  | "Collaboration"
  | "Speaking / Event"
  | "General Inquiry";

export const INQUIRY_TYPES: readonly InquiryType[] = [
  "Engineering Opportunity",
  "Collaboration",
  "Speaking / Event",
  "General Inquiry",
];

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 160,
  subjectMax: 120,
  messageMin: 10,
  messageMax: 2500,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Strip CR/LF control characters to prevent email header injection. */
export function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

export function isContactDeliveryConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_TO_EMAIL?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim(),
  );
}

export function validateContactPayload(input: unknown): {
  ok: true;
  data: ContactPayload;
} | {
  ok: false;
  errors: Partial<Record<keyof ContactPayload | "form", string>>;
} {
  if (!input || typeof input !== "object") {
    return { ok: false, errors: { form: "Invalid request payload." } };
  }

  const raw = input as Record<string, unknown>;
  const name = typeof raw.name === "string" ? stripHeaderControls(raw.name) : "";
  const email = typeof raw.email === "string" ? stripHeaderControls(raw.email) : "";
  const subject =
    typeof raw.subject === "string" ? stripHeaderControls(raw.subject) : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";
  const website = typeof raw.website === "string" ? raw.website.trim() : "";

  const errors: Partial<Record<keyof ContactPayload | "form", string>> = {};

  if (name.length < CONTACT_LIMITS.nameMin || name.length > CONTACT_LIMITS.nameMax) {
    errors.name = `Please enter your name (${CONTACT_LIMITS.nameMin}–${CONTACT_LIMITS.nameMax} characters).`;
  }
  if (!email || email.length > CONTACT_LIMITS.emailMax || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!subject || subject.length > CONTACT_LIMITS.subjectMax) {
    errors.subject = "Please select or enter a subject.";
  }
  if (
    message.length < CONTACT_LIMITS.messageMin ||
    message.length > CONTACT_LIMITS.messageMax
  ) {
    errors.message = `Message must be ${CONTACT_LIMITS.messageMin}–${CONTACT_LIMITS.messageMax} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data: { name, email, subject, message, website } };
}

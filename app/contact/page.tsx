import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteMetadata } from "@/data/site";
import { EXTERNAL_LINKS } from "@/data/links";
import { isContactDeliveryConfigured } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: `Confirmed contact destinations and message interface for ${siteMetadata.name}.`,
};

export default function ContactPage() {
  const deliveryEnabled = isContactDeliveryConfigured();

  return (
    <Container className="max-w-3xl py-16">
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        description="Confirmed public destinations are listed below. Direct message delivery activates automatically once email provider credentials are configured."
      />

      <section aria-labelledby="confirmed-links-heading" className="mb-10">
        <h2
          id="confirmed-links-heading"
          className="mb-4 text-xs uppercase tracking-widest text-muted"
        >
          Confirmed External Links
        </h2>
        <ContactDetails />
      </section>

      <ContactForm
        deliveryEnabled={deliveryEnabled}
        contactEmail={EXTERNAL_LINKS.contactEmail}
      />

      <div className="mt-12 flex flex-wrap gap-6 border-t border-subtle pt-8 text-sm">
        <Link href="/profile" className="underline-offset-4 hover:underline">
          View Recruiter Fast-Track Engineering Profile →
        </Link>
        <Link href="/resume" className="underline-offset-4 hover:underline">
          Open Print-Friendly Résumé →
        </Link>
      </div>
    </Container>
  );
}

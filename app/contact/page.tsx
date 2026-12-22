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
  description: `Contact ${siteMetadata.name}.`,
};

export default function ContactPage() {
  const deliveryEnabled = isContactDeliveryConfigured();

  return (
    <Container className="max-w-3xl py-16">
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        description="For engineering opportunities, collaborations or questions about a project, email me or reach out on LinkedIn."
      />

      <section aria-labelledby="confirmed-links-heading" className="mb-10">
        <h2
          id="confirmed-links-heading"
          className="mb-4 text-xs uppercase tracking-widest text-muted"
        >
          Find me online
        </h2>
        <ContactDetails />
      </section>

      {(deliveryEnabled || EXTERNAL_LINKS.contactEmail) && (
        <ContactForm
          deliveryEnabled={deliveryEnabled}
          contactEmail={EXTERNAL_LINKS.contactEmail}
        />
      )}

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

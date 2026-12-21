import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { siteMetadata } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Confirmed contact and repository destinations for ${siteMetadata.name}.`,
};

export default function ContactPage() {
  return (
    <Container className="py-16">
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        description="Confirmed public destinations are listed below. Additional social profiles, résumé download, and direct inquiry delivery are scheduled for Phase 7."
      />
      <ContactDetails />
      <div className="mt-12 border-t border-subtle pt-8 text-sm">
        <Link href="/profile" className="underline-offset-4 hover:underline">
          View Recruiter Fast-Track Engineering Profile →
        </Link>
      </div>
    </Container>
  );
}

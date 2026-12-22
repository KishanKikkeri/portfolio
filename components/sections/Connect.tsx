import Link from "next/link";
import { TextReveal } from "@/components/animation/TextReveal";
import { ContactDetails } from "./ContactDetails";

export function Connect() {
  return (
    <section className="chapter connect star-panel">
      <p className="micro">05 / Contact</p>
      <TextReveal as="h2" className="headline" text="Let’s build together." />
      <ContactDetails />
      <Link href="/resume">View résumé →</Link>
    </section>
  );
}

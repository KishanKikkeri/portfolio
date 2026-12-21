import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm uppercase tracking-widest text-muted">404</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">
        Page not found
      </h1>
      <p className="mt-4 text-muted">
        <Link href="/" className="underline-offset-4 hover:underline">
          Return home
        </Link>
      </p>
    </Container>
  );
}

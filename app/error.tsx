"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm uppercase tracking-widest text-muted">Error</p>
      <h1 className="mt-2 font-display text-3xl font-semibold">
        Something went wrong
      </h1>
      <p className="mt-4 mx-auto max-w-md text-sm text-muted">
        {error.message || "An unexpected error occurred while rendering this view."}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-subtle px-6 py-2.5 text-sm transition-colors hover:bg-surface-hover"
        >
          Try again
        </button>
        <Link
          href="/"
          className="text-sm underline-offset-4 hover:underline"
        >
          Return home
        </Link>
      </div>
    </Container>
  );
}

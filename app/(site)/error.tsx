"use client";

import { useEffect } from "react";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 py-32 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-brass">
        Something went wrong
      </p>
      <h1 className="mt-5 font-display text-4xl font-semibold sm:text-5xl">
        We hit a snag
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Our apologies — please try again. If it keeps happening, call reception
        and we&apos;ll take your booking by phone.
      </p>
      <div className="mt-8">
        <Button size="lg" onClick={reset}>
          <RotateCw className="size-4" /> Try again
        </Button>
      </div>
    </section>
  );
}

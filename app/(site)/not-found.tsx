import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 py-32 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-brass">
        Error 404
      </p>
      <h1 className="mt-5 font-display text-5xl font-semibold sm:text-6xl">
        This room doesn&apos;t exist
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The page you were looking for has checked out. Let&apos;s get you back to
        somewhere comfortable.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href="/">Back home</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/rooms">Browse rooms</Link>
        </Button>
      </div>
    </section>
  );
}

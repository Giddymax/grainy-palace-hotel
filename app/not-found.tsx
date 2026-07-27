import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-brass">Error 404</p>
      <h1 className="mt-5 font-display text-5xl font-semibold">Page not found</h1>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-[2px] bg-accent px-6 text-sm font-medium text-paper transition-colors hover:bg-accent-hover"
      >
        Back home
      </Link>
    </section>
  );
}

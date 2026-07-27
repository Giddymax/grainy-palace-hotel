import { Suspense } from "react";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { signOut } from "@/app/actions/admin";
import { AdminNav } from "@/components/admin/admin-nav";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col bg-paper lg:flex-row">
      {/* Sidebar */}
      <aside className="flex shrink-0 flex-col gap-6 bg-ink px-4 py-5 text-paper lg:w-64 lg:px-5 lg:py-8">
        <div className="flex items-center justify-between lg:block">
          <div>
            <p className="font-display text-lg font-semibold">Grainy Palace</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-brass">
              Staff console
            </p>
          </div>
        </div>
        <AdminNav />
        <div className="mt-auto flex flex-col gap-2 border-t border-paper/15 pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3 py-2 text-sm text-paper/70 transition-colors hover:text-paper"
          >
            <ExternalLink className="size-4" /> View website
          </Link>
          <form action={signOut}>
            <button
              type="submit"
              className="inline-flex w-full items-center gap-2 px-3 py-2 text-sm text-paper/70 transition-colors hover:text-paper"
            >
              <LogOut className="size-4" /> Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <Suspense fallback={<div className="text-sm text-muted">Loading…</div>}>
          {children}
        </Suspense>
      </main>
    </div>
  );
}

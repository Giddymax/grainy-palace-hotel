import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";

export const metadata = {
  title: "Staff sign in",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-5 py-16 text-paper">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-paper/60 transition-colors hover:text-paper"
        >
          <ArrowLeft className="size-4" /> Back to website
        </Link>

        <div className="mt-8">
          <p className="font-display text-2xl font-semibold">Grainy Palace</p>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-brass">
            Staff console
          </p>
        </div>

        <div className="mt-8 bg-paper p-7 text-ink">
          <h1 className="font-display text-xl font-semibold">Sign in</h1>
          <p className="mt-1 text-sm text-muted">Reception &amp; management access.</p>
          <div className="mt-6">
            <LoginForm />
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-paper/50">
          Authorised staff only. Access is logged.
        </p>
      </div>
    </div>
  );
}

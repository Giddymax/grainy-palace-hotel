import Link from "next/link";
import { CalendarCheck, MessageSquare, BedDouble, Clock } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getAdminContext } from "@/lib/supabase/auth";
import { formatCedis, formatDateLong } from "@/lib/utils";
import { AdminNotice } from "@/components/admin/admin-notice";
import { StatusBadge } from "@/components/admin/status-badge";
import type { Booking } from "@/lib/types";

export default async function AdminDashboard() {
  const ctx = await getAdminContext();

  if (!ctx.configured) {
    return (
      <AdminNotice title="Connect Supabase to activate the console">
        <p>
          The admin dashboard needs a Supabase project. Add your keys to{" "}
          <code className="font-mono text-ink">.env.local</code> and restart —
          full steps are in <code className="font-mono text-ink">DEPLOYMENT.md</code>.
        </p>
      </AdminNotice>
    );
  }

  if (!ctx.isAdmin) {
    return (
      <AdminNotice title="You're signed in, but not an admin yet">
        <p>
          Signed in as <span className="text-ink">{ctx.email}</span>. Grant
          yourself access by running this in the Supabase SQL Editor:
        </p>
        <pre className="overflow-x-auto rounded-[2px] bg-ink p-3 font-mono text-xs text-paper">
          {`update public.profiles set role = 'admin'\nwhere email = '${ctx.email ?? "you@example.com"}';`}
        </pre>
      </AdminNotice>
    );
  }

  const supabase = await createClient();
  const [{ count: pending }, { count: newInquiries }, { count: roomCount }, { data: recent }] =
    await Promise.all([
      supabase.from("bookings").select("*", { count: "exact", head: true }).eq("status", "pending"),
      supabase.from("inquiries").select("*", { count: "exact", head: true }).eq("status", "new"),
      supabase.from("rooms").select("*", { count: "exact", head: true }),
      supabase.from("bookings").select("*").order("created_at", { ascending: false }).limit(6),
    ]);

  const recentBookings = (recent ?? []) as Booking[];

  const stats = [
    { label: "Pending bookings", value: pending ?? 0, icon: CalendarCheck, href: "/admin/bookings" },
    { label: "New inquiries", value: newInquiries ?? 0, icon: MessageSquare, href: "/admin/inquiries" },
    { label: "Rooms live", value: roomCount ?? 0, icon: BedDouble, href: "/admin/rooms" },
  ];

  return (
    <div>
      <header className="mb-8">
        <p className="eyebrow">Overview</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">Good day, {ctx.email}</h1>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link
            key={label}
            href={href}
            className="group border border-line bg-stone p-6 transition-colors hover:border-ink"
          >
            <div className="flex items-center justify-between">
              <Icon className="size-5 text-accent" />
              <span className="font-mono text-[0.6rem] uppercase tracking-wider text-muted">
                View →
              </span>
            </div>
            <p className="mt-6 font-display text-4xl font-semibold">{value}</p>
            <p className="mt-1 text-sm text-muted">{label}</p>
          </Link>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold">Latest booking requests</h2>
        {recentBookings.length === 0 ? (
          <p className="mt-4 text-sm text-muted">No booking requests yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-line border border-line">
            {recentBookings.map((b) => (
              <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 bg-paper px-4 py-3.5 text-sm">
                <div>
                  <p className="font-medium">{b.guest_name}</p>
                  <p className="text-muted">{b.room_name}</p>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-muted">
                  <Clock className="size-3.5" />
                  {formatDateLong(b.check_in)} → {formatDateLong(b.check_out)}
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-medium">{formatCedis(b.total_cents)}</span>
                  <StatusBadge status={b.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

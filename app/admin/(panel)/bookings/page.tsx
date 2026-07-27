import { createClient } from "@/lib/supabase/server";
import { getAdminContext } from "@/lib/supabase/auth";
import { formatCedis, formatDateLong } from "@/lib/utils";
import { updateBookingStatus, deleteBooking } from "@/app/actions/admin";
import { AdminNotice } from "@/components/admin/admin-notice";
import { StatusBadge } from "@/components/admin/status-badge";
import type { Booking } from "@/lib/types";

export default async function AdminBookings() {
  const ctx = await getAdminContext();
  if (!ctx.configured)
    return <AdminNotice title="Supabase not connected"><p>See DEPLOYMENT.md to connect the database.</p></AdminNotice>;
  if (!ctx.isAdmin)
    return <AdminNotice title="Admin access required"><p>Ask an existing admin to grant your account access.</p></AdminNotice>;

  const supabase = await createClient();
  const { data } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);
  const bookings = (data ?? []) as Booking[];

  return (
    <div>
      <header className="mb-8">
        <p className="eyebrow">Reservations</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">Bookings</h1>
        <p className="mt-1 text-sm text-muted">{bookings.length} request(s)</p>
      </header>

      {bookings.length === 0 ? (
        <p className="text-sm text-muted">No booking requests yet. They&apos;ll appear here as guests submit them.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <article key={b.id} className="border border-line bg-paper p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="font-display text-lg font-semibold">{b.guest_name}</h2>
                    <StatusBadge status={b.status} />
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    <a href={`mailto:${b.guest_email}`} className="hover:text-accent">{b.guest_email}</a>
                    {" · "}
                    <a href={`tel:${b.guest_phone}`} className="hover:text-accent">{b.guest_phone}</a>
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-xl font-semibold">{formatCedis(b.total_cents)}</p>
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                    {b.nights} night(s) · {b.guests} guest(s)
                  </p>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-line pt-4 text-sm sm:grid-cols-4">
                <Field label="Room" value={b.room_name} />
                <Field label="Check in" value={formatDateLong(b.check_in)} />
                <Field label="Check out" value={formatDateLong(b.check_out)} />
                <Field label="Requested" value={formatDateLong(b.created_at)} />
              </dl>

              {b.message ? (
                <p className="mt-4 border-l-2 border-brass bg-stone px-4 py-3 text-sm text-muted">
                  “{b.message}”
                </p>
              ) : null}

              <div className="mt-5 flex flex-wrap gap-2">
                <StatusButton id={b.id} status="confirmed" label="Confirm" tone="accent" disabled={b.status === "confirmed"} />
                <StatusButton id={b.id} status="pending" label="Mark pending" tone="ghost" disabled={b.status === "pending"} />
                <StatusButton id={b.id} status="cancelled" label="Cancel" tone="ghost" disabled={b.status === "cancelled"} />
                <form action={deleteBooking} className="ml-auto">
                  <input type="hidden" name="id" value={b.id} />
                  <button className="px-3 py-1.5 text-xs text-red-700 transition-colors hover:underline">
                    Delete
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[0.6rem] uppercase tracking-wider text-muted">{label}</dt>
      <dd className="mt-0.5 font-medium">{value}</dd>
    </div>
  );
}

function StatusButton({
  id,
  status,
  label,
  tone,
  disabled,
}: {
  id: string;
  status: string;
  label: string;
  tone: "accent" | "ghost";
  disabled?: boolean;
}) {
  return (
    <form action={updateBookingStatus}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <button
        disabled={disabled}
        className={
          tone === "accent"
            ? "rounded-[2px] bg-accent px-3 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-accent-hover disabled:opacity-40"
            : "rounded-[2px] border border-line px-3 py-1.5 text-xs font-medium transition-colors hover:border-ink disabled:opacity-40"
        }
      >
        {label}
      </button>
    </form>
  );
}

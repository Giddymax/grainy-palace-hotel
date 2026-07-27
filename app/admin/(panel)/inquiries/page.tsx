import { createClient } from "@/lib/supabase/server";
import { getAdminContext } from "@/lib/supabase/auth";
import { formatDateLong } from "@/lib/utils";
import { updateInquiryStatus, deleteInquiry } from "@/app/actions/admin";
import { AdminNotice } from "@/components/admin/admin-notice";
import { StatusBadge } from "@/components/admin/status-badge";
import type { Inquiry } from "@/lib/types";

export default async function AdminInquiries() {
  const ctx = await getAdminContext();
  if (!ctx.configured)
    return <AdminNotice title="Supabase not connected"><p>See DEPLOYMENT.md to connect the database.</p></AdminNotice>;
  if (!ctx.isAdmin)
    return <AdminNotice title="Admin access required"><p>Ask an existing admin to grant your account access.</p></AdminNotice>;

  const supabase = await createClient();
  const { data } = await supabase
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);
  const inquiries = (data ?? []) as Inquiry[];

  return (
    <div>
      <header className="mb-8">
        <p className="eyebrow">Messages</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">Inquiries</h1>
        <p className="mt-1 text-sm text-muted">{inquiries.length} message(s)</p>
      </header>

      {inquiries.length === 0 ? (
        <p className="text-sm text-muted">No messages yet.</p>
      ) : (
        <div className="space-y-4">
          {inquiries.map((q) => (
            <article key={q.id} className="border border-line bg-paper p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="font-display text-lg font-semibold">{q.name}</h2>
                    <StatusBadge status={q.status} />
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    <a href={`mailto:${q.email}`} className="hover:text-accent">{q.email}</a>
                    {q.phone ? ` · ${q.phone}` : ""}
                  </p>
                </div>
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                  {formatDateLong(q.created_at)}
                </p>
              </div>

              {q.subject ? <p className="mt-3 text-sm font-medium">Re: {q.subject}</p> : null}
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">{q.message}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <StatusButton id={q.id} status="read" label="Mark read" disabled={q.status === "read"} />
                <StatusButton id={q.id} status="archived" label="Archive" disabled={q.status === "archived"} />
                <StatusButton id={q.id} status="new" label="Mark new" disabled={q.status === "new"} />
                <form action={deleteInquiry} className="ml-auto">
                  <input type="hidden" name="id" value={q.id} />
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

function StatusButton({
  id,
  status,
  label,
  disabled,
}: {
  id: string;
  status: string;
  label: string;
  disabled?: boolean;
}) {
  return (
    <form action={updateInquiryStatus}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <button
        disabled={disabled}
        className="rounded-[2px] border border-line px-3 py-1.5 text-xs font-medium transition-colors hover:border-ink disabled:opacity-40"
      >
        {label}
      </button>
    </form>
  );
}

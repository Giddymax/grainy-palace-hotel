const styles: Record<string, string> = {
  pending: "bg-brass/15 text-brass",
  confirmed: "bg-accent-tint text-accent",
  cancelled: "bg-red-100 text-red-700",
  new: "bg-brass/15 text-brass",
  read: "bg-stone text-muted",
  archived: "bg-stone text-muted",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
        styles[status] ?? "bg-stone text-muted"
      }`}
    >
      {status}
    </span>
  );
}

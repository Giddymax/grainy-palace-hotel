import { AlertTriangle } from "lucide-react";

export function AdminNotice({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-xl border border-line bg-stone p-8">
      <AlertTriangle className="size-7 text-brass" />
      <h2 className="mt-4 font-display text-xl font-semibold">{title}</h2>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
        {children}
      </div>
    </div>
  );
}

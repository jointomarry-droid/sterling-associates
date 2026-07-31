const STYLES: Record<string, string> = {
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  confirmed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  completed: "bg-navy-50 text-navy-800 border-navy-200",
  cancelled: "bg-red-50 text-red-800 border-red-200",
  new: "bg-blue-50 text-blue-800 border-blue-200",
  read: "bg-navy-50 text-navy-700 border-navy-200",
  archived: "bg-zinc-100 text-zinc-600 border-zinc-200",
  draft: "bg-zinc-100 text-zinc-700 border-zinc-200",
  published: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
        STYLES[status] ?? "bg-zinc-100 text-zinc-700 border-zinc-200"
      }`}
    >
      {status}
    </span>
  );
}

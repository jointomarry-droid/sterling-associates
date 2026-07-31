import Link from "next/link";
import { Plus } from "lucide-react";

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-16 text-center">
      <h3 className="font-serif text-lg font-semibold text-navy-950">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-navy-600">{description}</p>
      {actionHref && actionLabel && (
        <Link href={actionHref} className="btn btn-navy btn-sm mt-5">
          <Plus className="h-4 w-4" aria-hidden="true" />
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

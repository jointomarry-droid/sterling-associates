import Link from "next/link";
import { Plus } from "lucide-react";

export function PageTitle({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-navy-950">{title}</h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-sm text-navy-600">{description}</p>
        )}
      </div>
      {actionHref && actionLabel && (
        <Link href={actionHref} className="btn btn-navy btn-sm">
          <Plus className="h-4 w-4" aria-hidden="true" />
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

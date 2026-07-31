import type { Metadata } from "next";
import Link from "next/link";
import { getPracticeAreas } from "@/lib/data";
import { PageTitle } from "@/components/admin/PageTitle";
import { PracticeAreaIcon } from "@/components/site/PracticeAreaIcon";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EmptyState } from "@/components/admin/EmptyState";
import { deletePracticeAreaAction } from "@/lib/actions/admin";

export const metadata: Metadata = {
  title: "Practice Areas",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function AdminPracticeAreasPage() {
  const areas = getPracticeAreas();

  return (
    <div>
      <PageTitle
        title="Practice Areas"
        description="Manage the areas of law your firm practices."
        actionHref="/admin/practice-areas/new"
        actionLabel="Add Practice Area"
      />

      {areas.length === 0 ? (
        <EmptyState
          title="No practice areas yet"
          description="Add your first practice area to showcase your firm's expertise."
          actionHref="/admin/practice-areas/new"
          actionLabel="Add Practice Area"
        />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-navy-100 bg-navy-50/60 text-xs uppercase tracking-wide text-navy-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Area</th>
                <th className="px-5 py-3 font-semibold">Summary</th>
                <th className="px-5 py-3 font-semibold">Featured</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-50">
              {areas.map((area) => (
                <tr key={area.id} className="hover:bg-navy-50/40">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-navy-50 text-navy-700">
                        <PracticeAreaIcon name={area.icon} className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="font-semibold text-navy-900">{area.name}</p>
                        <p className="text-xs text-navy-500">/{area.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="max-w-xs truncate px-5 py-3 text-navy-700">{area.summary}</td>
                  <td className="px-5 py-3">
                    {area.featured ? (
                      <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-semibold text-gold-800">Featured</span>
                    ) : (
                      <span className="text-xs text-navy-400">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/practice-areas/${area.id}/edit`}
                        className="rounded-md px-2.5 py-1.5 text-sm font-medium text-navy-700 transition-colors hover:bg-navy-50"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deletePracticeAreaAction} id={area.id} label="" message={`Delete ${area.name}?`} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

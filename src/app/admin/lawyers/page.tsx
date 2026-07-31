import type { Metadata } from "next";
import Link from "next/link";
import { getLawyers } from "@/lib/data";
import { PageTitle } from "@/components/admin/PageTitle";
import { Avatar } from "@/components/site/Avatar";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EmptyState } from "@/components/admin/EmptyState";
import { deleteLawyerAction } from "@/lib/actions/admin";

export const metadata: Metadata = {
  title: "Lawyers",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function AdminLawyersPage() {
  const lawyers = getLawyers();

  return (
    <div>
      <PageTitle
        title="Lawyers"
        description="Manage the attorney profiles displayed on your website."
        actionHref="/admin/lawyers/new"
        actionLabel="Add Lawyer"
      />

      {lawyers.length === 0 ? (
        <EmptyState
          title="No lawyers yet"
          description="Add your first attorney profile to display them on the website."
          actionHref="/admin/lawyers/new"
          actionLabel="Add Lawyer"
        />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-navy-100 bg-navy-50/60 text-xs uppercase tracking-wide text-navy-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Lawyer</th>
                <th className="px-5 py-3 font-semibold">Title</th>
                <th className="px-5 py-3 font-semibold">Experience</th>
                <th className="px-5 py-3 font-semibold">Featured</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-50">
              {lawyers.map((lawyer) => (
                <tr key={lawyer.id} className="hover:bg-navy-50/40">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={lawyer.name} className="h-9 w-9 text-xs" />
                      <div>
                        <p className="font-semibold text-navy-900">{lawyer.name}</p>
                        <p className="text-xs text-navy-500">{lawyer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-navy-700">{lawyer.title}</td>
                  <td className="px-5 py-3 text-navy-700">{lawyer.experienceYears} yrs</td>
                  <td className="px-5 py-3">
                    {lawyer.featured ? (
                      <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-semibold text-gold-800">Featured</span>
                    ) : (
                      <span className="text-xs text-navy-400">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/lawyers/${lawyer.id}/edit`}
                        className="rounded-md px-2.5 py-1.5 text-sm font-medium text-navy-700 transition-colors hover:bg-navy-50"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deleteLawyerAction} id={lawyer.id} label="" message={`Delete ${lawyer.name}?`} />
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

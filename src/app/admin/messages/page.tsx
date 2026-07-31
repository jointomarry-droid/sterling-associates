import type { Metadata } from "next";
import { getContacts } from "@/lib/data";
import { PageTitle } from "@/components/admin/PageTitle";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EmptyState } from "@/components/admin/EmptyState";
import { deleteContactAction, setContactStatusAction } from "@/lib/actions/admin";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Messages",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const STATUSES = ["new", "read", "archived"] as const;

export default function AdminMessagesPage() {
  const contacts = getContacts();

  return (
    <div>
      <PageTitle
        title="Messages"
        description="Contact form submissions from the website."
      />

      {contacts.length === 0 ? (
        <EmptyState
          title="No messages yet"
          description="Messages sent through the contact form will appear here."
        />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-navy-100 bg-navy-50/60 text-xs uppercase tracking-wide text-navy-500">
              <tr>
                <th className="px-5 py-3 font-semibold">From</th>
                <th className="px-5 py-3 font-semibold">Subject</th>
                <th className="px-5 py-3 font-semibold">Message</th>
                <th className="px-5 py-3 font-semibold">Received</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-50">
              {contacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-navy-50/40">
                  <td className="px-5 py-3">
                    <p className="font-semibold text-navy-900">{contact.name}</p>
                    <p className="text-xs text-navy-500">{contact.email}</p>
                    {contact.phone && <p className="text-xs text-navy-500">{contact.phone}</p>}
                  </td>
                  <td className="max-w-[180px] px-5 py-3 font-medium text-navy-800">
                    {contact.subject || "—"}
                  </td>
                  <td className="max-w-xs truncate px-5 py-3 text-navy-600" title={contact.message}>
                    {contact.message}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-navy-600">
                    {formatDateTime(contact.createdAt)}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge status={contact.status} />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-3">
                      <form action={setContactStatusAction} className="flex items-center gap-2">
                        <input type="hidden" name="id" value={contact.id} />
                        <select
                          name="status"
                          defaultValue={contact.status}
                          className="select w-auto py-1.5 text-xs"
                          aria-label={`Change status for message from ${contact.name}`}
                        >
                          {STATUSES.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                        <button type="submit" className="btn btn-navy btn-sm">
                          Update
                        </button>
                      </form>
                      <DeleteButton action={deleteContactAction} id={contact.id} label="" message={`Delete message from ${contact.name}?`} />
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

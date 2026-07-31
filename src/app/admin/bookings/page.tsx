import type { Metadata } from "next";
import { getBookings } from "@/lib/data";
import { PageTitle } from "@/components/admin/PageTitle";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EmptyState } from "@/components/admin/EmptyState";
import { deleteBookingAction, setBookingStatusAction } from "@/lib/actions/admin";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Bookings",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const STATUSES = ["pending", "confirmed", "completed", "cancelled"] as const;

export default function AdminBookingsPage() {
  const bookings = getBookings();

  return (
    <div>
      <PageTitle
        title="Bookings"
        description="Review and manage consultation requests from the website."
      />

      {bookings.length === 0 ? (
        <EmptyState
          title="No bookings yet"
          description="Consultation requests submitted through the website will appear here."
        />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[880px] text-left text-sm">
            <thead className="border-b border-navy-100 bg-navy-50/60 text-xs uppercase tracking-wide text-navy-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Client</th>
                <th className="px-5 py-3 font-semibold">Practice Area</th>
                <th className="px-5 py-3 font-semibold">Date & Time</th>
                <th className="px-5 py-3 font-semibold">Requested</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-50">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-navy-50/40">
                  <td className="px-5 py-3">
                    <p className="font-semibold text-navy-900">{booking.name}</p>
                    <p className="text-xs text-navy-500">{booking.email}</p>
                    {booking.phone && <p className="text-xs text-navy-500">{booking.phone}</p>}
                    {booking.message && (
                      <p className="mt-1 max-w-xs truncate text-xs italic text-navy-500" title={booking.message}>
                        “{booking.message}”
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-3 text-navy-700">
                    <p>{booking.practiceAreaName ?? "General"}</p>
                    {booking.lawyerName && (
                      <p className="text-xs text-navy-500">with {booking.lawyerName}</p>
                    )}
                  </td>
                  <td className="px-5 py-3 font-medium text-navy-900">
                    {booking.date}
                    <span className="block text-xs font-normal text-navy-500">{booking.timeSlot}</span>
                  </td>
                  <td className="px-5 py-3 text-navy-600">{formatDateTime(booking.createdAt)}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={booking.status} />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-3">
                      <form action={setBookingStatusAction} className="flex items-center gap-2">
                        <input type="hidden" name="id" value={booking.id} />
                        <select
                          name="status"
                          defaultValue={booking.status}
                          className="select w-auto py-1.5 text-xs"
                          aria-label={`Change status for ${booking.name}`}
                        >
                          {STATUSES.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                        <button type="submit" className="btn btn-navy btn-sm">
                          Update
                        </button>
                      </form>
                      <DeleteButton action={deleteBookingAction} id={booking.id} label="" message={`Delete booking from ${booking.name}?`} />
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

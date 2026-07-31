import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  Eye,
  MessageSquare,
  Scale,
  Users,
} from "lucide-react";
import { getDashboardStats } from "@/lib/data";
import { PageTitle } from "@/components/admin/PageTitle";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatDateTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function AdminDashboardPage() {
  const stats = getDashboardStats();

  const cards = [
    { label: "Lawyers", value: stats.lawyers, Icon: Users, href: "/admin/lawyers" },
    { label: "Practice Areas", value: stats.areas, Icon: Scale, href: "/admin/practice-areas" },
    { label: "Published Posts", value: stats.posts, Icon: BookOpen, href: "/admin/posts" },
    { label: "Bookings", value: stats.bookings, Icon: CalendarDays, href: "/admin/bookings" },
    { label: "Pending Bookings", value: stats.pendingBookings, Icon: CalendarDays, href: "/admin/bookings", highlight: true },
    { label: "Messages", value: stats.messages, Icon: MessageSquare, href: "/admin/messages" },
    { label: "New Messages", value: stats.newMessages, Icon: MessageSquare, href: "/admin/messages", highlight: true },
    { label: "Total Post Views", value: stats.totalViews, Icon: Eye, href: "/admin/posts" },
  ];

  return (
    <div>
      <PageTitle
        title="Dashboard"
        description="A summary of your firm's website activity."
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map(({ label, value, Icon, href, highlight }) => (
          <Link
            key={label}
            href={href}
            className={`card flex items-center gap-4 p-5 transition-shadow hover:shadow-md ${
              highlight ? "border-gold-400 bg-gold-50" : ""
            }`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-navy-50 text-navy-700">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium uppercase tracking-wide text-navy-500">
                {label}
              </p>
              <p className="font-serif text-2xl font-semibold text-navy-950">{value}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-2">
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
            <h2 className="font-serif text-lg font-semibold text-navy-950">Recent Bookings</h2>
            <Link href="/admin/bookings" className="text-sm font-medium text-gold-600 hover:underline">
              View all
            </Link>
          </div>
          {stats.recentBookings.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-navy-500">
              No bookings yet.
            </p>
          ) : (
            <ul className="divide-y divide-navy-50">
              {stats.recentBookings.map((b) => (
                <li key={b.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy-900">{b.name}</p>
                    <p className="truncate text-xs text-navy-500">
                      {b.practiceAreaName ?? "General"} · {b.date} at {b.timeSlot}
                    </p>
                  </div>
                  <StatusBadge status={b.status} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
            <h2 className="font-serif text-lg font-semibold text-navy-950">Recent Messages</h2>
            <Link href="/admin/messages" className="text-sm font-medium text-gold-600 hover:underline">
              View all
            </Link>
          </div>
          {stats.recentContacts.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-navy-500">
              No messages yet.
            </p>
          ) : (
            <ul className="divide-y divide-navy-50">
              {stats.recentContacts.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy-900">
                      {m.name}
                      {m.subject && <span className="font-normal text-navy-500"> — {m.subject}</span>}
                    </p>
                    <p className="text-xs text-navy-500">{formatDateTime(m.createdAt)}</p>
                  </div>
                  <StatusBadge status={m.status} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

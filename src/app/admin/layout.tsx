import Link from "next/link";
import { redirect } from "next/navigation";
import { Scale } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import { getSetting } from "@/lib/data";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  return (
    <div className="flex min-h-svh bg-navy-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-navy-950 lg:flex">
        <Link href="/admin" className="flex items-center gap-2.5 px-5 py-5">
          <span className="flex h-10 w-10 items-center justify-center rounded border border-gold-500/60 bg-navy-900">
            <Scale className="h-5 w-5 text-gold-400" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg font-semibold text-white">
              {getSetting("site_name", "Sterling & Associates")}
            </span>
            <span className="block text-[0.6rem] uppercase tracking-[0.22em] text-gold-400">
              Admin Panel
            </span>
          </span>
        </Link>
        <AdminNav />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-navy-100 bg-white px-5 py-3.5">
          <Link href="/admin" className="flex items-center gap-2 font-semibold text-navy-900 lg:hidden">
            <Scale className="h-5 w-5 text-gold-600" aria-hidden="true" />
            Admin Panel
          </Link>
          <p className="hidden text-sm text-navy-600 lg:block">
            Signed in as <span className="font-semibold text-navy-900">{user.username}</span>
          </p>
          <div className="flex items-center gap-4 lg:hidden">
            <Link href="/" className="text-sm font-medium text-navy-600 hover:text-navy-900">
              View site
            </Link>
          </div>
        </header>

        <div className="flex gap-1 overflow-x-auto border-b border-navy-100 bg-white px-3 py-2 lg:hidden">
          {[
            ["/admin", "Dashboard"],
            ["/admin/lawyers", "Lawyers"],
            ["/admin/practice-areas", "Areas"],
            ["/admin/posts", "Posts"],
            ["/admin/bookings", "Bookings"],
            ["/admin/messages", "Messages"],
            ["/admin/testimonials", "Reviews"],
            ["/admin/settings", "Settings"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium text-navy-700 hover:bg-navy-50"
            >
              {label}
            </Link>
          ))}
        </div>

        <main className="flex-1 px-5 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}

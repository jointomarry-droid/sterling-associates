"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Scale,
  Settings,
  Star,
  Users,
} from "lucide-react";
import { logoutAction } from "@/lib/actions/auth";

const NAV = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard, exact: true },
  { href: "/admin/lawyers", label: "Lawyers", Icon: Users },
  { href: "/admin/practice-areas", label: "Practice Areas", Icon: Scale },
  { href: "/admin/posts", label: "Blog Posts", Icon: BookOpen },
  { href: "/admin/bookings", label: "Bookings", Icon: CalendarDays },
  { href: "/admin/messages", label: "Messages", Icon: MessageSquare },
  { href: "/admin/testimonials", label: "Testimonials", Icon: Star },
  { href: "/admin/settings", label: "Settings", Icon: Settings },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-1 flex-col gap-1 px-3 py-4" aria-label="Admin">
      {NAV.map(({ href, label, Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-gold-500 text-navy-950"
                : "text-navy-200 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
            {label}
          </Link>
        );
      })}

      <div className="mt-auto space-y-1 border-t border-navy-800 pt-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-navy-200 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-4.5 w-4.5" aria-hidden="true" />
          View Site
        </Link>
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-red-300 transition-colors hover:bg-red-500/10 hover:text-red-200"
          >
            <LogOut className="h-4.5 w-4.5" aria-hidden="true" />
            Sign Out
          </button>
        </form>
      </div>
    </nav>
  );
}

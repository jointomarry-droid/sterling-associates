import Link from "next/link";
import { Clock, Mail, Phone, Scale } from "lucide-react";
import { getSettings } from "@/lib/data";
import { MobileNav } from "./MobileNav";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/lawyers", label: "Lawyers" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const settings = getSettings();

  return (
    <header className="sticky top-0 z-40 shadow-md">
      <div className="bg-navy-950 text-navy-100">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-xs">
          <div className="hidden items-center gap-5 sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              {settings.site_phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              {settings.site_email}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 sm:ml-auto">
            <Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
            {settings.hours}
          </span>
        </div>
      </div>

      <div className="bg-navy-900 text-white">
        <div className="container-page relative flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded border border-gold-500/60 bg-navy-950">
              <Scale className="h-5 w-5 text-gold-400" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-lg font-semibold tracking-wide md:text-xl">
                {settings.site_name}
              </span>
              <span className="block text-[0.65rem] uppercase tracking-[0.22em] text-gold-400">
                {settings.tagline}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-navy-100 transition-colors hover:text-gold-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link href="/booking" className="btn btn-gold btn-sm">
              Book a Consultation
            </Link>
          </div>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/lawyers", label: "Lawyers" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="rounded-md p-2 text-navy-100 hover:bg-white/10"
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open && (
        <nav className="absolute inset-x-0 top-full border-t border-white/10 bg-navy-950 px-4 py-4 shadow-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-navy-100 hover:bg-white/10 hover:text-gold-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-white/10 pt-3">
              <Link
                href="/booking"
                onClick={() => setOpen(false)}
                className="block rounded-md bg-gold-500 px-3 py-2.5 text-center text-sm font-semibold text-navy-950"
              >
                Book a Consultation
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}

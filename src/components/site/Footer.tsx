import Link from "next/link";
import {
  AtSign,
  Camera,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
} from "lucide-react";
import { getPracticeAreas, getSettings } from "@/lib/data";

export function Footer() {
  const settings = getSettings();
  const areas = getPracticeAreas().slice(0, 6);

  const socials = [
    { href: settings.linkedin_url, Icon: Globe, label: "LinkedIn" },
    { href: settings.twitter_url, Icon: AtSign, label: "Twitter" },
    { href: settings.facebook_url, Icon: MessageCircle, label: "Facebook" },
    { href: settings.instagram_url, Icon: Camera, label: "Instagram" },
  ].filter((s) => s.href);

  return (
    <footer className="bg-navy-950 text-navy-200">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded border border-gold-500/60 bg-navy-900">
              <Scale className="h-5 w-5 text-gold-400" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-lg font-semibold text-white">
                {settings.site_name}
              </span>
              <span className="block text-[0.6rem] uppercase tracking-[0.22em] text-gold-400">
                {settings.tagline}
              </span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">{settings.about_short}</p>
          {socials.length > 0 && (
            <div className="mt-5 flex gap-3">
              {socials.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded border border-navy-700 text-navy-300 transition-colors hover:border-gold-500 hover:text-gold-400"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-gold-400">
            Practice Areas
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {areas.map((area) => (
              <li key={area.id}>
                <Link
                  href={`/practice-areas/${area.slug}`}
                  className="transition-colors hover:text-gold-300"
                >
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-gold-400">
            Firm
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="transition-colors hover:text-gold-300">
                About the Firm
              </Link>
            </li>
            <li>
              <Link href="/lawyers" className="transition-colors hover:text-gold-300">
                Our Lawyers
              </Link>
            </li>
            <li>
              <Link href="/blog" className="transition-colors hover:text-gold-300">
                Legal Blog
              </Link>
            </li>
            <li>
              <Link href="/booking" className="transition-colors hover:text-gold-300">
                Book a Consultation
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition-colors hover:text-gold-300">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-gold-400">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              {settings.site_address}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <a href={`tel:${settings.site_phone}`} className="transition-colors hover:text-gold-300">
                {settings.site_phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <a href={`mailto:${settings.site_email}`} className="transition-colors hover:text-gold-300">
                {settings.site_email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              {settings.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-900">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.site_name}. All rights reserved.
          </p>
          <p>
            Attorney Advertising. Prior results do not guarantee a similar outcome.
          </p>
        </div>
      </div>
    </footer>
  );
}

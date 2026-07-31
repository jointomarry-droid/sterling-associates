import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb?: string;
}) {
  return (
    <section className="bg-navy-950 text-white">
      <div className="container-page py-16 md:py-20">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-navy-300"
          >
            <Link href="/" className="transition-colors hover:text-gold-300">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-gold-300">{breadcrumb}</span>
          </nav>
        )}
        {eyebrow && <p className="eyebrow mb-3 text-gold-400">{eyebrow}</p>}
        <h1 className="max-w-3xl font-serif text-3xl font-semibold leading-tight md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-200 md:text-lg">
            {description}
          </p>
        )}
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-transparent" />
    </section>
  );
}

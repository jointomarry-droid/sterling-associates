import Link from "next/link";
import { Scale } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-navy-950 px-4 text-center text-white">
      <span className="flex h-16 w-16 items-center justify-center rounded border border-gold-500/60 bg-navy-900">
        <Scale className="h-8 w-8 text-gold-400" aria-hidden="true" />
      </span>
      <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Error 404</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold">Page not found</h1>
      <p className="mt-4 max-w-md text-navy-300">
        The page you are looking for may have been moved or no longer exists.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn btn-gold">
          Return Home
        </Link>
        <Link href="/contact" className="btn btn-outline-light">
          Contact Us
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PracticeArea } from "@/lib/types";
import { PracticeAreaIcon } from "./PracticeAreaIcon";

export function PracticeAreaCard({ area }: { area: PracticeArea }) {
  return (
    <Link
      href={`/practice-areas/${area.slug}`}
      className="group card flex flex-col p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded bg-navy-50 text-navy-700 transition-colors group-hover:bg-gold-500 group-hover:text-navy-950">
        <PracticeAreaIcon name={area.icon} className="h-6 w-6" />
      </span>
      <h3 className="font-serif text-lg font-semibold text-navy-950">
        {area.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">
        {area.summary}
      </p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
        Learn more
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

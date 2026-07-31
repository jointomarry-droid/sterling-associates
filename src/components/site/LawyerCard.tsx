import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import type { Lawyer } from "@/lib/types";
import { Avatar } from "./Avatar";

export function LawyerCard({ lawyer }: { lawyer: Lawyer }) {
  return (
    <Link
      href={`/lawyers/${lawyer.slug}`}
      className="group card flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex items-center gap-4 border-b border-navy-50 bg-navy-50/60 p-6">
        <Avatar name={lawyer.name} className="h-16 w-16 text-xl" />
        <div>
          <h3 className="font-serif text-lg font-semibold text-navy-950">
            {lawyer.name}
          </h3>
          <p className="text-sm font-medium text-gold-600">{lawyer.title}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-navy-600">
          {lawyer.bio}
        </p>
        {lawyer.education && (
          <p className="mt-4 flex items-start gap-2 text-xs text-navy-500">
            <GraduationCap
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
              aria-hidden="true"
            />
            <span className="line-clamp-2">{lawyer.education}</span>
          </p>
        )}
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
          View profile
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import { getTestimonials } from "@/lib/data";
import { PageTitle } from "@/components/admin/PageTitle";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EmptyState } from "@/components/admin/EmptyState";
import { deleteTestimonialAction } from "@/lib/actions/admin";

export const metadata: Metadata = {
  title: "Testimonials",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function AdminTestimonialsPage() {
  const testimonials = getTestimonials();

  return (
    <div>
      <PageTitle
        title="Testimonials"
        description="Client reviews shown on the home page."
        actionHref="/admin/testimonials/new"
        actionLabel="Add Testimonial"
      />

      {testimonials.length === 0 ? (
        <EmptyState
          title="No testimonials yet"
          description="Add client reviews to build trust with website visitors."
          actionHref="/admin/testimonials/new"
          actionLabel="Add Testimonial"
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <div key={t.id} className="card flex flex-col p-6">
              <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-700">“{t.quote}”</p>
              <div className="mt-4 flex items-center justify-between border-t border-navy-50 pt-4">
                <div>
                  <p className="text-sm font-semibold text-navy-950">{t.name}</p>
                  <p className="text-xs text-navy-500">{t.role}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Link
                    href={`/admin/testimonials/${t.id}/edit`}
                    className="rounded-md px-2.5 py-1.5 text-sm font-medium text-navy-700 transition-colors hover:bg-navy-50"
                  >
                    Edit
                  </Link>
                  <DeleteButton action={deleteTestimonialAction} id={t.id} label="" message={`Delete testimonial from ${t.name}?`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

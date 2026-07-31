import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTestimonialById } from "@/lib/data";
import { TestimonialForm } from "@/components/admin/TestimonialForm";

export const metadata: Metadata = {
  title: "Edit Testimonial",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const testimonialId = parseInt(id, 10);
  if (Number.isNaN(testimonialId)) notFound();
  const testimonial = getTestimonialById(testimonialId);
  if (!testimonial) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <Link href="/admin/testimonials" className="text-sm font-medium text-gold-600 hover:underline">
          ← Back to testimonials
        </Link>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-navy-950">Edit Testimonial</h1>
        <p className="mt-1 text-sm text-navy-600">Update the review from {testimonial.name}.</p>
      </div>
      <div className="card p-6 md:p-8">
        <TestimonialForm testimonial={testimonial} />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { TestimonialForm } from "@/components/admin/TestimonialForm";

export const metadata: Metadata = {
  title: "Add Testimonial",
  robots: { index: false, follow: false },
};

export default function NewTestimonialPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-2 font-serif text-2xl font-semibold text-navy-950">Add Testimonial</h1>
      <p className="mb-8 text-sm text-navy-600">Add a client review to the home page.</p>
      <div className="card p-6 md:p-8">
        <TestimonialForm />
      </div>
    </div>
  );
}

"use client";

import { useActionState } from "react";
import { saveTestimonialAction } from "@/lib/actions/admin";
import type { FormState } from "@/lib/actions/shared";
import { emptyState } from "@/lib/actions/shared";
import type { Testimonial } from "@/lib/types";
import { FormAlert } from "@/components/ui/FormAlert";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function TestimonialForm({ testimonial }: { testimonial?: Testimonial | null }) {
  const [state, formAction] = useActionState<FormState, FormData>(
    saveTestimonialAction,
    emptyState
  );

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="id" value={testimonial?.id ?? ""} />
      <FormAlert state={state} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name" className="field-label">Client Name *</label>
          <input id="name" name="name" type="text" required defaultValue={testimonial?.name} className="input" />
        </div>
        <div className="field">
          <label htmlFor="role" className="field-label">Role / Description</label>
          <input id="role" name="role" type="text" defaultValue={testimonial?.role} className="input" placeholder="Business Owner" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="quote" className="field-label">Testimonial *</label>
        <textarea id="quote" name="quote" required defaultValue={testimonial?.quote} className="textarea" />
      </div>

      <div className="field">
        <label htmlFor="rating" className="field-label">Rating (1–5)</label>
        <input id="rating" name="rating" type="number" min={1} max={5} defaultValue={testimonial?.rating ?? 5} className="input w-40" />
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-navy-100 pt-5">
        <a href="/admin/testimonials" className="btn btn-outline">Cancel</a>
        <SubmitButton className="btn btn-navy">Save Testimonial</SubmitButton>
      </div>
    </form>
  );
}

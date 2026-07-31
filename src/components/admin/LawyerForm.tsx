"use client";

import { useActionState } from "react";
import { saveLawyerAction } from "@/lib/actions/admin";
import type { FormState } from "@/lib/actions/shared";
import { emptyState } from "@/lib/actions/shared";
import type { Lawyer, PracticeArea } from "@/lib/types";
import { FormAlert } from "@/components/ui/FormAlert";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function LawyerForm({
  lawyer,
  areas,
}: {
  lawyer?: Lawyer | null;
  areas: PracticeArea[];
}) {
  const [state, formAction] = useActionState<FormState, FormData>(
    saveLawyerAction,
    emptyState
  );
  const selectedIds = new Set(lawyer?.practiceAreaIds ?? []);

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="id" value={lawyer?.id ?? ""} />
      <FormAlert state={state} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name" className="field-label">Full Name *</label>
          <input id="name" name="name" type="text" required defaultValue={lawyer?.name} className="input" placeholder="Jane Doe" />
        </div>
        <div className="field">
          <label htmlFor="title" className="field-label">Title / Role *</label>
          <input id="title" name="title" type="text" required defaultValue={lawyer?.title} className="input" placeholder="Partner, Family Law" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="slug" className="field-label">Slug</label>
          <input id="slug" name="slug" type="text" defaultValue={lawyer?.slug} className="input" placeholder="auto-generated from name" />
        </div>
        <div className="field">
          <label htmlFor="photo" className="field-label">Photo URL</label>
          <input id="photo" name="photo" type="url" defaultValue={lawyer?.photo} className="input" placeholder="https://… (optional)" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="bio" className="field-label">Biography</label>
        <textarea id="bio" name="bio" defaultValue={lawyer?.bio} className="textarea" placeholder="A short professional biography…" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" name="email" type="email" defaultValue={lawyer?.email} className="input" />
        </div>
        <div className="field">
          <label htmlFor="phone" className="field-label">Phone</label>
          <input id="phone" name="phone" type="tel" defaultValue={lawyer?.phone} className="input" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="bar_number" className="field-label">Bar Number</label>
          <input id="bar_number" name="bar_number" type="text" defaultValue={lawyer?.barNumber} className="input" placeholder="NY 1234567" />
        </div>
        <div className="field">
          <label htmlFor="experience_years" className="field-label">Years of Experience</label>
          <input id="experience_years" name="experience_years" type="number" min={0} defaultValue={lawyer?.experienceYears ?? 0} className="input" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="education" className="field-label">Education</label>
          <input id="education" name="education" type="text" defaultValue={lawyer?.education} className="input" placeholder="J.D., Harvard Law School" />
        </div>
        <div className="field">
          <label htmlFor="languages" className="field-label">Languages</label>
          <input id="languages" name="languages" type="text" defaultValue={lawyer?.languages.join(", ")} className="input" placeholder="English, Spanish" />
        </div>
      </div>

      <div className="field">
        <span className="field-label">Practice Areas</span>
        <div className="grid gap-2 sm:grid-cols-2">
          {areas.map((area) => (
            <label
              key={area.id}
              className={`flex cursor-pointer items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-sm transition-colors ${
                selectedIds.has(area.id)
                  ? "border-gold-500 bg-gold-50 font-medium text-navy-900"
                  : "border-navy-200 bg-white text-navy-700 hover:border-navy-300"
              }`}
            >
              <input
                type="checkbox"
                name="practice_area_ids"
                value={area.id}
                defaultChecked={selectedIds.has(area.id)}
                className="h-4 w-4 rounded border-navy-300 text-gold-600 focus:ring-gold-500"
              />
              {area.name}
            </label>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <label className="flex cursor-pointer items-center gap-2.5 rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-700">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={lawyer?.featured}
            className="h-4 w-4 rounded border-navy-300 text-gold-600 focus:ring-gold-500"
          />
          Featured on home page
        </label>
        <div className="field sm:col-span-2">
          <label htmlFor="sort_order" className="field-label">Sort Order</label>
          <input id="sort_order" name="sort_order" type="number" min={1} defaultValue={lawyer?.sortOrder ?? 1} className="input" />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-navy-100 pt-5">
        <a href="/admin/lawyers" className="btn btn-outline">Cancel</a>
        <SubmitButton className="btn btn-navy">Save Lawyer</SubmitButton>
      </div>
    </form>
  );
}

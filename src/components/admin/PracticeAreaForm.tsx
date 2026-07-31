"use client";

import { useActionState } from "react";
import { savePracticeAreaAction } from "@/lib/actions/admin";
import type { FormState } from "@/lib/actions/shared";
import { emptyState } from "@/lib/actions/shared";
import type { PracticeArea } from "@/lib/types";
import { FormAlert } from "@/components/ui/FormAlert";
import { SubmitButton } from "@/components/ui/SubmitButton";

const ICON_OPTIONS = [
  { value: "scale", label: "Scale" },
  { value: "gavel", label: "Gavel" },
  { value: "building2", label: "Building" },
  { value: "heart", label: "Heart" },
  { value: "home", label: "Home" },
  { value: "briefcase", label: "Briefcase" },
  { value: "shield", label: "Shield" },
  { value: "lightbulb", label: "Lightbulb" },
  { value: "landmark", label: "Landmark" },
];

export function PracticeAreaForm({ area }: { area?: PracticeArea | null }) {
  const [state, formAction] = useActionState<FormState, FormData>(
    savePracticeAreaAction,
    emptyState
  );

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="id" value={area?.id ?? ""} />
      <FormAlert state={state} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name" className="field-label">Name *</label>
          <input id="name" name="name" type="text" required defaultValue={area?.name} className="input" placeholder="Corporate Law" />
        </div>
        <div className="field">
          <label htmlFor="slug" className="field-label">Slug</label>
          <input id="slug" name="slug" type="text" defaultValue={area?.slug} className="input" placeholder="auto-generated from name" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="icon" className="field-label">Icon</label>
          <select id="icon" name="icon" className="select" defaultValue={area?.icon ?? "scale"}>
            {ICON_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="sort_order" className="field-label">Sort Order</label>
          <input id="sort_order" name="sort_order" type="number" min={1} defaultValue={area?.sortOrder ?? 1} className="input" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="summary" className="field-label">Summary</label>
        <textarea id="summary" name="summary" defaultValue={area?.summary} className="textarea" placeholder="One or two sentences shown on cards." />
      </div>

      <div className="field">
        <label htmlFor="content" className="field-label">Description</label>
        <textarea
          id="content"
          name="content"
          defaultValue={area?.content}
          className="textarea min-h-48"
          placeholder="Full description. Separate paragraphs with a blank line. Use **bold** for emphasis."
        />
        <p className="text-xs text-navy-500">
          Separate paragraphs with a blank line. Use **bold** for sub-headings.
        </p>
      </div>

      <label className="flex cursor-pointer items-center gap-2.5 rounded-md border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-700">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={area?.featured}
          className="h-4 w-4 rounded border-navy-300 text-gold-600 focus:ring-gold-500"
        />
        Featured on home page
      </label>

      <div className="flex items-center justify-end gap-3 border-t border-navy-100 pt-5">
        <a href="/admin/practice-areas" className="btn btn-outline">Cancel</a>
        <SubmitButton className="btn btn-navy">Save Practice Area</SubmitButton>
      </div>
    </form>
  );
}

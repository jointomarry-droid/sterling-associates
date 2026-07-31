"use client";

import { useActionState, useState } from "react";
import { submitBookingAction } from "@/lib/actions/public";
import type { FormState } from "@/lib/actions/shared";
import { emptyState } from "@/lib/actions/shared";
import { BOOKING_TIME_SLOTS } from "@/lib/format";
import type { Lawyer, PracticeArea } from "@/lib/types";
import { FormAlert } from "@/components/ui/FormAlert";
import { SubmitButton } from "@/components/ui/SubmitButton";

const MIN_DATE = (() => {
  const d = new Date(Date.now() + 86400000);
  return d.toISOString().split("T")[0];
})();

export function BookingForm({
  lawyers,
  areas,
  preselectedLawyerSlug,
  preselectedAreaSlug,
}: {
  lawyers: Lawyer[];
  areas: PracticeArea[];
  preselectedLawyerSlug?: string;
  preselectedAreaSlug?: string;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(
    submitBookingAction,
    emptyState
  );
  const [lawyerId, setLawyerId] = useState<string>(
    lawyers.find((l) => l.slug === preselectedLawyerSlug)?.id.toString() ?? ""
  );
  const [areaId, setAreaId] = useState<string>(
    areas.find((a) => a.slug === preselectedAreaSlug)?.id.toString() ?? ""
  );

  const minDate = MIN_DATE;

  const availableLawyers = lawyers.filter((l) =>
    areaId ? l.practiceAreaIds.includes(Number(areaId)) : true
  );

  return (
    <form action={formAction} className="space-y-5">
      <FormAlert state={state} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name" className="field-label">
            Full Name *
          </label>
          <input id="name" name="name" type="text" required className="input" placeholder="Jane Doe" />
        </div>
        <div className="field">
          <label htmlFor="email" className="field-label">
            Email Address *
          </label>
          <input id="email" name="email" type="email" required className="input" placeholder="jane@example.com" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="phone" className="field-label">
            Phone Number
          </label>
          <input id="phone" name="phone" type="tel" className="input" placeholder="+1 (555) 000-0000" />
        </div>
        <div className="field">
          <label htmlFor="practice_area_id" className="field-label">
            Practice Area
          </label>
          <select
            id="practice_area_id"
            name="practice_area_id"
            className="select"
            value={areaId}
            onChange={(e) => {
              setAreaId(e.target.value);
              if (e.target.value) setLawyerId("");
            }}
          >
            <option value="">Select an area</option>
            {areas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="lawyer_id" className="field-label">
          Preferred Attorney
        </label>
        <select
          id="lawyer_id"
          name="lawyer_id"
          className="select"
          value={lawyerId}
          onChange={(e) => setLawyerId(e.target.value)}
        >
          <option value="">Any available attorney</option>
          {availableLawyers.map((lawyer) => (
            <option key={lawyer.id} value={lawyer.id}>
              {lawyer.name} — {lawyer.title}
            </option>
          ))}
        </select>
        <p className="text-xs text-navy-500">
          {areaId
            ? "Showing attorneys who practice in the selected area."
            : "Select a practice area to filter attorneys."}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="date" className="field-label">
            Preferred Date *
          </label>
          <input id="date" name="date" type="date" required min={minDate} className="input" />
        </div>
        <div className="field">
          <label htmlFor="time_slot" className="field-label">
            Preferred Time *
          </label>
          <select id="time_slot" name="time_slot" required className="select" defaultValue="">
            <option value="" disabled>
              Select a time slot
            </option>
            {BOOKING_TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot} — {slot >= "12:00" ? "PM" : "AM"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="message" className="field-label">
          Briefly Describe Your Matter
        </label>
        <textarea
          id="message"
          name="message"
          className="textarea"
          placeholder="Share a short summary so we can prepare for your consultation…"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-navy-500">
          Consultation requests are confirmed by our office within one business day.
        </p>
        <SubmitButton className="btn btn-gold">Request Consultation</SubmitButton>
      </div>
    </form>
  );
}

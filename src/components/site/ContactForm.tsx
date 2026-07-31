"use client";

import { useActionState } from "react";
import { submitContactAction } from "@/lib/actions/public";
import type { FormState } from "@/lib/actions/shared";
import { emptyState } from "@/lib/actions/shared";
import { FormAlert } from "@/components/ui/FormAlert";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function ContactForm() {
  const [state, formAction] = useActionState<FormState, FormData>(
    submitContactAction,
    emptyState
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
          <label htmlFor="subject" className="field-label">
            Subject
          </label>
          <input id="subject" name="subject" type="text" className="input" placeholder="How can we help?" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="message" className="field-label">
          Message *
        </label>
        <textarea id="message" name="message" required className="textarea" placeholder="Describe your legal matter in a few sentences…" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-navy-500">
          Your information is kept strictly confidential and is never shared.
        </p>
        <SubmitButton className="btn btn-navy">Send Message</SubmitButton>
      </div>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { updateSettingsAction } from "@/lib/actions/admin";
import type { FormState } from "@/lib/actions/shared";
import { emptyState } from "@/lib/actions/shared";
import { FormAlert } from "@/components/ui/FormAlert";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function SettingsForm({
  settings,
  username,
}: {
  settings: Record<string, string>;
  username: string;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(
    updateSettingsAction,
    emptyState
  );

  const text = (key: string) => (
    <input
      id={key}
      name={key}
      type="text"
      defaultValue={settings[key] ?? ""}
      className="input"
    />
  );

  return (
    <form action={formAction} className="space-y-10">
      <FormAlert state={state} />

      <section>
        <h2 className="mb-4 border-b border-navy-100 pb-2 font-serif text-lg font-semibold text-navy-950">
          General Information
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="field">
            <label htmlFor="site_name" className="field-label">Firm Name</label>
            {text("site_name")}
          </div>
          <div className="field">
            <label htmlFor="tagline" className="field-label">Tagline</label>
            {text("tagline")}
          </div>
          <div className="field">
            <label htmlFor="site_email" className="field-label">Email</label>
            {text("site_email")}
          </div>
          <div className="field">
            <label htmlFor="site_phone" className="field-label">Phone</label>
            {text("site_phone")}
          </div>
          <div className="field sm:col-span-2">
            <label htmlFor="site_address" className="field-label">Address</label>
            {text("site_address")}
          </div>
          <div className="field sm:col-span-2">
            <label htmlFor="hours" className="field-label">Office Hours</label>
            {text("hours")}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 border-b border-navy-100 pb-2 font-serif text-lg font-semibold text-navy-950">
          Home Page Hero
        </h2>
        <div className="space-y-5">
          <div className="field">
            <label htmlFor="hero_title" className="field-label">Hero Title</label>
            {text("hero_title")}
          </div>
          <div className="field">
            <label htmlFor="hero_subtitle" className="field-label">Hero Subtitle</label>
            {text("hero_subtitle")}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 border-b border-navy-100 pb-2 font-serif text-lg font-semibold text-navy-950">
          About & Stats
        </h2>
        <div className="space-y-5">
          <div className="field">
            <label htmlFor="about_short" className="field-label">About Short Description</label>
            <textarea id="about_short" name="about_short" defaultValue={settings.about_short ?? ""} className="textarea min-h-20" />
          </div>
          <div className="grid gap-5 sm:grid-cols-4">
            {[
              ["stats_clients", "Clients"],
              ["stats_cases", "Cases"],
              ["stats_years", "Years"],
              ["stats_wins", "Win Rate"],
            ].map(([key, label]) => (
              <div className="field" key={key}>
                <label htmlFor={key} className="field-label">{label}</label>
                {text(key)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 border-b border-navy-100 pb-2 font-serif text-lg font-semibold text-navy-950">
          Social Links
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            ["linkedin_url", "LinkedIn"],
            ["twitter_url", "Twitter / X"],
            ["facebook_url", "Facebook"],
            ["instagram_url", "Instagram"],
          ].map(([key, label]) => (
            <div className="field" key={key}>
              <label htmlFor={key} className="field-label">{label}</label>
              {text(key)}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 border-b border-navy-100 pb-2 font-serif text-lg font-semibold text-navy-950">
          Change Password
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="field">
            <label htmlFor="new_password" className="field-label">New Password</label>
            <input id="new_password" name="new_password" type="password" autoComplete="new-password" className="input" placeholder="Leave blank to keep current" />
          </div>
          <div className="field">
            <label htmlFor="confirm_password" className="field-label">Confirm New Password</label>
            <input id="confirm_password" name="confirm_password" type="password" autoComplete="new-password" className="input" placeholder="Re-enter new password" />
          </div>
        </div>
        <p className="mt-2 text-xs text-navy-500">
          Signed in as <span className="font-semibold">{username}</span>. Password must be at least 8 characters.
        </p>
      </section>

      <div className="flex items-center justify-end border-t border-navy-100 pt-5">
        <SubmitButton className="btn btn-navy">Save Settings</SubmitButton>
      </div>
    </form>
  );
}

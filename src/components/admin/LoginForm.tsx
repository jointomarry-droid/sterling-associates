"use client";

import { useActionState } from "react";
import { loginAction } from "@/lib/actions/auth";
import type { FormState } from "@/lib/actions/shared";
import { emptyState } from "@/lib/actions/shared";
import { FormAlert } from "@/components/ui/FormAlert";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function LoginForm() {
  const [state, formAction] = useActionState<FormState, FormData>(
    loginAction,
    emptyState
  );

  return (
    <form action={formAction} className="space-y-5">
      <FormAlert state={state} />
      <div className="field">
        <label htmlFor="username" className="field-label">
          Username
        </label>
        <input id="username" name="username" type="text" required autoComplete="username" className="input" />
      </div>
      <div className="field">
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="input" />
      </div>
      <SubmitButton className="btn btn-navy w-full">Sign In</SubmitButton>
    </form>
  );
}

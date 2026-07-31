"use client";

import { useRef } from "react";
import { Trash2 } from "lucide-react";

export function DeleteButton({
  action,
  id,
  label = "Delete",
  message = "Are you sure you want to delete this item? This cannot be undone.",
}: {
  action: (formData: FormData) => void | Promise<void>;
  id: number;
  label?: string;
  message?: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form ref={formRef} action={action} className="inline-block">
      <input type="hidden" name="id" value={id} />
      <button
        type="button"
        onClick={() => {
          if (window.confirm(message)) {
            formRef.current?.requestSubmit();
          }
        }}
        className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        {label}
      </button>
    </form>
  );
}

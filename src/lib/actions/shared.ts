export type FormState = {
  error?: string;
  success?: string;
};

export const emptyState: FormState = {};

export function required(value: FormDataEntryValue | null, field: string): string {
  if (!value || typeof value !== "string" || !value.trim()) {
    throw new Error(`${field} is required`);
  }
  return value.trim();
}

export function optionalString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export function optionalInt(value: FormDataEntryValue | null, fallback = 0): number {
  const n = parseInt(String(value ?? ""), 10);
  return Number.isNaN(n) ? fallback : n;
}

"use server";

import { revalidatePath } from "next/cache";
import { createBooking, createContact } from "@/lib/data";
import { BOOKING_TIME_SLOTS, isIsoDate } from "@/lib/format";
import type { FormState } from "./shared";
import { optionalString, required } from "./shared";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitBookingAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  console.log("DBG submitBookingAction: raw keys", Array.from(formData.keys()).join(","));
  const name = required(formData.get("name"), "Full name");
  const email = required(formData.get("email"), "Email");
  const phone = optionalString(formData.get("phone"));
  const date = required(formData.get("date"), "Preferred date");
  const timeSlot = required(formData.get("time_slot"), "Preferred time");
  const message = optionalString(formData.get("message"));
  console.log("DBG submitBookingAction: validated", name, email, date, timeSlot);

  if (!EMAIL_RE.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (!isIsoDate(date)) {
    return { error: "Please choose a valid date." };
  }
  if (!BOOKING_TIME_SLOTS.includes(timeSlot)) {
    return { error: "Please choose a valid time slot." };
  }
  const requestedDate = new Date(`${date}T00:00:00`);
  if (requestedDate.getTime() < Date.now() - 86400000) {
    return { error: "Please choose a date in the future." };
  }

  const lawyerId = optionalInt(formData.get("lawyer_id"));
  const practiceAreaId = optionalInt(formData.get("practice_area_id"));

  createBooking({
    name,
    email,
    phone,
    lawyerId: lawyerId || null,
    practiceAreaId: practiceAreaId || null,
    date,
    timeSlot,
    message,
  });
  console.log("DBG submitBookingAction: createBooking succeeded");

  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
  console.log("DBG submitBookingAction: revalidate done");

  return { success: "Your consultation request has been received. We will contact you within one business day." };
}

function optionalInt(value: FormDataEntryValue | null, fallback = 0): number {
  const n = parseInt(String(value ?? ""), 10);
  return Number.isNaN(n) ? fallback : n;
}

export async function submitContactAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const name = required(formData.get("name"), "Name");
  const email = required(formData.get("email"), "Email");
  const phone = optionalString(formData.get("phone"));
  const subject = optionalString(formData.get("subject"));
  const message = required(formData.get("message"), "Message");

  if (!EMAIL_RE.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  createContact({ name, email, phone, subject, message });

  revalidatePath("/admin/messages");
  revalidatePath("/admin");

  return { success: "Your message has been sent. Our team will respond shortly." };
}

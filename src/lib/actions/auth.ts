"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import {
  createSession,
  destroySession,
  sessionCookieName,
  sessionDurationSeconds,
  verifyPassword,
} from "@/lib/auth";
import type { FormState } from "./shared";
import { required } from "./shared";

export async function loginAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const username = required(formData.get("username"), "Username");
  const password = required(formData.get("password"), "Password");

  const user = db
    .prepare("SELECT id, username, password_hash FROM users WHERE username = ?")
    .get(username) as { id: number; username: string; password_hash: string } | undefined;

  if (!user || !verifyPassword(password, user.password_hash)) {
    return { error: "Invalid username or password." };
  }

  const token = createSession(user.id);
  const cookieStore = await cookies();
  cookieStore.set(sessionCookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: sessionDurationSeconds,
  });

  redirect("/admin");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;
  if (token) {
    destroySession(token);
  }
  cookieStore.delete(sessionCookieName);
  redirect("/login");
}

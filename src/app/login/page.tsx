import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Scale } from "lucide-react";
import { db } from "@/lib/db";
import { getSessionUser, verifyPassword } from "@/lib/auth";
import { getSetting } from "@/lib/data";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) redirect("/admin");

  const adminRow = db
    .prepare("SELECT password_hash FROM users WHERE username = 'admin'")
    .get() as { password_hash: string } | undefined;
  const usesDefaultPassword = adminRow
    ? verifyPassword("admin123", adminRow.password_hash)
    : false;

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-navy-950 px-4 py-12">
      <Link href="/" className="mb-8 flex items-center gap-2.5">
        <span className="flex h-11 w-11 items-center justify-center rounded border border-gold-500/60 bg-navy-900">
          <Scale className="h-5 w-5 text-gold-400" aria-hidden="true" />
        </span>
        <span className="leading-tight">
          <span className="block font-serif text-xl font-semibold text-white">
            {getSetting("site_name", "Sterling & Associates")}
          </span>
          <span className="block text-[0.6rem] uppercase tracking-[0.22em] text-gold-400">
            Admin Portal
          </span>
        </span>
      </Link>

      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-2xl">
        <h1 className="font-serif text-2xl font-semibold text-navy-950">
          Sign in to the admin portal
        </h1>
        <p className="mt-2 mb-6 text-sm text-navy-600">
          Restricted access. Only authorized administrators may log in.
        </p>
        <LoginForm />
      </div>

      {usesDefaultPassword && (
        <p className="mt-6 max-w-md text-center text-xs text-navy-400">
          {getSetting(
            "admin_notice",
            "Default credentials: username admin, password admin123. Please change the password from Settings after your first login."
          )}
        </p>
      )}
    </div>
  );
}

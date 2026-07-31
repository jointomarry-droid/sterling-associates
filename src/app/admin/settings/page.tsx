import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { getSettings } from "@/lib/data";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const metadata: Metadata = {
  title: "Settings",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const user = await getSessionUser();
  const settings = getSettings();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 font-serif text-2xl font-semibold text-navy-950">Settings</h1>
      <p className="mb-8 text-sm text-navy-600">
        Manage site-wide content and your administrator password.
      </p>
      <div className="card p-6 md:p-8">
        <SettingsForm settings={settings} username={user?.username ?? "admin"} />
      </div>
    </div>
  );
}

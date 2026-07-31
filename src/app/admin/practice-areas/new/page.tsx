import type { Metadata } from "next";
import { PracticeAreaForm } from "@/components/admin/PracticeAreaForm";

export const metadata: Metadata = {
  title: "Add Practice Area",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function NewPracticeAreaPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 font-serif text-2xl font-semibold text-navy-950">Add Practice Area</h1>
      <p className="mb-8 text-sm text-navy-600">
        Create a new area of law for the website.
      </p>
      <div className="card p-6 md:p-8">
        <PracticeAreaForm />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { getPracticeAreas } from "@/lib/data";
import { LawyerForm } from "@/components/admin/LawyerForm";

export const metadata: Metadata = {
  title: "Add Lawyer",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function NewLawyerPage() {
  const areas = getPracticeAreas();
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 font-serif text-2xl font-semibold text-navy-950">Add Lawyer</h1>
      <p className="mb-8 text-sm text-navy-600">
        Create a new attorney profile for the website.
      </p>
      <div className="card p-6 md:p-8">
        <LawyerForm areas={areas} />
      </div>
    </div>
  );
}

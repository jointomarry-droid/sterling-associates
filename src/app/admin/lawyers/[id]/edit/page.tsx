import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLawyerById, getPracticeAreas } from "@/lib/data";
import { LawyerForm } from "@/components/admin/LawyerForm";

export const metadata: Metadata = {
  title: "Edit Lawyer",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function EditLawyerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lawyerId = parseInt(id, 10);
  if (Number.isNaN(lawyerId)) notFound();
  const lawyer = getLawyerById(lawyerId);
  if (!lawyer) notFound();

  const areas = getPracticeAreas();

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <Link href="/admin/lawyers" className="text-sm font-medium text-gold-600 hover:underline">
          ← Back to lawyers
        </Link>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-navy-950">Edit Lawyer</h1>
        <p className="mt-1 text-sm text-navy-600">Update the profile for {lawyer.name}.</p>
      </div>
      <div className="card p-6 md:p-8">
        <LawyerForm lawyer={lawyer} areas={areas} />
      </div>
    </div>
  );
}

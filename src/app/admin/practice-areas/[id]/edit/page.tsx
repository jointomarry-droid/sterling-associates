import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPracticeAreaById } from "@/lib/data";
import { PracticeAreaForm } from "@/components/admin/PracticeAreaForm";

export const metadata: Metadata = {
  title: "Edit Practice Area",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function EditPracticeAreaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const areaId = parseInt(id, 10);
  if (Number.isNaN(areaId)) notFound();
  const area = getPracticeAreaById(areaId);
  if (!area) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <Link href="/admin/practice-areas" className="text-sm font-medium text-gold-600 hover:underline">
          ← Back to practice areas
        </Link>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-navy-950">Edit Practice Area</h1>
        <p className="mt-1 text-sm text-navy-600">Update {area.name}.</p>
      </div>
      <div className="card p-6 md:p-8">
        <PracticeAreaForm area={area} />
      </div>
    </div>
  );
}

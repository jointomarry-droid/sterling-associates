import type { Metadata } from "next";
import { getPracticeAreas } from "@/lib/data";
import { PageHeader } from "@/components/site/PageHeader";
import { PracticeAreaCard } from "@/components/site/PracticeAreaCard";

export const metadata: Metadata = {
  title: "Practice Areas",
  description:
    "Explore the practice areas of Sterling & Associates — corporate law, criminal defense, family law, real estate, employment, personal injury, intellectual property, and estate planning.",
};

export default function PracticeAreasPage() {
  const areas = getPracticeAreas();

  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Practice Areas"
        description="Focused expertise across the matters that shape your life and business. Every engagement is led by an experienced attorney."
        breadcrumb="Practice Areas"
      />
      <section className="py-16">
        <div className="container-page">
          {areas.length === 0 ? (
            <p className="py-10 text-center text-navy-500">No practice areas have been added yet.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {areas.map((area) => (
                <PracticeAreaCard key={area.id} area={area} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

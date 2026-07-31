import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { getLawyers, getPracticeAreas, getSettings } from "@/lib/data";
import { PageHeader } from "@/components/site/PageHeader";
import { BookingForm } from "@/components/site/BookingForm";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Schedule an online consultation with an attorney at Sterling & Associates. Choose a practice area, preferred attorney, and time that works for you.",
};

export const dynamic = "force-dynamic";

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ lawyer?: string; area?: string }>;
}) {
  const { lawyer, area } = await searchParams;
  const lawyers = getLawyers();
  const areas = getPracticeAreas();
  const settings = getSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: settings.site_name,
    description: "Online consultation booking",
    telephone: settings.site_phone,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        eyebrow="Consultations"
        title="Book a Consultation"
        description="Request a confidential consultation with one of our attorneys. Tell us about your matter and we will confirm your appointment within one business day."
        breadcrumb="Book a Consultation"
      />

      <section className="py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[380px_1fr]">
          <aside className="space-y-6">
            <div className="rounded-lg bg-navy-950 p-7 text-white">
              <h2 className="font-serif text-xl font-semibold">How it works</h2>
              <ul className="mt-5 space-y-4">
                {[
                  { step: "1", text: "Complete the booking form with your preferred area, attorney, and time." },
                  { step: "2", text: "Our office confirms your appointment by email or phone." },
                  { step: "3", text: "Meet your attorney for a confidential consultation — in person or online." },
                ].map((item) => (
                  <li key={item.step} className="flex gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-950">
                      {item.step}
                    </span>
                    <p className="text-sm leading-relaxed text-navy-200">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-navy-950">
                <ShieldCheck className="h-5 w-5 text-gold-600" aria-hidden="true" />
                Fully confidential
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                Everything you share is protected by attorney–client privilege and
                handled with the highest standards of security.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-navy-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                  No obligation to engage us
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                  Free 30-minute initial meeting
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                  Transparent fees, in writing
                </li>
              </ul>
            </div>
          </aside>

          <div className="card p-6 md:p-8">
            <h2 className="font-serif text-2xl font-semibold text-navy-950">
              Consultation Request
            </h2>
            <p className="mt-2 mb-6 text-sm text-navy-600">
              Fields marked with * are required.
            </p>
            <BookingForm
              lawyers={lawyers}
              areas={areas}
              preselectedLawyerSlug={lawyer}
              preselectedAreaSlug={area}
            />
          </div>
        </div>
      </section>
    </>
  );
}

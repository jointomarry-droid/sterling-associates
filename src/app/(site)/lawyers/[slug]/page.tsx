import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, CalendarCheck, GraduationCap, Languages, Mail, Phone, Scale } from "lucide-react";
import { getAreasForLawyer, getLawyerBySlug } from "@/lib/data";
import { Avatar } from "@/components/site/Avatar";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lawyer = getLawyerBySlug(slug);
  if (!lawyer) return { title: "Lawyer Not Found" };
  return {
    title: `${lawyer.name} — ${lawyer.title}`,
    description: lawyer.bio.slice(0, 155),
  };
}

export default async function LawyerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lawyer = getLawyerBySlug(slug);
  if (!lawyer) notFound();

  const areas = getAreasForLawyer(lawyer);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Attorney",
    name: lawyer.name,
    jobTitle: lawyer.title,
    description: lawyer.bio,
    email: lawyer.email,
    telephone: lawyer.phone,
    memberOf: {
      "@type": "LegalService",
      name: "Sterling & Associates",
    },
    knowsAbout: areas.map((a) => a.name),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-navy-950 text-white">
        <div className="container-page py-14 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-navy-300">
            <Link href="/" className="transition-colors hover:text-gold-300">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/lawyers" className="transition-colors hover:text-gold-300">Lawyers</Link>
            <span className="mx-1.5">/</span>
            <span className="text-gold-300">{lawyer.name}</span>
          </nav>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <Avatar name={lawyer.name} className="h-24 w-24 text-3xl" />
            <div>
              <p className="eyebrow mb-2 text-gold-400">{lawyer.title}</p>
              <h1 className="font-serif text-3xl font-semibold md:text-5xl">
                {lawyer.name}
              </h1>
              <p className="mt-3 max-w-2xl text-navy-200">
                {lawyer.bio}
              </p>
            </div>
          </div>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-transparent" />
      </section>

      <section className="py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy-950">Practice Areas</h2>
            {areas.length > 0 ? (
              <ul className="mt-5 space-y-3">
                {areas.map((area) => (
                  <li key={area.id}>
                    <Link
                      href={`/practice-areas/${area.slug}`}
                      className="group flex items-center justify-between rounded-lg border border-navy-100 bg-white px-5 py-4 transition-colors hover:border-gold-500"
                    >
                      <span className="flex items-center gap-3 font-medium text-navy-800">
                        <Scale className="h-5 w-5 text-gold-600" aria-hidden="true" />
                        {area.name}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wide text-gold-600 transition-transform group-hover:translate-x-1">
                        View →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-5 text-navy-500">No practice areas listed.</p>
            )}

            <h2 className="mt-12 font-serif text-2xl font-semibold text-navy-950">
              Experience & Qualifications
            </h2>
            <ul className="mt-5 space-y-4 text-navy-700">
              <li className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-navy-500">Education</p>
                  <p>{lawyer.education}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-navy-500">Bar Membership</p>
                  <p>{lawyer.barNumber}</p>
                </div>
              </li>
              {lawyer.experienceYears > 0 && (
                <li className="flex items-start gap-3">
                  <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-navy-500">Experience</p>
                    <p>{lawyer.experienceYears} years of practice</p>
                  </div>
                </li>
              )}
              {lawyer.languages.length > 0 && (
                <li className="flex items-start gap-3">
                  <Languages className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-navy-500">Languages</p>
                    <p>{lawyer.languages.join(", ")}</p>
                  </div>
                </li>
              )}
            </ul>
          </div>

          <aside className="space-y-6">
            <div className="card p-6">
              <h3 className="font-serif text-lg font-semibold text-navy-950">Contact Details</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a href={`mailto:${lawyer.email}`} className="flex items-center gap-3 text-navy-700 transition-colors hover:text-gold-600">
                    <Mail className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                    <span className="break-all">{lawyer.email}</span>
                  </a>
                </li>
                {lawyer.phone && (
                  <li>
                    <a href={`tel:${lawyer.phone}`} className="flex items-center gap-3 text-navy-700 transition-colors hover:text-gold-600">
                      <Phone className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                      {lawyer.phone}
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div className="rounded-lg bg-navy-950 p-6 text-white">
              <h3 className="font-serif text-lg font-semibold">Schedule a consultation</h3>
              <p className="mt-2 text-sm text-navy-200">
                Request a consultation with {lawyer.name.split(" ")[0]}.
              </p>
              <Link
                href={`/booking?lawyer=${lawyer.slug}`}
                className="btn btn-gold mt-4 w-full"
              >
                Book Now
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

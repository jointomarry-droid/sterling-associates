import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";
import { getLawyers, getPracticeAreaBySlug } from "@/lib/data";
import { PageHeader } from "@/components/site/PageHeader";
import { PracticeAreaIcon } from "@/components/site/PracticeAreaIcon";
import { Avatar } from "@/components/site/Avatar";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) return { title: "Practice Area Not Found" };
  return {
    title: `${area.name} Attorneys`,
    description: area.summary,
  };
}

export default async function PracticeAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) notFound();

  const lawyers = getLawyers().filter((l) => l.practiceAreaIds.includes(area.id));
  const paragraphs = area.content.split(/\n{2,}/).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${area.name} Legal Services`,
    description: area.summary,
    provider: {
      "@type": "LegalService",
      name: "Sterling & Associates",
    },
    areaServed: "US",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        eyebrow="Practice Area"
        title={area.name}
        description={area.summary}
        breadcrumb={area.name}
      />

      <section className="py-16">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded bg-navy-50 text-navy-700">
              <PracticeAreaIcon name={area.icon} className="h-8 w-8" />
            </div>
            <article className="prose-content">
              {paragraphs.map((p, i) => {
                if (p.startsWith("**") && p.includes("**")) {
                  const match = p.match(/^\*\*(.*?)\*\*\s*(.*)$/s);
                  if (match) {
                    return (
                      <div key={i}>
                        <h3>{match[1]}</h3>
                        <p>{match[2]}</p>
                      </div>
                    );
                  }
                }
                return <p key={i}>{p}</p>;
              })}
            </article>

            {lawyers.length > 0 && (
              <div className="mt-12">
                <h2 className="font-serif text-2xl font-semibold text-navy-950">
                  Attorneys in this practice area
                </h2>
                <div className="mt-6 space-y-4">
                  {lawyers.map((lawyer) => (
                    <Link
                      key={lawyer.id}
                      href={`/lawyers/${lawyer.slug}`}
                      className="card group flex items-center gap-5 p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <Avatar name={lawyer.name} className="h-14 w-14 text-lg" />
                      <div className="flex-1">
                        <p className="font-serif text-lg font-semibold text-navy-950 group-hover:text-navy-700">
                          {lawyer.name}
                        </p>
                        <p className="text-sm text-gold-600">{lawyer.title}</p>
                      </div>
                      <span className="hidden text-sm font-semibold text-gold-600 sm:inline-flex sm:items-center sm:gap-1.5">
                        View profile
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-lg bg-navy-950 p-6 text-white">
              <h3 className="font-serif text-lg font-semibold">Need help with {area.name.toLowerCase()}?</h3>
              <p className="mt-2 text-sm text-navy-200">
                Book a confidential consultation with an attorney in this practice area.
              </p>
              <Link
                href={`/booking?area=${area.slug}`}
                className="btn btn-gold mt-4 w-full"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Book a Consultation
              </Link>
            </div>
            <div className="card p-6">
              <h3 className="font-serif text-lg font-semibold text-navy-950">Why clients choose us</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Senior attorneys on every matter",
                  "Transparent, written fee agreements",
                  "Response within one business day",
                  "Strategic, results-driven advocacy",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-navy-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

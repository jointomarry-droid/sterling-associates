import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Scale, ShieldCheck, Users } from "lucide-react";
import { getSettings } from "@/lib/data";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionHeading } from "@/components/site/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sterling & Associates, a full-service law firm committed to integrity, precision, and client-focused advocacy since 1989.",
};

const PILLARS = [
  {
    Icon: ShieldCheck,
    title: "Integrity",
    text: "We give honest assessments and candid advice — even when it is not what you hoped to hear. Trust is the foundation of every engagement.",
  },
  {
    Icon: Scale,
    title: "Precision",
    text: "The law rewards detail. We prepare exhaustively, negotiate strategically, and litigate with discipline on every matter we accept.",
  },
  {
    Icon: Users,
    title: "Partnership",
    text: "We are not transactional. Our attorneys build long-term relationships and are reachable when you need us — before, during, and after your matter.",
  },
];

export default function AboutPage() {
  const settings = getSettings();

  return (
    <>
      <PageHeader
        eyebrow="About the Firm"
        title="Advocates who put your interests first"
        description="For more than three decades, Sterling & Associates has delivered decisive counsel to individuals, families, and businesses across the country."
        breadcrumb="About"
      />

      <section className="py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="Founded on principle, built on results"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-navy-700">
              <p>
                Sterling & Associates was founded in 1989 with a simple conviction:
                every client deserves counsel of uncompromising quality and absolute
                loyalty. What began as a two-attorney practice has grown into a
                full-service firm advising clients in eight core practice areas.
              </p>
              <p>
                We remain deliberately mid-sized. That choice lets senior partners
                work directly on every matter, keeps our attorneys accessible, and
                preserves the judgment and care that distinguish our firm.
              </p>
              <p>
                {settings.about_short}
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {PILLARS.map(({ Icon, title, text }) => (
              <div key={title} className="card flex gap-5 p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-navy-50 text-navy-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-navy-950">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-20 text-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow-center mb-3 inline-flex items-center gap-2 text-gold-400">Our Commitment</p>
            <h2 className="font-serif text-3xl font-semibold md:text-4xl">
              A promise to every client
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Responsive",
                text: "You will hear from your attorney within one business day — every time.",
              },
              {
                title: "Transparent",
                text: "Clear fee structures, honest assessments, and no surprises in your bill.",
              },
              {
                title: "Committed",
                text: "We prepare every case as though it will go to trial, so you are ready for anything.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-navy-800 bg-navy-900/60 p-6 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-gold-400" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page text-center">
          <SectionHeading
            eyebrow="Next Steps"
            title="Let's discuss your matter"
            description="Schedule a confidential consultation to learn how our attorneys can help."
          />
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/booking" className="btn btn-gold">
              Book a Consultation
            </Link>
            <Link href="/lawyers" className="btn btn-outline">
              Meet the Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

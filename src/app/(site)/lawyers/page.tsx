import type { Metadata } from "next";
import Link from "next/link";
import { getLawyers } from "@/lib/data";
import { PageHeader } from "@/components/site/PageHeader";
import { LawyerCard } from "@/components/site/LawyerCard";

export const metadata: Metadata = {
  title: "Our Lawyers",
  description:
    "Meet the attorneys at Sterling & Associates — experienced advocates in corporate law, criminal defense, family law, real estate, and more.",
};

export default function LawyersPage() {
  const lawyers = getLawyers();

  return (
    <>
      <PageHeader
        eyebrow="Our Team"
        title="Our Lawyers"
        description="A team of experienced advocates committed to rigorous preparation, candid counsel, and outstanding results for every client."
        breadcrumb="Lawyers"
      />
      <section className="py-16">
        <div className="container-page">
          {lawyers.length === 0 ? (
            <p className="py-10 text-center text-navy-500">No lawyers have been added yet.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {lawyers.map((lawyer) => (
                <LawyerCard key={lawyer.id} lawyer={lawyer} />
              ))}
            </div>
          )}

          <div className="mt-16 rounded-lg bg-navy-950 p-8 text-center text-white md:p-12">
            <h2 className="font-serif text-2xl font-semibold md:text-3xl">
              Not sure which attorney is right for you?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-navy-200">
              Tell us about your situation and we will connect you with the lawyer best suited to your needs.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link href="/booking" className="btn btn-gold">
                Book a Consultation
              </Link>
              <Link href="/contact" className="btn btn-outline-light">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

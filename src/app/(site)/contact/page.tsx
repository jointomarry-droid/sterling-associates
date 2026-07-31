import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSettings } from "@/lib/data";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactForm } from "@/components/site/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Sterling & Associates for a confidential consultation. Reach us by phone, email, or through our contact form.",
};

export default function ContactPage() {
  const settings = getSettings();

  const cards = [
    { Icon: MapPin, title: "Visit Us", lines: [settings.site_address] },
    { Icon: Phone, title: "Call Us", lines: [settings.site_phone, "Weekdays 9 AM – 6 PM"] },
    { Icon: Mail, title: "Email Us", lines: [settings.site_email, "Replies within 1 business day"] },
    { Icon: Clock, title: "Office Hours", lines: [settings.hours] },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: settings.site_name,
    telephone: settings.site_phone,
    email: settings.site_email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.site_address,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact the Firm"
        description="We are ready to listen. Reach out by phone, email, or the form below — a member of our team will respond within one business day."
        breadcrumb="Contact"
      />

      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ Icon, title, lines }) => (
              <div key={title} className="card p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy-50 text-navy-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-serif text-lg font-semibold text-navy-950">{title}</h2>
                {lines.map((line) => (
                  <p key={line} className="mt-1 text-sm text-navy-600">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_380px]">
            <div className="card p-6 md:p-8">
              <h2 className="font-serif text-2xl font-semibold text-navy-950">Send a Message</h2>
              <p className="mt-2 mb-6 text-sm text-navy-600">
                Complete the form below and we will be in touch shortly.
              </p>
              <ContactForm />
            </div>

            <aside className="space-y-6">
              <div className="rounded-lg bg-navy-950 p-7 text-white">
                <h2 className="font-serif text-xl font-semibold">
                  Prefer to book a consultation?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-navy-200">
                  Schedule a time with an attorney using our online booking system.
                </p>
                <a href="/booking" className="btn btn-gold mt-5 w-full">
                  Book a Consultation
                </a>
              </div>
              <div className="card p-7">
                <h2 className="font-serif text-lg font-semibold text-navy-950">
                  Confidentiality
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">
                  All information you share is protected by attorney–client privilege
                  and held in strict confidence. Initial consultations are protected
                  from the moment we begin our discussion.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

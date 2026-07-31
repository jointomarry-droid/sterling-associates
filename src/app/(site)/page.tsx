import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Handshake,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getPosts, getPracticeAreas, getSettings, getLawyers, getTestimonials } from "@/lib/data";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PracticeAreaCard } from "@/components/site/PracticeAreaCard";
import { LawyerCard } from "@/components/site/LawyerCard";
import { PostCard } from "@/components/site/PostCard";
import { TestimonialCard } from "@/components/site/TestimonialCard";

const VALUES = [
  {
    Icon: ShieldCheck,
    title: "Confidential & Secure",
    text: "Your information is protected by strict confidentiality and modern data safeguards.",
  },
  {
    Icon: Users,
    title: "Client-First Counsel",
    text: "We listen first, then advise. Every strategy begins with your goals and circumstances.",
  },
  {
    Icon: Award,
    title: "Recognized Excellence",
    text: "Our attorneys are consistently ranked among the leading practitioners in their fields.",
  },
  {
    Icon: Handshake,
    title: "Transparent Fees",
    text: "Clear, written engagement terms and honest guidance on the costs of representation.",
  },
];

export default function HomePage() {
  const settings = getSettings();
  const areas = getPracticeAreas({ featuredOnly: true });
  const lawyers = getLawyers({ featuredOnly: true });
  const posts = getPosts({ limit: 3 });
  const testimonials = getTestimonials();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(217,173,75,0.14),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-navy-700/30 blur-3xl"
        />
        <div className="container-page relative py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5 text-gold-400">{settings.tagline}</p>
            <h1 className="font-serif text-4xl font-semibold leading-[1.1] md:text-6xl">
              {settings.hero_title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
              {settings.hero_subtitle}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/booking" className="btn btn-gold">
                Book a Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/lawyers" className="btn btn-outline-light">
                Meet Our Lawyers
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-3 text-sm text-navy-300">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/50">
                <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wide text-navy-400">
                  Call us anytime
                </p>
                <a href={`tel:${settings.site_phone}`} className="font-semibold text-white hover:text-gold-300">
                  {settings.site_phone}
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="relative h-1.5 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-transparent" />
      </section>

      {/* Stats */}
      <section className="border-b border-navy-100 bg-white">
        <div className="container-page grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {[
            { value: settings.stats_clients, label: "Clients Represented" },
            { value: settings.stats_cases, label: "Cases Resolved" },
            { value: settings.stats_years, label: "Years of Practice" },
            { value: settings.stats_wins, label: "Favorable Outcomes" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-3xl font-semibold text-navy-900 md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-navy-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Practice areas */}
      <section className="py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="What We Do"
            title="Areas of Practice"
            description="From boardroom negotiations to family matters, our attorneys deliver focused expertise across the matters that shape your life and business."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => (
              <PracticeAreaCard key={area.id} area={area} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/practice-areas" className="btn btn-outline">
              View All Practice Areas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="bg-navy-950 py-20 text-white">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3 text-gold-400">About the Firm</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
              A legacy of integrity, built case by case since 1989
            </h2>
            <p className="mt-5 leading-relaxed text-navy-200">{settings.about_short}</p>
            <ul className="mt-7 space-y-3">
              {[
                "Multi-disciplinary team across eight core practice areas",
                "Transparent communication at every stage of representation",
                "A track record measured in decades, not days",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-navy-100">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Link href="/about" className="btn btn-gold">
                Learn More About Us
              </Link>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {VALUES.map(({ Icon, title, text }) => (
              <div key={title} className="rounded-lg border border-navy-800 bg-navy-900/60 p-6">
                <Icon className="h-7 w-7 text-gold-400" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured lawyers */}
      <section className="py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Team"
            title="Meet the Attorneys"
            description="Seasoned advocates who combine deep legal knowledge with genuine care for the people they represent."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lawyers.map((lawyer) => (
              <LawyerCard key={lawyer.id} lawyer={lawyer} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="bg-navy-50 py-20">
          <div className="container-page">
            <SectionHeading
              eyebrow="Client Voices"
              title="What Our Clients Say"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog preview */}
      {posts.length > 0 && (
        <section className="py-20">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                align="left"
                eyebrow="Legal Insights"
                title="From Our Blog"
                description="Practical guidance from our attorneys on the legal questions we hear most."
              />
              <Link href="/blog" className="btn btn-outline">
                View All Articles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(217,173,75,0.12),transparent_55%)]"
        />
        <div className="container-page relative text-center">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Facing a legal matter? Start with a confidential consultation.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-navy-200">
            Tell us about your situation and one of our attorneys will respond within one business day.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/booking" className="btn btn-gold">
              Book a Consultation
            </Link>
            <Link href="/contact" className="btn btn-outline-light">
              Contact the Firm
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

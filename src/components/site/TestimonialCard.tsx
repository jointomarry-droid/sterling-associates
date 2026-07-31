import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/lib/types";
import { Avatar } from "./Avatar";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="card relative flex h-full flex-col p-6">
      <Quote
        className="absolute right-5 top-5 h-8 w-8 text-gold-100"
        aria-hidden="true"
      />
      <div className="mb-4 flex gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-gold-500 text-gold-500"
            aria-hidden="true"
          />
        ))}
      </div>
      <blockquote className="flex-1 text-sm leading-relaxed text-navy-700">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-navy-50 pt-4">
        <Avatar name={testimonial.name} className="h-10 w-10 text-sm" />
        <div>
          <p className="text-sm font-semibold text-navy-950">{testimonial.name}</p>
          <p className="text-xs text-navy-500">{testimonial.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

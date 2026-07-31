import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import type { Post } from "@/lib/types";
import { formatDate, readingTime } from "@/lib/format";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group card flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex h-40 items-end justify-between bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-5">
        <span className="rounded-sm bg-gold-500 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-navy-950">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-4 text-xs text-navy-500">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            {formatDate(post.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            {readingTime(post.content)} min read
          </span>
        </div>
        <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-navy-950 transition-colors group-hover:text-navy-700">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-navy-600">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium text-navy-500">By {post.author}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
            Read more
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

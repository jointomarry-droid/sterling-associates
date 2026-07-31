import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, Eye, User } from "lucide-react";
import { getPostBySlug, getPosts, incrementPostViews } from "@/lib/data";
import { formatDate, readingTime } from "@/lib/format";
import { ContentRenderer } from "@/components/site/ContentRenderer";
import { PostCard } from "@/components/site/PostCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.seoTitle ?? post.title,
    description:
      post.seoDescription ??
      post.excerpt ??
      `Read "${post.title}" from the Sterling & Associates legal blog.`,
    openGraph: {
      type: "article",
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.excerpt,
      publishedTime: post.publishedAt ?? undefined,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || post.status !== "published") notFound();

  incrementPostViews(post.id);
  const related = getPosts({ category: post.category, limit: 3 }).filter(
    (p) => p.id !== post.id
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt ?? undefined,
    author: { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      name: "Sterling & Associates",
    },
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-navy-950 text-white">
        <div className="container-page py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-navy-300">
            <Link href="/" className="transition-colors hover:text-gold-300">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/blog" className="transition-colors hover:text-gold-300">Blog</Link>
            <span className="mx-1.5">/</span>
            <span className="text-gold-300">{post.title}</span>
          </nav>
          <span className="rounded-sm bg-gold-500 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-navy-950">
            {post.category}
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-3xl font-semibold leading-tight md:text-5xl">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-navy-200">
            <span className="inline-flex items-center gap-2">
              <User className="h-4 w-4 text-gold-400" aria-hidden="true" />
              By {post.author}
            </span>
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-gold-400" aria-hidden="true" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-gold-400" aria-hidden="true" />
              {readingTime(post.content)} min read
            </span>
            <span className="inline-flex items-center gap-2">
              <Eye className="h-4 w-4 text-gold-400" aria-hidden="true" />
              {post.views + 1} views
            </span>
          </div>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-gold-600 via-gold-400 to-transparent" />
      </section>

      <article className="py-14">
        <div className="container-page max-w-3xl">
          <p className="mb-8 border-l-4 border-gold-500 pl-5 text-lg font-medium leading-relaxed text-navy-700">
            {post.excerpt}
          </p>
          <ContentRenderer content={post.content} />

          {post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-navy-100 pt-6">
              <span className="text-xs font-semibold uppercase tracking-wide text-navy-500">Tags:</span>
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy-700">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-12 rounded-lg bg-navy-950 p-8 text-center text-white">
            <h2 className="font-serif text-xl font-semibold md:text-2xl">
              Have a question about {post.category.toLowerCase()}?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-navy-200">
              Speak with an attorney in a confidential consultation.
            </p>
            <Link href="/booking" className="btn btn-gold mt-5">
              Book a Consultation
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-navy-100 bg-white py-14">
          <div className="container-page">
            <h2 className="font-serif text-2xl font-semibold text-navy-950">Related Articles</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

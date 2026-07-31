import type { Metadata } from "next";
import Link from "next/link";
import { getPostCategories, getPosts } from "@/lib/data";
import { PageHeader } from "@/components/site/PageHeader";
import { PostCard } from "@/components/site/PostCard";

export const metadata: Metadata = {
  title: "Legal Blog",
  description:
    "Practical legal insights from the attorneys at Sterling & Associates on the questions we hear most.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const categories = getPostCategories();
  const posts = getPosts({ category: category || undefined });

  return (
    <>
      <PageHeader
        eyebrow="Legal Insights"
        title="From Our Blog"
        description="Practical guidance from our attorneys on the legal questions that come up most often."
        breadcrumb="Blog"
      />
      <section className="py-16">
        <div className="container-page">
          {categories.length > 0 && (
            <div className="mb-10 flex flex-wrap gap-2.5">
              <Link
                href="/blog"
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  !category
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-navy-200 bg-white text-navy-700 hover:border-navy-400"
                }`}
              >
                All
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/blog?category=${encodeURIComponent(cat)}`}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                    category === cat
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-navy-200 bg-white text-navy-700 hover:border-navy-400"
                  }`}
                >
                  {cat}
                </Link>
              ))}
            </div>
          )}

          {posts.length === 0 ? (
            <p className="py-10 text-center text-navy-500">
              {category ? "No articles in this category yet." : "No articles published yet."}
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

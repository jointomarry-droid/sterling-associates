import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostById } from "@/lib/data";
import { PostForm } from "@/components/admin/PostForm";

export const metadata: Metadata = {
  title: "Edit Post",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const postId = parseInt(id, 10);
  if (Number.isNaN(postId)) notFound();
  const post = getPostById(postId);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <Link href="/admin/posts" className="text-sm font-medium text-gold-600 hover:underline">
          ← Back to posts
        </Link>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-navy-950">Edit Post</h1>
        <p className="mt-1 text-sm text-navy-600">Update “{post.title}”.</p>
      </div>
      <div className="card p-6 md:p-8">
        <PostForm post={post} />
      </div>
    </div>
  );
}

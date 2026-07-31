import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/data";
import { PageTitle } from "@/components/admin/PageTitle";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EmptyState } from "@/components/admin/EmptyState";
import { deletePostAction } from "@/lib/actions/admin";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog Posts",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function AdminPostsPage() {
  const posts = getPosts({ status: "all" });

  return (
    <div>
      <PageTitle
        title="Blog Posts"
        description="Write, edit, and publish legal articles."
        actionHref="/admin/posts/new"
        actionLabel="New Post"
      />

      {posts.length === 0 ? (
        <EmptyState
          title="No posts yet"
          description="Write your first article for the firm's legal blog."
          actionHref="/admin/posts/new"
          actionLabel="New Post"
        />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-navy-100 bg-navy-50/60 text-xs uppercase tracking-wide text-navy-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Title</th>
                <th className="px-5 py-3 font-semibold">Category</th>
                <th className="px-5 py-3 font-semibold">Published</th>
                <th className="px-5 py-3 font-semibold">Views</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-50">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-navy-50/40">
                  <td className="max-w-xs px-5 py-3">
                    <p className="truncate font-semibold text-navy-900">{post.title}</p>
                    <p className="text-xs text-navy-500">/{post.slug}</p>
                  </td>
                  <td className="px-5 py-3 text-navy-700">{post.category || "—"}</td>
                  <td className="px-5 py-3 text-navy-700">{formatDate(post.publishedAt) || "—"}</td>
                  <td className="px-5 py-3 text-navy-700">{post.views}</td>
                  <td className="px-5 py-3"><StatusBadge status={post.status} /></td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="rounded-md px-2.5 py-1.5 text-sm font-medium text-navy-700 transition-colors hover:bg-navy-50"
                      >
                        View
                      </Link>
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        className="rounded-md px-2.5 py-1.5 text-sm font-medium text-navy-700 transition-colors hover:bg-navy-50"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deletePostAction} id={post.id} label="" message={`Delete "${post.title}"?`} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

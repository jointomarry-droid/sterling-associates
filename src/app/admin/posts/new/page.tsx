import type { Metadata } from "next";
import { PostForm } from "@/components/admin/PostForm";

export const metadata: Metadata = {
  title: "New Post",
  robots: { index: false, follow: false },
};

export default function NewPostPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-2 font-serif text-2xl font-semibold text-navy-950">New Post</h1>
      <p className="mb-8 text-sm text-navy-600">
        Write a new article for the legal blog.
      </p>
      <div className="card p-6 md:p-8">
        <PostForm />
      </div>
    </div>
  );
}

"use client";

import { useActionState } from "react";
import { savePostAction } from "@/lib/actions/admin";
import type { FormState } from "@/lib/actions/shared";
import { emptyState } from "@/lib/actions/shared";
import type { Post } from "@/lib/types";
import { FormAlert } from "@/components/ui/FormAlert";
import { SubmitButton } from "@/components/ui/SubmitButton";

export function PostForm({ post }: { post?: Post | null }) {
  const [state, formAction] = useActionState<FormState, FormData>(
    savePostAction,
    emptyState
  );

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="id" value={post?.id ?? ""} />
      <FormAlert state={state} />

      <div className="field">
        <label htmlFor="title" className="field-label">Title *</label>
        <input id="title" name="title" type="text" required defaultValue={post?.title} className="input" placeholder="Five Questions to Ask Before Signing a Commercial Lease" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="slug" className="field-label">Slug</label>
          <input id="slug" name="slug" type="text" defaultValue={post?.slug} className="input" placeholder="auto-generated from title" />
        </div>
        <div className="field">
          <label htmlFor="category" className="field-label">Category</label>
          <input id="category" name="category" type="text" defaultValue={post?.category} className="input" placeholder="Family Law" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="excerpt" className="field-label">Excerpt</label>
        <textarea id="excerpt" name="excerpt" defaultValue={post?.excerpt} className="textarea min-h-20" placeholder="A short summary shown in article cards and search results." />
      </div>

      <div className="field">
        <label htmlFor="content" className="field-label">Content</label>
        <textarea
          id="content"
          name="content"
          defaultValue={post?.content}
          className="textarea min-h-72 font-mono text-[0.85rem] leading-relaxed"
          placeholder={"Write the article body here.\n\nSeparate paragraphs with a blank line.\nUse **bold** for sub-headings.\nStart lines with '- ' to create bullet lists."}
        />
        <p className="text-xs text-navy-500">
          Formatting: blank line between paragraphs · **bold** for sub-headings · “- “ for bullet lists.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="author" className="field-label">Author</label>
          <input id="author" name="author" type="text" defaultValue={post?.author} className="input" placeholder="Sarah Mitchell" />
        </div>
        <div className="field">
          <label htmlFor="tags" className="field-label">Tags</label>
          <input id="tags" name="tags" type="text" defaultValue={post?.tags.join(", ")} className="input" placeholder="comma, separated, tags" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="cover_image" className="field-label">Cover Image URL</label>
          <input id="cover_image" name="cover_image" type="url" defaultValue={post?.coverImage} className="input" placeholder="https://… (optional)" />
        </div>
        <div className="field">
          <label htmlFor="status" className="field-label">Status</label>
          <select id="status" name="status" className="select" defaultValue={post?.status ?? "draft"}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>

      <div className="rounded-md border border-navy-100 bg-navy-50/60 p-5">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-navy-500">SEO</p>
        <div className="space-y-4">
          <div className="field">
            <label htmlFor="seo_title" className="field-label">Meta Title</label>
            <input id="seo_title" name="seo_title" type="text" defaultValue={post?.seoTitle ?? ""} className="input" placeholder="Optional — defaults to the article title" />
          </div>
          <div className="field">
            <label htmlFor="seo_description" className="field-label">Meta Description</label>
            <textarea id="seo_description" name="seo_description" defaultValue={post?.seoDescription ?? ""} className="textarea min-h-16" placeholder="Optional — defaults to the excerpt" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-navy-100 pt-5">
        <a href="/admin/posts" className="btn btn-outline">Cancel</a>
        <SubmitButton className="btn btn-navy">Save Post</SubmitButton>
      </div>
    </form>
  );
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  deleteRow,
  getPostById,
  slugExists,
  updateBookingStatus,
  updateContactStatus,
} from "@/lib/data";
import { slugify } from "@/lib/format";
import type { FormState } from "./shared";
import { optionalInt, optionalString, required } from "./shared";

const revalidateAll = () => {
  revalidatePath("/", "layout");
};

function ensureUniqueSlug(table: "posts" | "lawyers" | "practice_areas", slug: string, excludeId?: number) {
  if (slugExists(table, slug, excludeId)) {
    throw new Error("This slug is already in use. Please choose a different one.");
  }
}

// ---------- Practice Areas ----------

export async function savePracticeAreaAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    await requireAdmin();
    const id = optionalInt(formData.get("id"));
    const name = required(formData.get("name"), "Name");
    const slugInput = optionalString(formData.get("slug"));
    const slug = slugInput ? slugify(slugInput) : slugify(name);
    ensureUniqueSlug("practice_areas", slug, id || undefined);
    const summary = optionalString(formData.get("summary"));
    const content = optionalString(formData.get("content"));
    const icon = optionalString(formData.get("icon")) || "scale";
    const featured = formData.get("featured") === "on" ? 1 : 0;
    const sortOrder = optionalInt(formData.get("sort_order"), 1);

    if (id) {
      db.prepare(
        `UPDATE practice_areas
         SET name = ?, slug = ?, summary = ?, content = ?, icon = ?, featured = ?, sort_order = ?, updated_at = datetime('now')
         WHERE id = ?`
      ).run(name, slug, summary, content, icon, featured, sortOrder, id);
    } else {
      db.prepare(
        `INSERT INTO practice_areas (name, slug, summary, content, icon, featured, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      ).run(name, slug, summary, content, icon, featured, sortOrder);
    }
    revalidateAll();
    redirect("/admin/practice-areas");
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to save practice area." };
  }
}

export async function deletePracticeAreaAction(formData: FormData) {
  await requireAdmin();
  const id = optionalInt(formData.get("id"));
  if (id) {
    db.prepare(
      "UPDATE bookings SET practice_area_id = NULL WHERE practice_area_id = ?"
    ).run(id);
    db.prepare(
      "UPDATE lawyers SET practice_area_ids = replace(practice_area_ids, ?, '') WHERE instr(practice_area_ids, ?) > 0"
    ).run(`${id}`, `${id}`);
    deleteRow("practice_areas", id);
  }
  revalidateAll();
  redirect("/admin/practice-areas");
}

// ---------- Lawyers ----------

export async function saveLawyerAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    await requireAdmin();
    const id = optionalInt(formData.get("id"));
    const name = required(formData.get("name"), "Name");
    const slugInput = optionalString(formData.get("slug"));
    const slug = slugInput ? slugify(slugInput) : slugify(name);
    ensureUniqueSlug("lawyers", slug, id || undefined);

    const title = optionalString(formData.get("title"));
    const bio = optionalString(formData.get("bio"));
    const photo = optionalString(formData.get("photo"));
    const email = optionalString(formData.get("email"));
    const phone = optionalString(formData.get("phone"));
    const barNumber = optionalString(formData.get("bar_number"));
    const education = optionalString(formData.get("education"));
    const experienceYears = optionalInt(formData.get("experience_years"));
    const languages = optionalString(formData.get("languages"));
    const practiceAreaIds = formData.getAll("practice_area_ids").map(String);
    const featured = formData.get("featured") === "on" ? 1 : 0;
    const sortOrder = optionalInt(formData.get("sort_order"), 1);

    if (id) {
      db.prepare(
        `UPDATE lawyers
         SET name = ?, slug = ?, title = ?, bio = ?, photo = ?, email = ?, phone = ?, bar_number = ?,
             education = ?, experience_years = ?, languages = ?, practice_area_ids = ?, featured = ?, sort_order = ?, updated_at = datetime('now')
         WHERE id = ?`
      ).run(
        name, slug, title, bio, photo, email, phone, barNumber, education,
        experienceYears, languages, practiceAreaIds.join(","), featured, sortOrder, id
      );
    } else {
      db.prepare(
        `INSERT INTO lawyers (name, slug, title, bio, photo, email, phone, bar_number, education, experience_years, languages, practice_area_ids, featured, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        name, slug, title, bio, photo, email, phone, barNumber, education,
        experienceYears, languages, practiceAreaIds.join(","), featured, sortOrder
      );
    }
    revalidateAll();
    redirect("/admin/lawyers");
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to save lawyer." };
  }
}

export async function deleteLawyerAction(formData: FormData) {
  await requireAdmin();
  const id = optionalInt(formData.get("id"));
  if (id) {
    db.prepare("UPDATE bookings SET lawyer_id = NULL WHERE lawyer_id = ?").run(id);
    deleteRow("lawyers", id);
  }
  revalidateAll();
  redirect("/admin/lawyers");
}

// ---------- Posts ----------

export async function savePostAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    await requireAdmin();
    const id = optionalInt(formData.get("id"));
    const title = required(formData.get("title"), "Title");
    const slugInput = optionalString(formData.get("slug"));
    const slug = slugInput ? slugify(slugInput) : slugify(title);
    ensureUniqueSlug("posts", slug, id || undefined);

    const excerpt = optionalString(formData.get("excerpt"));
    const content = optionalString(formData.get("content"));
    const coverImage = optionalString(formData.get("cover_image"));
    const author = optionalString(formData.get("author"));
    const category = optionalString(formData.get("category"));
    const tags = optionalString(formData.get("tags"));
    const status = optionalString(formData.get("status")) === "published" ? "published" : "draft";
    const seoTitle = optionalString(formData.get("seo_title"));
    const seoDescription = optionalString(formData.get("seo_description"));

    if (id) {
      const existing = getPostById(id);
      const wasPublished = existing?.status === "published";
      const publishedAt =
        status === "published" && !wasPublished
          ? new Date().toISOString()
          : existing?.publishedAt ?? null;
      db.prepare(
        `UPDATE posts
         SET title = ?, slug = ?, excerpt = ?, content = ?, cover_image = ?, author = ?, category = ?,
             tags = ?, status = ?, published_at = ?, seo_title = ?, seo_description = ?, updated_at = datetime('now')
         WHERE id = ?`
      ).run(
        title, slug, excerpt, content, coverImage, author, category,
        tags, status, publishedAt, seoTitle || null, seoDescription || null, id
      );
    } else {
      db.prepare(
        `INSERT INTO posts (title, slug, excerpt, content, cover_image, author, category, tags, status, published_at, seo_title, seo_description)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        title, slug, excerpt, content, coverImage, author, category,
        tags, status,
        status === "published" ? new Date().toISOString() : null,
        seoTitle || null,
        seoDescription || null
      );
    }
    revalidateAll();
    redirect("/admin/posts");
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to save post." };
  }
}

export async function deletePostAction(formData: FormData) {
  await requireAdmin();
  const id = optionalInt(formData.get("id"));
  if (id) deleteRow("posts", id);
  revalidateAll();
  redirect("/admin/posts");
}

// ---------- Bookings ----------

export async function setBookingStatusAction(formData: FormData) {
  await requireAdmin();
  const id = optionalInt(formData.get("id"));
  const status = String(formData.get("status") ?? "");
  const allowed = ["pending", "confirmed", "completed", "cancelled"];
  if (id && allowed.includes(status)) {
    updateBookingStatus(id, status as "pending" | "confirmed" | "completed" | "cancelled");
  }
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

export async function deleteBookingAction(formData: FormData) {
  await requireAdmin();
  const id = optionalInt(formData.get("id"));
  if (id) db.prepare("DELETE FROM bookings WHERE id = ?").run(id);
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

// ---------- Contacts ----------

export async function setContactStatusAction(formData: FormData) {
  await requireAdmin();
  const id = optionalInt(formData.get("id"));
  const status = String(formData.get("status") ?? "");
  const allowed = ["new", "read", "archived"];
  if (id && allowed.includes(status)) {
    updateContactStatus(id, status as "new" | "read" | "archived");
  }
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

export async function deleteContactAction(formData: FormData) {
  await requireAdmin();
  const id = optionalInt(formData.get("id"));
  if (id) db.prepare("DELETE FROM contacts WHERE id = ?").run(id);
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

// ---------- Settings ----------

export async function updateSettingsAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    await requireAdmin();
    const keys = [
      "site_name",
      "tagline",
      "site_email",
      "site_phone",
      "site_address",
      "hours",
      "hero_title",
      "hero_subtitle",
      "about_short",
      "stats_clients",
      "stats_cases",
      "stats_years",
      "stats_wins",
      "linkedin_url",
      "twitter_url",
      "facebook_url",
      "instagram_url",
    ];
    for (const key of keys) {
      const value = optionalString(formData.get(key));
      db.prepare(
        `INSERT INTO settings (key, value) VALUES (?, ?)
         ON CONFLICT(key) DO UPDATE SET value = excluded.value`
      ).run(key, value);
    }

    const password = optionalString(formData.get("new_password"));
    const confirm = optionalString(formData.get("confirm_password"));
    if (password || confirm) {
      if (password !== confirm) {
        return { error: "Passwords do not match." };
      }
      if (password.length < 8) {
        return { error: "Password must be at least 8 characters." };
      }
      const { hashPassword } = await import("@/lib/auth");
      const user = await requireAdmin();
      db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(
        hashPassword(password),
        user.id
      );
    }

    revalidateAll();
    return { success: "Settings saved successfully." };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to save settings." };
  }
}

// ---------- Testimonials ----------

export async function saveTestimonialAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    await requireAdmin();
    const id = optionalInt(formData.get("id"));
    const name = required(formData.get("name"), "Name");
    const role = optionalString(formData.get("role"));
    const quote = required(formData.get("quote"), "Quote");
    const rating = Math.min(5, Math.max(1, optionalInt(formData.get("rating"), 5)));

    if (id) {
      db.prepare("UPDATE testimonials SET name = ?, role = ?, quote = ?, rating = ? WHERE id = ?").run(
        name, role, quote, rating, id
      );
    } else {
      db.prepare("INSERT INTO testimonials (name, role, quote, rating) VALUES (?, ?, ?, ?)").run(
        name, role, quote, rating
      );
    }
    revalidateAll();
    redirect("/admin/testimonials");
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Failed to save testimonial." };
  }
}

export async function deleteTestimonialAction(formData: FormData) {
  await requireAdmin();
  const id = optionalInt(formData.get("id"));
  if (id) deleteRow("testimonials", id);
  revalidateAll();
  redirect("/admin/testimonials");
}

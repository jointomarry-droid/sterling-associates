import { db } from "./db";
import type { Booking, Contact, Lawyer, Post, PracticeArea, Testimonial, Row } from "./types";

const toBool = (n: number | unknown) => (n === 1 || n === true);

export function getSettings(): Record<string, string> {
  const rows = db.prepare("SELECT key, value FROM settings").all() as Row[];
  const settings: Record<string, string> = {};
  for (const row of rows) {
    settings[row.key as string] = (row.value as string) ?? "";
  }
  return settings;
}

export function getSetting(key: string, fallback = ""): string {
  const row = db.prepare("SELECT value FROM settings WHERE key = ?").get(key) as
    | Row
    | undefined;
  return (row?.value as string) ?? fallback;
}

export function setSetting(key: string, value: string) {
  db.prepare(
    `INSERT INTO settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`
  ).run(key, value);
}

function mapPracticeArea(row: Row): PracticeArea {
  return {
    id: row.id as number,
    name: row.name as string,
    slug: row.slug as string,
    summary: (row.summary as string) ?? "",
    content: (row.content as string) ?? "",
    icon: (row.icon as string) ?? "scale",
    featured: toBool(row.featured),
    sortOrder: row.sort_order as number,
  };
}

export function getPracticeAreas(opts?: { featuredOnly?: boolean }): PracticeArea[] {
  const featuredOnly = opts?.featuredOnly ? "WHERE featured = 1" : "";
  const rows = db
    .prepare(`SELECT * FROM practice_areas ${featuredOnly} ORDER BY sort_order ASC, id ASC`)
    .all() as Row[];
  return rows.map(mapPracticeArea);
}

export function getPracticeAreaBySlug(slug: string): PracticeArea | null {
  const row = db.prepare("SELECT * FROM practice_areas WHERE slug = ?").get(slug) as Row | undefined;
  return row ? mapPracticeArea(row) : null;
}

export function getPracticeAreaById(id: number | null): PracticeArea | null {
  if (!id) return null;
  const row = db.prepare("SELECT * FROM practice_areas WHERE id = ?").get(id) as Row | undefined;
  return row ? mapPracticeArea(row) : null;
}

function mapLawyer(row: Row): Lawyer {
  return {
    id: row.id as number,
    name: row.name as string,
    slug: row.slug as string,
    title: (row.title as string) ?? "",
    bio: (row.bio as string) ?? "",
    photo: (row.photo as string) ?? "",
    email: (row.email as string) ?? "",
    phone: (row.phone as string) ?? "",
    barNumber: (row.bar_number as string) ?? "",
    education: (row.education as string) ?? "",
    experienceYears: row.experience_years as number,
    languages: ((row.languages as string) ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    practiceAreaIds: ((row.practice_area_ids as string) ?? "")
      .split(",")
      .map((s) => parseInt(s, 10))
      .filter((n) => !Number.isNaN(n)),
    featured: toBool(row.featured),
    sortOrder: row.sort_order as number,
  };
}

export function getLawyers(opts?: { featuredOnly?: boolean }): Lawyer[] {
  const featuredOnly = opts?.featuredOnly ? "WHERE featured = 1" : "";
  const rows = db
    .prepare(`SELECT * FROM lawyers ${featuredOnly} ORDER BY sort_order ASC, id ASC`)
    .all() as Row[];
  return rows.map(mapLawyer);
}

export function getLawyerBySlug(slug: string): Lawyer | null {
  const row = db.prepare("SELECT * FROM lawyers WHERE slug = ?").get(slug) as Row | undefined;
  return row ? mapLawyer(row) : null;
}

export function getLawyerById(id: number | null): Lawyer | null {
  if (!id) return null;
  const row = db.prepare("SELECT * FROM lawyers WHERE id = ?").get(id) as Row | undefined;
  return row ? mapLawyer(row) : null;
}

export function getAreasForLawyer(lawyer: Lawyer): PracticeArea[] {
  if (lawyer.practiceAreaIds.length === 0) return [];
  const placeholders = lawyer.practiceAreaIds.map(() => "?").join(",");
  const rows = db
    .prepare(`SELECT * FROM practice_areas WHERE id IN (${placeholders}) ORDER BY sort_order ASC`)
    .all(...lawyer.practiceAreaIds) as Row[];
  return rows.map(mapPracticeArea);
}

function mapPost(row: Row): Post {
  return {
    id: row.id as number,
    title: row.title as string,
    slug: row.slug as string,
    excerpt: (row.excerpt as string) ?? "",
    content: (row.content as string) ?? "",
    coverImage: (row.cover_image as string) ?? "",
    author: (row.author as string) ?? "",
    category: (row.category as string) ?? "",
    tags: ((row.tags as string) ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    status: (row.status as Post["status"]) ?? "draft",
    publishedAt: (row.published_at as string) ?? null,
    views: row.views as number,
    seoTitle: (row.seo_title as string) ?? null,
    seoDescription: (row.seo_description as string) ?? null,
  };
}

export function getPosts(opts?: {
  status?: "published" | "draft" | "all";
  limit?: number;
  category?: string;
}): Post[] {
  const status = opts?.status ?? "published";
  const conditions: string[] = [];
  const params: unknown[] = [];
  if (status !== "all") {
    conditions.push("status = ?");
    params.push(status);
  }
  if (opts?.category) {
    conditions.push("category = ?");
    params.push(opts.category);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const limit = opts?.limit ? `LIMIT ${opts.limit}` : "";
  const rows = db
    .prepare(`SELECT * FROM posts ${where} ORDER BY COALESCE(published_at, created_at) DESC ${limit}`)
    .all(...params) as Row[];
  return rows.map(mapPost);
}

export function getPostBySlug(slug: string): Post | null {
  const row = db.prepare("SELECT * FROM posts WHERE slug = ?").get(slug) as Row | undefined;
  return row ? mapPost(row) : null;
}

export function getPostById(id: number): Post | null {
  const row = db.prepare("SELECT * FROM posts WHERE id = ?").get(id) as Row | undefined;
  return row ? mapPost(row) : null;
}

export function incrementPostViews(id: number) {
  db.prepare("UPDATE posts SET views = views + 1 WHERE id = ?").run(id);
}

export function getPostCategories(): string[] {
  const rows = db
    .prepare("SELECT DISTINCT category FROM posts WHERE category != '' AND status = 'published' ORDER BY category")
    .all() as Row[];
  return rows.map((r) => r.category as string);
}

export function getTestimonials(): Testimonial[] {
  const rows = db.prepare("SELECT * FROM testimonials ORDER BY id ASC").all() as Row[];
  return rows.map((row) => ({
    id: row.id as number,
    name: row.name as string,
    role: (row.role as string) ?? "",
    quote: row.quote as string,
    rating: row.rating as number,
  }));
}

export function getTestimonialById(id: number): Testimonial | null {
  const row = db.prepare("SELECT * FROM testimonials WHERE id = ?").get(id) as Row | undefined;
  return row
    ? { id: row.id as number, name: row.name as string, role: (row.role as string) ?? "", quote: row.quote as string, rating: row.rating as number }
    : null;
}

function mapBooking(row: Row): Booking {
  return {
    id: row.id as number,
    name: row.name as string,
    email: row.email as string,
    phone: (row.phone as string) ?? "",
    lawyerId: row.lawyer_id as number | null,
    lawyerName: (row.lawyer_name as string) ?? null,
    practiceAreaId: row.practice_area_id as number | null,
    practiceAreaName: (row.practice_area_name as string) ?? null,
    date: row.date as string,
    timeSlot: row.time_slot as string,
    message: (row.message as string) ?? "",
    status: row.status as Booking["status"],
    createdAt: row.created_at as string,
  };
}

const BOOKING_SELECT = `
SELECT b.*, l.name AS lawyer_name, p.name AS practice_area_name
FROM bookings b
LEFT JOIN lawyers l ON l.id = b.lawyer_id
LEFT JOIN practice_areas p ON p.id = b.practice_area_id
`;

export function getBookings(): Booking[] {
  const rows = db.prepare(`${BOOKING_SELECT} ORDER BY b.date DESC, b.time_slot DESC`).all() as Row[];
  return rows.map(mapBooking);
}

export function getBookingById(id: number): Booking | null {
  const row = db.prepare(`${BOOKING_SELECT} WHERE b.id = ?`).get(id) as Row | undefined;
  return row ? mapBooking(row) : null;
}

export function createBooking(input: {
  name: string;
  email: string;
  phone: string;
  lawyerId: number | null;
  practiceAreaId: number | null;
  date: string;
  timeSlot: string;
  message: string;
}): number {
  const result = db
    .prepare(
      `INSERT INTO bookings (name, email, phone, lawyer_id, practice_area_id, date, time_slot, message)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.name,
      input.email,
      input.phone,
      input.lawyerId,
      input.practiceAreaId,
      input.date,
      input.timeSlot,
      input.message
    );
  return Number(result.lastInsertRowid);
}

export function updateBookingStatus(id: number, status: Booking["status"]) {
  db.prepare("UPDATE bookings SET status = ? WHERE id = ?").run(status, id);
}

function mapContact(row: Row): Contact {
  return {
    id: row.id as number,
    name: row.name as string,
    email: row.email as string,
    phone: (row.phone as string) ?? "",
    subject: (row.subject as string) ?? "",
    message: row.message as string,
    status: row.status as Contact["status"],
    createdAt: row.created_at as string,
  };
}

export function getContacts(): Contact[] {
  const rows = db
    .prepare("SELECT * FROM contacts ORDER BY CASE status WHEN 'new' THEN 0 ELSE 1 END, created_at DESC")
    .all() as Row[];
  return rows.map(mapContact);
}

export function getContactById(id: number): Contact | null {
  const row = db.prepare("SELECT * FROM contacts WHERE id = ?").get(id) as Row | undefined;
  return row ? mapContact(row) : null;
}

export function createContact(input: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): number {
  const result = db
    .prepare("INSERT INTO contacts (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)")
    .run(input.name, input.email, input.phone, input.subject, input.message);
  return Number(result.lastInsertRowid);
}

export function updateContactStatus(id: number, status: Contact["status"]) {
  db.prepare("UPDATE contacts SET status = ? WHERE id = ?").run(status, id);
}

export function getDashboardStats() {
  const lawyers = (db.prepare("SELECT COUNT(*) AS c FROM lawyers").get() as Row).c as number;
  const areas = (db.prepare("SELECT COUNT(*) AS c FROM practice_areas").get() as Row).c as number;
  const posts = (db.prepare("SELECT COUNT(*) AS c FROM posts WHERE status = 'published'").get() as Row).c as number;
  const bookings = (db.prepare("SELECT COUNT(*) AS c FROM bookings").get() as Row).c as number;
  const pendingBookings = (db.prepare("SELECT COUNT(*) AS c FROM bookings WHERE status = 'pending'").get() as Row).c as number;
  const messages = (db.prepare("SELECT COUNT(*) AS c FROM contacts").get() as Row).c as number;
  const newMessages = (db.prepare("SELECT COUNT(*) AS c FROM contacts WHERE status = 'new'").get() as Row).c as number;
  const totalViews = (db.prepare("SELECT COALESCE(SUM(views), 0) AS c FROM posts").get() as Row).c as number;
  const recentBookings = getBookings().slice(0, 6);
  const recentContacts = getContacts().slice(0, 6);
  return {
    lawyers,
    areas,
    posts,
    bookings,
    pendingBookings,
    messages,
    newMessages,
    totalViews,
    recentBookings,
    recentContacts,
  };
}

export function slugExists(table: "posts" | "lawyers" | "practice_areas", slug: string, excludeId?: number): boolean {
  const row = db
    .prepare(`SELECT id FROM ${table} WHERE slug = ? AND id != ?`)
    .get(slug, excludeId ?? 0) as Row | undefined;
  return Boolean(row);
}

export function deleteRow(table: "posts" | "lawyers" | "practice_areas" | "testimonials", id: number) {
  db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id);
}

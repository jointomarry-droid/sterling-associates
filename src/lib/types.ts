export interface PracticeArea {
  id: number;
  name: string;
  slug: string;
  summary: string;
  content: string;
  icon: string;
  featured: boolean;
  sortOrder: number;
}

export interface Lawyer {
  id: number;
  name: string;
  slug: string;
  title: string;
  bio: string;
  photo: string;
  email: string;
  phone: string;
  barNumber: string;
  education: string;
  experienceYears: number;
  languages: string[];
  practiceAreaIds: number[];
  featured: boolean;
  sortOrder: number;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  category: string;
  tags: string[];
  status: "draft" | "published";
  publishedAt: string | null;
  views: number;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface Booking {
  id: number;
  name: string;
  email: string;
  phone: string;
  lawyerId: number | null;
  lawyerName: string | null;
  practiceAreaId: number | null;
  practiceAreaName: string | null;
  date: string;
  timeSlot: string;
  message: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
}

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: "new" | "read" | "archived";
  createdAt: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export type Row = Record<string, unknown>;

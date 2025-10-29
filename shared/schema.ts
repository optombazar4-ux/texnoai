import { z } from "zod";

// Portfolio Item Schema
export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  features?: string[];
  demoUrl?: string;
  createdAt?: string;
}

export const insertPortfolioSchema = z.object({
  title: z.string().min(1, "Sarlavha majburiy"),
  description: z.string().min(1, "Tavsif majburiy"),
  imageUrl: z.string().url("To'g'ri URL kiriting"),
  tags: z.array(z.string()).min(1, "Kamida bitta tag qo'shing"),
  features: z.array(z.string()).optional(),
  demoUrl: z.string().url("To'g'ri URL kiriting").optional().or(z.literal("")),
});

export type InsertPortfolio = z.infer<typeof insertPortfolioSchema>;

// Blog Post Schema
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  date: string;
  readTime?: string;
  tags?: string[];
}

export const insertBlogSchema = z.object({
  title: z.string().min(1, "Sarlavha majburiy"),
  excerpt: z.string().min(1, "Qisqacha tavsif majburiy"),
  content: z.string().min(1, "Kontent majburiy"),
  imageUrl: z.string().url("To'g'ri URL kiriting"),
  tags: z.array(z.string()).optional(),
});

export type InsertBlog = z.infer<typeof insertBlogSchema>;

// News Article Schema
export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  publishedAt: string;
}

// Testimonial Schema
export interface Testimonial {
  id: string;
  name: string;
  company: string;
  position: string;
  rating: number;
  review: string;
  avatarUrl?: string;
}

// Admin User Schema
export interface AdminUser {
  id: string;
  username: string;
  password: string;
  role: "admin" | "editor";
}

export const loginSchema = z.object({
  username: z.string().min(1, "Foydalanuvchi nomi majburiy"),
  password: z.string().min(1, "Parol majburiy"),
});

export type LoginCredentials = z.infer<typeof loginSchema>;

// Contact Form Schema
export const contactFormSchema = z.object({
  name: z.string().min(2, "Ism kamida 2 ta belgidan iborat bo'lishi kerak"),
  email: z.string().email("To'g'ri email kiriting"),
  message: z.string().min(10, "Xabar kamida 10 ta belgidan iborat bo'lishi kerak"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// AI Demo Types
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AIRecommendation {
  type: "portfolio" | "blog";
  item: PortfolioItem | BlogPost;
  reason: string;
}

// Session Schema
export interface AdminSession {
  userId: string;
  username: string;
  role: "admin" | "editor";
  expiresAt: number;
}

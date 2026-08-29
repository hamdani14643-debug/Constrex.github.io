import {
  pgTable,
  serial,
  text,
  varchar,
  timestamp,
  integer,
  boolean,
  jsonb,
  numeric,
} from "drizzle-orm/pg-core";

/* ============================================================
   CONSTREX DATA MODEL
   Lead management, quotation & BOQ pipeline, vendor + tender
   portals, careers, newsletter and CMS.
   ============================================================ */

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull(),
  name: varchar("name", { length: 180 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  city: varchar("city", { length: 120 }),
  company: varchar("company", { length: 180 }),
  service: varchar("service", { length: 160 }),
  segment: varchar("segment", { length: 80 }),
  plotSize: varchar("plot_size", { length: 80 }),
  budget: varchar("budget", { length: 80 }),
  message: text("message"),
  source: varchar("source", { length: 80 }).default("website"),
  status: varchar("status", { length: 40 }).notNull().default("new"),
  score: integer("score").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const quotations = pgTable("quotations", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull(),
  name: varchar("name", { length: 180 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  scope: varchar("scope", { length: 160 }).notNull(),
  coveredArea: numeric("covered_area", { precision: 12, scale: 2 }),
  specification: varchar("specification", { length: 60 }),
  city: varchar("city", { length: 120 }),
  estimateLow: integer("estimate_low"),
  estimateHigh: integer("estimate_high"),
  estimateRate: integer("estimate_rate"),
  notes: text("notes"),
  status: varchar("status", { length: 40 }).notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const boqRequests = pgTable("boq_requests", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull(),
  name: varchar("name", { length: 180 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  projectName: varchar("project_name", { length: 200 }),
  city: varchar("city", { length: 120 }),
  documentType: varchar("document_type", { length: 120 }),
  hasDrawings: boolean("has_drawings").notNull().default(false),
  details: text("details"),
  status: varchar("status", { length: 40 }).notNull().default("received"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 200 }).notNull().unique(),
  interest: varchar("interest", { length: 120 }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const jobApplications = pgTable("job_applications", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull(),
  name: varchar("name", { length: 180 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  role: varchar("role", { length: 180 }).notNull(),
  experienceYears: integer("experience_years"),
  location: varchar("location", { length: 140 }),
  portfolioUrl: varchar("portfolio_url", { length: 300 }),
  note: text("note"),
  status: varchar("status", { length: 40 }).notNull().default("review"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const vendorApplications = pgTable("vendor_applications", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull(),
  company: varchar("company", { length: 200 }).notNull(),
  contactName: varchar("contact_name", { length: 180 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  category: varchar("category", { length: 160 }).notNull(),
  city: varchar("city", { length: 120 }),
  ntn: varchar("ntn", { length: 80 }),
  capacity: text("capacity"),
  status: varchar("status", { length: 40 }).notNull().default("screening"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const tenderSubmissions = pgTable("tender_submissions", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 32 }).notNull(),
  company: varchar("company", { length: 200 }).notNull(),
  contactName: varchar("contact_name", { length: 180 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  tenderRef: varchar("tender_ref", { length: 120 }).notNull(),
  bidValue: numeric("bid_value", { precision: 16, scale: 2 }),
  message: text("message"),
  status: varchar("status", { length: 40 }).notNull().default("submitted"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  title: varchar("title", { length: 240 }).notNull(),
  category: varchar("category", { length: 120 }).notNull(),
  excerpt: text("excerpt").notNull(),
  body: text("body").notNull(),
  readMinutes: integer("read_minutes").notNull().default(6),
  author: varchar("author", { length: 160 }).notNull(),
  cover: varchar("cover", { length: 300 }),
  featured: boolean("featured").notNull().default(false),
  published: boolean("published").notNull().default(true),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
});

export const assistantThreads = pgTable("assistant_threads", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 80 }).notNull(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  intent: varchar("intent", { length: 80 }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const projectRecords = pgTable("project_records", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 40 }).notNull().unique(),
  name: varchar("name", { length: 200 }).notNull(),
  client: varchar("client", { length: 200 }),
  segment: varchar("segment", { length: 100 }),
  city: varchar("city", { length: 120 }),
  progress: integer("progress").notNull().default(0),
  stage: varchar("stage", { length: 120 }),
  status: varchar("status", { length: 40 }).notNull().default("active"),
  budgetUtilised: integer("budget_utilised").notNull().default(0),
  budgetTotal: integer("budget_total").notNull().default(0),
  milestones: jsonb("milestones").$type<{ label: string; date: string; done: boolean }[]>(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const siteVisits = pgTable("site_visits", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 40 }).notNull(),
  scheduledFor: timestamp("scheduled_for", { withTimezone: true }).notNull(),
  inspector: varchar("inspector", { length: 160 }).notNull(),
  findings: text("findings"),
  safety: varchar("safety", { length: 60 }).notNull().default("pass"),
});

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
export type Quotation = typeof quotations.$inferSelect;
export type BoqRequest = typeof boqRequests.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type ProjectRecord = typeof projectRecords.$inferSelect;

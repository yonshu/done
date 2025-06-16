import {
  varchar,
  uuid,
  text,
  pgTable,
  date,
  pgEnum,
  timestamp,
} from "drizzle-orm/pg-core";

// export const STATUS_ENUM = pgEnum("status", [
//   "PENDING",
//   "APPROVED",
//   "REJECTED",
// ]);

export const ROLE_ENUM = pgEnum("role", ["USER", "ADMIN"]);

export const users = pgTable("users", {
  id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  // status: STATUS_ENUM("status").default("PENDING"),
  role: ROLE_ENUM("role").default("USER"),
  lastActivityDate: date("last_activity_date").defaultNow(),
  createdAt: timestamp("created_at", {
    withTimezone: true,
  }).defaultNow(),
});

export const locations = pgTable("locations", {
  id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
  city: uuid("city").notNull().references(() => cities.id), // cities tablosuyla ilişkilendirildi
  title: varchar("title", { length: 255 }).notNull(),
  madeBy: varchar("made_by", { length: 255 }).notNull(),
  architectural: varchar("architectural", { length: 255 }).notNull(),
  yearOfProd: varchar("yearOfProd", { length: 255 }).notNull(),
  architecturalStyle: varchar("architectural_style", { length: 255 }).notNull(),
  originalUse: varchar("original_use", { length: 255 }).notNull(),
  todaysUse: varchar("todays_use", { length: 255 }).notNull(),
  imageUrl: text("image_url").notNull(),
  additionalImages: text("additional_images").array().default([]),
  description: text("description").notNull(),
  detailed: text("detailed"),
  source: text("source").array().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const cities = pgTable("cities", {
  id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
  name: varchar("name", { length: 15 }).notNull(),
});
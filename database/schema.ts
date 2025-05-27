import {
  varchar,
  uuid,
  text,
  pgTable,
  date,
  pgEnum,
  timestamp,
} from "drizzle-orm/pg-core";

export const STATUS_ENUM = pgEnum("status", [
  "PENDING",
  "APPROVED",
  "REJECTED",
]);
export const ROLE_ENUM = pgEnum("role", ["USER", "ADMIN"]);

export const users = pgTable("users", {
  id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  status: STATUS_ENUM("status").default("PENDING"),
  role: ROLE_ENUM("role").default("USER"),
  lastActivityDate: date("last_activity_date").defaultNow(),
  createdAt: timestamp("created_at", {
    withTimezone: true,
  }).defaultNow(),
});

export const locations = pgTable("locations", {
  id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  madeBy: varchar("made_by", { length: 255 }).notNull(),
  architectural: varchar("architectural", { length: 255 }).notNull(),
  yearOfProd: varchar("yearOfProd", { length: 255 }).notNull(),
  architecturalStyle: varchar("architectural_style", { length: 255 }).notNull(),
  originalUSe: varchar("original_use", { length: 255 }).notNull(),
  todaysUse: varchar("todays_use", { length: 255 }).notNull(),
  imageUrl: text("image_url").notNull(),
  description: text("description").notNull(),
  detailed: text("detailed"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const visitedLocations = pgTable("visited_locations", {
  id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull(),
  locationId: uuid("location_id")
    .references(() => locations.id)
    .notNull(),
  visitedDate: timestamp("visited_date", { withTimezone: true })
    .defaultNow()
    .notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

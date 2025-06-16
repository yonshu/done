import { pgTable, unique, uuid, varchar, text, date, timestamp, foreignKey, pgEnum } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const role = pgEnum("role", ['USER', 'ADMIN'])
export const status = pgEnum("status", ['PENDING', 'APPROVED', 'REJECTED'])


export const users = pgTable("users", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	fullName: varchar("full_name", { length: 255 }).notNull(),
	email: text().notNull(),
	password: text().notNull(),
	lastActivityDate: date("last_activity_date").defaultNow(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow(),
	role: role().default('USER'),
}, (table) => [
	unique("users_email_unique").on(table.email),
]);

export const cities = pgTable("cities", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	name: varchar({ length: 15 }).notNull(),
});

export const locations = pgTable("locations", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	title: varchar({ length: 255 }).notNull(),
	madeBy: varchar("made_by", { length: 255 }).notNull(),
	architectural: varchar({ length: 255 }).notNull(),
	yearOfProd: varchar({ length: 255 }).notNull(),
	architecturalStyle: varchar("architectural_style", { length: 255 }).notNull(),
	originalUse: varchar("original_use", { length: 255 }).notNull(),
	todaysUse: varchar("todays_use", { length: 255 }).notNull(),
	imageUrl: text("image_url").notNull(),
	description: text().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow(),
	detailed: text(),
	additionalImages: text("additional_images").array().default([""]),
	city: uuid().notNull(),
	source: text().array().default([""]),
}, (table) => [
	foreignKey({
			columns: [table.city],
			foreignColumns: [cities.id],
			name: "locations_city_cities_id_fk"
		}),
]);

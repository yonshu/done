import { relations } from "drizzle-orm/relations";
import { cities, locations } from "./schema";

export const locationsRelations = relations(locations, ({one}) => ({
	city: one(cities, {
		fields: [locations.city],
		references: [cities.id]
	}),
}));

export const citiesRelations = relations(cities, ({many}) => ({
	locations: many(locations),
}));
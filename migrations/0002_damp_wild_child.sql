ALTER TABLE "visited_Locations" RENAME TO "visited_locations";--> statement-breakpoint
ALTER TABLE "visited_locations" DROP CONSTRAINT "visited_Locations_id_unique";--> statement-breakpoint
ALTER TABLE "visited_locations" DROP CONSTRAINT "visited_Locations_user_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "visited_locations" DROP CONSTRAINT "visited_Locations_loc_id_locs_id_fk";
--> statement-breakpoint
ALTER TABLE "visited_locations" ADD CONSTRAINT "visited_locations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "visited_locations" ADD CONSTRAINT "visited_locations_location_id_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."locations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "visited_locations" ADD CONSTRAINT "visited_locations_id_unique" UNIQUE("id");
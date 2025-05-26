CREATE TABLE "visited_Locations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"locationId" uuid NOT NULL,
	"visitedDate" timestamp with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now(),
	CONSTRAINT "visited_records_id_unique" UNIQUE("id")
);
--> statement-breakpoint
ALTER TABLE "visited_Locations" ADD CONSTRAINT "visited_Locations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "visited_Locations" ADD CONSTRAINT "visited_Locations_loc_id_locs_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."locations"("id") ON DELETE no action ON UPDATE no action;
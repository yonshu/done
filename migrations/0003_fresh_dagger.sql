CREATE TABLE "cities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(15) NOT NULL,
	CONSTRAINT "cities_id_unique" UNIQUE("id")
);
--> statement-breakpoint
ALTER TABLE "visited_locations" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "visited_locations" CASCADE;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "city" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "made_by" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "architectural" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "yearOfProd" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "architectural_style" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "original_use" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "todays_use" varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "additional_images" text[] DEFAULT '{}';--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "detailed" text;--> statement-breakpoint
ALTER TABLE "locations" ADD COLUMN "source" text[] DEFAULT '{}';--> statement-breakpoint
ALTER TABLE "locations" ADD CONSTRAINT "locations_city_cities_id_fk" FOREIGN KEY ("city") REFERENCES "public"."cities"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "locations" DROP COLUMN "rating";--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "status";--> statement-breakpoint
DROP TYPE "public"."status";
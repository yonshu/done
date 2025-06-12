import React from "react";
import { Button } from "@/components/ui/button";
import { signOut } from "@/auth";
import LocationList from "@/components/LocationList";
import { db } from "@/database/drizzle";
import { locations, visitedLocations } from "@/database/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

const Page = async () => {
  const session = await auth();
  
  if (!session?.user?.id) {
    redirect("/login");
  }

  const visitedLocationsData = await db
    .select({
      location: locations,
    })
    .from(visitedLocations)
    .innerJoin(locations, eq(visitedLocations.locationId, locations.id))
    .where(eq(visitedLocations.userId, session.user.id));

  const visitedLocationsList = visitedLocationsData.map((item) => item.location);

  return (
    <>
      <form
        action={async () => {
          "use server";

          await signOut();
        }}
        className="mb-10"
      >
        <Button>Çıkış Yap</Button>
      </form>

      <LocationList
        title="Ziyaret Edilen Lokasyonlar"
        locations={visitedLocationsList}
        containerClassName="mt-10"
      />
    </>
  );
};

export default Page;
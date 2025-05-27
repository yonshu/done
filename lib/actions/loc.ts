"use server";

import { db } from "@/database/drizzle";
import { locations, visitedLocations } from "@/database/schema";
import { VisitedConsularParams } from "@/types";
import { eq } from "drizzle-orm";

export const visitedCons = async (params: VisitedConsularParams) => {
  const { userId, consularId } = params;

  try {
    const location = await db
      .select()
      .from(locations)
      .where(eq(locations.id, consularId))
      .limit(1);

    const visited = await db
      .select()
      .from(visitedLocations)
      .where(eq(visitedLocations.locationId, consularId))
      .limit(1);

    if (!location.length || visited.length > 0) {
      return {
        success: false,
        lerror: "Location has been visited before",
      };
    }


    const record = await db.insert(visitedLocations).values({
      userId,
      locationId: consularId,
    });

    return {
      success: true,
      data: JSON.parse(JSON.stringify(record)),
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      error: "An error occurred while borrowing the location",
    };
  }
};
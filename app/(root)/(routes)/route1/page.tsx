import LocationList from "@/components/LocationList";
//Add commentMore actions
import LocationOverview from "@/components/LocationOverview";
import { db } from "@/database/drizzle";
import { locations } from "@/database/schema";

const Route1Home = async () => {
  const allLocations = await db.select().from(locations);
  const firstLocation = allLocations[0];

  return <>
  
    <LocationOverview {...firstLocation} />

    <LocationList
      title="Other Locations"
      locations={allLocations}
      containerClassName="mt-28"
    />
  </>
}

export default Route1Home;
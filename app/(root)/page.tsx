import LocationList from "@/components/LocationList";
import LocationOverview from "@/components/LocationOverview";
import { db } from "@/database/drizzle";
import { locations } from "@/database/schema";

export default async function Home() {
  const allLocations = await db.select().from(locations);
  const firstLocation = allLocations[0];

  // Eğer hiç veri yoksa boş ekran dön
  if (!firstLocation) {
    return <p>No location data available.</p>;
  }

  // Açıklamayı 255 karaktere sınırla
  const truncatedFirstLocation = {
    ...firstLocation,
    description:
      firstLocation.description && firstLocation.description.length > 255
        ? firstLocation.description.substring(0, 255) + "..."
        : firstLocation.description,
  };

  return (
    <>
      <LocationOverview {...truncatedFirstLocation} />

      <LocationList
        title="Other Locations"
        locations={allLocations}
        containerClassName="mt-28"
      />
    </>
  );
}
